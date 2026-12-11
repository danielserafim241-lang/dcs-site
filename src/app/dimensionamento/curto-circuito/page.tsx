"use client";

import React, { useState } from "react";
import { Calculator, ArrowLeft, Download, CheckCircle2, AlertCircle, Info, Zap, Shield, Settings, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface SCInput {
  // Rede / Concessionária
  voltage: number;           // V (tensão nominal)
  sccGrid?: number;          // MVA (curto-circuito na rede - opcional)
  xrGrid?: number;           // X/R da rede (opcional)
  
  // Transformador
  trafoPower: number;        // kVA
  trafoVoltagePrimary: number; // V
  trafoVoltageSecondary: number; // V
  trafoImpedance: number;    // % (impedância de curto-circuito)
  trafoXR?: number;          // X/R do transformador (opcional)
  
  // Cabo
  cableLength: number;       // m
  cableSection: number;      // mm²
  cablePhases: 1 | 3;        // monofásico ou trifásico
  cableInsulation: "PVC" | "XLPE" | "EPR";
  cableInstallation: "B1" | "B2" | "C" | "E" | "F";
  cableMaterial: "Cu" | "Al"; // Cobre ou Alumínio
  
  // Tipo de curto
  faultType: "3ph" | "ph-ph" | "ph-gnd"; // trifásico, bifásico, fase-terra
  
  // Parâmetros
  frequency: 50 | 60;        // Hz
  time: number;              // s (tempo de atuação da proteção)
}

interface SCResult {
  // Resultados principais
  ik3: number;               // A (trifásico)
  ik2: number;               // A (bifásico)
  ik1: number;               // A (fase-terra)
  ip: number;                // A (corrente de pico)
  i2t: number;               // A²s (energia térmica)
  
  // Impedâncias
  zGrid: number;             // Ω
  zTrafo: number;            // Ω
  zCable: number;            // Ω
  zTotal: number;            // Ω
  
  // Seção mínima térmica
  minSectionThermal: number; // mm²
  
  // Status
  voltageDropOk: boolean;
  thermalOk: boolean;
  status: "ok" | "warning" | "error";
  messages: string[];
  criteria: string[];
}

const FAULT_TYPES = [
  { value: "3ph", label: "Trifásico (3F)" },
  { value: "ph-ph", label: "Bifásico (F-F)" },
  { value: "ph-gnd", label: "Fase-Terra (F-T)" },
];

const VOLTAGE_OPTIONS = [
  { value: 220, label: "220 V" },
  { value: 380, label: "380 V" },
  { value: 440, label: "440 V" },
  { value: 660, label: "660 V" },
  { value: 2200, label: "2.200 V" },
  { value: 13800, label: "13.800 V" },
];

const STANDARD_SECTIONS = [
  1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500, 630
];

// Resistividade a 20°C (Ω·mm²/m)
const RESISTIVITY_20C = { Cu: 0.017241, Al: 0.028264 };
// Coeficiiente de temperatura (1/°C)
const TEMP_COEFF = { Cu: 0.00393, Al: 0.00403 };

// Fator k para corrente de pico (IEC 60909 / NBR 5410)
// k = 1.02 + 0.98 * e^(-3 * X/R) para X/R ≤ 17
// k = 2.0 para X/R > 17
function getPeakFactor(xr: number): number {
  if (xr > 17) return 2.0;
  return 1.02 + 0.98 * Math.exp(-3 / xr);
}

// Fator para curto bifásico e fase-terra (IEC 60909)
// Ik2 = √3/2 * Ik3 ≈ 0.866 * Ik3
// Ik1 = 3 * Ik3 / (2 + Z0/Z1) - simplificado: Ik1 ≈ Ik3 para Z0≈Z1
function getFaultCurrentFactor(faultType: "3ph" | "ph-ph" | "ph-gnd", xrTotal: number): { factor: number; ipFactor: number } {
  const k = getPeakFactor(xrTotal);
  
  switch (faultType) {
    case "3ph":
      return { factor: 1.0, ipFactor: k };
    case "ph-ph":
      return { factor: Math.sqrt(3) / 2, ipFactor: k }; // ≈ 0.866
    case "ph-gnd":
      return { factor: 1.0, ipFactor: k }; // Simplificado (assume Z0=Z1)
  }
}

// Resistência do cabo corrigida para temperatura de operação
function getCableResistance(section: number, length: number, material: "Cu" | "Al", insulation: "PVC" | "XLPE" | "EPR"): number {
  const rho20 = RESISTIVITY_20C[material];
  const alpha = TEMP_COEFF[material];
  // Temperatura de operação: 70°C (PVC) ou 90°C (XLPE/EPR)
  const tempOp = insulation === "PVC" ? 70 : 90;
  const rhoOp = rho20 * (1 + alpha * (tempOp - 20));
  // R = ρ * L / S (L em m, S em mm², ρ em Ω·mm²/m)
  return (rhoOp * length) / section;
}

// Reatância do cabo (Ω/km) - valores típicos para cabos de distribuição
function getCableReactance(section: number, installation: "B1" | "B2" | "C" | "E" | "F"): number {
  // Reatância indutiva típica (Ω/km) para cabos trifásicos
  // Valores aproximados baseados em tabelas de fabricantes
  const xcBase: Record<number, number> = {
    1.5: 0.115, 2.5: 0.105, 4: 0.1, 6: 0.095, 10: 0.09,
    16: 0.085, 25: 0.085, 35: 0.08, 50: 0.08, 70: 0.075,
    95: 0.075, 120: 0.075, 150: 0.075, 185: 0.075,
    240: 0.075, 300: 0.075, 400: 0.075, 500: 0.075, 630: 0.075
  };
  
  let xc = xcBase[section] || 0.075;
  
  // Fator por método de instalação (afeta geometria)
  const methodFactor: Record<string, number> = {
    "B1": 1.0, "B2": 1.0, "C": 1.0, "E": 0.95, "F": 1.05
  };
  
  return xc * (methodFactor[installation] || 1.0) / 1000; // Ω/m
}

// Seção mínima térmica (IEC 60909 / NBR 5410 - Tabela 59)
// K = fator térmico para curto-circuito de 1 segundo
// NBR 5410 Tabela 59 (Cabo Cu/Al, isolação PVC/XLPE/EPR)
function getThermalFactor(material: "Cu" | "Al", insulation: "PVC" | "XLPE" | "EPR"): number {
  // Tabela 59 NBR 5410 - Constante K para 1s
  if (material === "Cu") {
    return insulation === "PVC" ? 115 : 143; // Cu/PVC=115, Cu/XLPE/EPR=143
  } else {
    return insulation === "PVC" ? 76 : 94;    // Al/PVC=76, Al/XLPE/EPR=94
  }
}

function calculateShortCircuit(input: SCInput): SCResult {
  const messages: string[] = [];
  const criteria: string[] = [];
  let status: "ok" | "warning" | "error" = "ok";

  const { voltage, sccGrid, xrGrid, trafoPower, trafoVoltagePrimary, trafoVoltageSecondary, trafoImpedance, trafoXR, cableLength, cableSection, cablePhases, cableInsulation, cableInstallation, cableMaterial, faultType, frequency, time } = input;

  // Tensão para cálculo do curto: usa tensão secundária do trafo se houver trafo, senão tensão da rede
  const vNom = trafoPower > 0 ? trafoVoltageSecondary : voltage; // V
  const vLN = vNom / Math.sqrt(3); // Fase-neutro
  
  // Fator de tensão c (IEC 60909) - c = 1.05 para curto-circuito máximo em BT
  const cFactor = 1.05;

  messages.push(`Tensão nominal: ${vNom} V (${cablePhases === 3 ? "Trifásico" : "Monofásico"})`);
  messages.push(`Tipo de curto: ${FAULT_TYPES.find(f => f.value === faultType)?.label}`);

  criteria.push(
    `Dados de Entrada:`,
    `  Tensão: ${vNom} V | Frequência: ${frequency} Hz | Tempo proteção: ${time} s`,
    `  Tipo curto: ${FAULT_TYPES.find(f => f.value === faultType)?.label}`,
    `  Material cabo: ${cableMaterial} | Isolação: ${cableInsulation} | Método: ${cableInstallation}`
  );

  // 1. Impedância da rede (concessionária)
  let zGrid = 0;
  let xrGridCalc = xrGrid || 10; // default X/R = 10
  
  if (sccGrid && sccGrid > 0) {
    // Z = V² / Scc
    zGrid = (vNom * vNom) / (sccGrid * 1e6); // Ω
    messages.push(`Rede: Scc = ${sccGrid} MVA → Z_rede = ${zGrid.toFixed(6)} Ω`);
  } else {
    // Rede infinita (Z = 0)
    zGrid = 0;
    xrGridCalc = 0;
    messages.push(`Rede: Barramento infinito (Z = 0)`);
  }

  criteria.push(
    `1. Impedância da Rede (Concessionária):`,
    sccGrid ? `  Scc = ${sccGrid} MVA | X/R = ${xrGridCalc}` : `  Barramento infinito (Z = 0)`,
    `  Z_rede = ${zGrid.toFixed(6)} Ω`
  );

  // 2. Impedância do transformador
  // Z% = (Z_trafo / Z_base) * 100
  // Z_base = V² / S
  const zBaseTrafo = (trafoVoltageSecondary * trafoVoltageSecondary) / (trafoPower * 1000); // Ω
  const zTrafo = zBaseTrafo * (trafoImpedance / 100); // Ω
  
  // Separa R e X do transformador
  // Usa valor digitado pelo usuário; aplica padrão (4.5) apenas se campo estiver vazio
  const xrTrafo = (trafoXR !== undefined && trafoXR !== null) ? trafoXR : 4.5;
  const rTrafo = zTrafo / Math.sqrt(1 + xrTrafo * xrTrafo);
  const xTrafo = rTrafo * xrTrafo;
  
  messages.push(`Transformador: ${trafoPower} kVA | ${trafoVoltagePrimary}/${trafoVoltageSecondary} V | Z% = ${trafoImpedance}%`);
  messages.push(`  Z_base = ${zBaseTrafo.toFixed(4)} Ω | Z_trafo = ${zTrafo.toFixed(4)} Ω`);
  messages.push(`  R_trafo = ${rTrafo.toFixed(6)} Ω | X_trafo = ${xTrafo.toFixed(6)} Ω (X/R = ${xrTrafo} ${trafoXR !== undefined && trafoXR !== null ? "(informado)" : "(padrão)"})`);

  criteria.push(
    `2. Impedância do Transformador:`,
    `  S = ${trafoPower} kVA | Vsec = ${trafoVoltageSecondary} V | Z% = ${trafoImpedance}% | X/R = ${xrTrafo}`,
    `  Z_base = V²/S = ${zBaseTrafo.toFixed(4)} Ω`,
    `  Z_trafo = Z_base × Z% = ${zTrafo.toFixed(4)} Ω`,
    `  R_trafo = Z/√(1+(X/R)²) = ${rTrafo.toFixed(6)} Ω`,
    `  X_trafo = R × X/R = ${xTrafo.toFixed(6)} Ω`
  );

  // 3. Impedância do cabo
  const rCable = getCableResistance(cableSection, cableLength, cableMaterial, cableInsulation);
  const xCable = getCableReactance(cableSection, cableInstallation) * cableLength;
  const zCable = Math.sqrt(rCable * rCable + xCable * xCable);
  const xrCable = rCable > 0 ? xCable / rCable : 0;
  
  messages.push(`Cabo: ${cableSection} mm² ${cableMaterial} | ${cableLength} m | ${cableInsulation} | ${cableInstallation}`);
  messages.push(`  R_cabo = ${rCable.toFixed(6)} Ω | X_cabo = ${xCable.toFixed(6)} Ω | Z_cabo = ${zCable.toFixed(6)} Ω`);

  criteria.push(
    `3. Impedância do Cabo (NBR 5410 - Tabelas):`,
    `  Seção: ${cableSection} mm² | Material: ${cableMaterial} | Isolação: ${cableInsulation}`,
    `  Comprimento: ${cableLength} m | Método: ${cableInstallation}`,
    `  ρ_20°C (${cableMaterial}) = ${RESISTIVITY_20C[cableMaterial]} Ω·mm²/m`,
    `  Temp. op. (${cableInsulation}) = ${cableInsulation === "PVC" ? 70 : 90}°C`,
    `  R_cabo = ρ × (1+αΔT) × L/S = ${rCable.toFixed(6)} Ω`,
    `  X_cabo = ${xCable.toFixed(6)} Ω (tabela fabricante × fator método)`,
    `  Z_cabo = √(R²+X²) = ${zCable.toFixed(6)} Ω`
  );

  // 4. Impedância total
  const rTotal = rTrafo + rCable + (zGrid * Math.cos(Math.atan(xrGridCalc)));
  const xTotal = xTrafo + xCable + (zGrid * Math.sin(Math.atan(xrGridCalc)));
  const zTotal = Math.sqrt(rTotal * rTotal + xTotal * xTotal);
  const xrTotal = rTotal > 0 ? xTotal / rTotal : 10;
  
  messages.push(`Impedância total até o ponto de curto:`);
  messages.push(`  R_total = ${rTotal.toFixed(6)} Ω`);
  messages.push(`  X_total = ${xTotal.toFixed(6)} Ω`);
  messages.push(`  Z_total = ${zTotal.toFixed(6)} Ω | X/R total = ${xrTotal.toFixed(2)}`);

  criteria.push(
    `4. Impedância Total no Ponto de Curto:`,
    `  R_total = R_trafo + R_cabo + R_rede = ${rTotal.toFixed(6)} Ω`,
    `  X_total = X_trafo + X_cabo + X_rede = ${xTotal.toFixed(6)} Ω`,
    `  Z_total = √(R²+X²) = ${zTotal.toFixed(6)} Ω`,
    `  X/R total = ${xrTotal.toFixed(2)}`
  );

  // 5. Correntes de curto-circuito (IEC 60909)
  const faultFactors = getFaultCurrentFactor(faultType, xrTotal);
  const factor = faultFactors.factor;
  const kPeak = faultFactors.ipFactor;
  
  // SEMPRE calcula Ik3 como base: Ik3 = c × V / (√3 × Z_total)
  // Depois aplica o fator do tipo:
  // - 3F: fator = 1.0   → Ik = Ik3
  // - F-F: fator = √3/2 ≈ 0.866 → Ik = 0.866 × Ik3
  // - F-T: fator = 1.0 (simplificado Z0≈Z1) → Ik ≈ Ik3
  // c = 1.05 para curto-circuito máximo em BT (IEC 60909)
  const ik3Base = (cFactor * vNom) / (Math.sqrt(3) * zTotal);
  const ik = ik3Base * factor;
  
  // Corrente de pico
  const ip = kPeak * Math.sqrt(2) * ik;
  
  // Energia térmica I²t
  const i2t = ik * ik * time;
  
  messages.push(`Corrente de curto-circuito (${FAULT_TYPES.find(f => f.value === faultType)?.label}):`);
  messages.push(`  Fator tipo = ${factor.toFixed(3)} | k_pico = ${kPeak.toFixed(3)} | c = ${cFactor}`);
  messages.push(`  Ik = ${ik.toFixed(0)} A`);
  messages.push(`  Ip (pico) = k × √2 × Ik = ${ip.toFixed(0)} A`);
  messages.push(`  I²t = ${i2t.toExponential(2)} A²s (t = ${time}s)`);

  criteria.push(
    `5. Cálculo das Correntes (IEC 60909 / NBR 5410):`,
    `  Fórmula base (Ik3): Ik3 = c × V / (√3 × Z) = ${cFactor} × ${vNom} / (√3 × ${zTotal.toFixed(6)}) = ${(cFactor * vNom / (Math.sqrt(3) * zTotal)).toFixed(0)} A`,
    `  Fator tipo (${FAULT_TYPES.find(f => f.value === faultType)?.label}): ${factor.toFixed(3)}`,
    `  Ik = Ik3 × fator_tipo = ${(cFactor * vNom / (Math.sqrt(3) * zTotal)).toFixed(0)} × ${factor.toFixed(3)} = ${ik.toFixed(0)} A`,
    `  c (fator tensão IEC 60909) = ${cFactor} (máximo BT)`,
    `  Tensão de cálculo = ${vNom} V (${trafoPower > 0 ? "secundária do trafo" : "rede"})`,
    `  k_pico (X/R=${xrTotal.toFixed(2)}) = ${kPeak.toFixed(3)}`,
    `  Ip = k × √2 × Ik = ${ip.toFixed(0)} A`,
    `  I²t = Ik² × t = ${i2t.toExponential(2)} A²s`
  );

  // 6. Seção mínima térmica (IEC 60909 / NBR 5410)
  // S_mín = √(I²t) / K   onde K é a constante térmica para 1s (Tabela 59 NBR 5410)
  // A energia I²t já inclui o tempo t, então divide diretamente por K (sem dividir por √t novamente)
  const kThermal = getThermalFactor(cableMaterial, cableInsulation);
  const minSection = Math.sqrt(i2t) / kThermal;
  
  // Arredonda para seção comercial superior
  const minSectionCommercial = STANDARD_SECTIONS.find(s => s >= minSection) || STANDARD_SECTIONS[STANDARD_SECTIONS.length - 1];
  
  messages.push(`Seção mínima térmica (IEC 60909 / NBR 5410 - Tab. 59):`);
  messages.push(`  K (${cableMaterial}/${cableInsulation}, 1s) = ${kThermal}`);
  messages.push(`  S_mín = √(I²t) / K = ${Math.sqrt(i2t).toFixed(0)} / ${kThermal} = ${minSection.toFixed(1)} mm²`);
  messages.push(`  Seção comercial: ${minSectionCommercial} mm² ${cableSection >= minSectionCommercial ? "✓ (atende)" : "✗ (NÃO atende)"}`);

  criteria.push(
    `6. Verificação Térmica do Cabo (NBR 5410 / IEC 60909 - Tab. 59):`,
    `  K (${cableMaterial}, ${cableInsulation}, 1s) = ${kThermal}`,
    `  S_mín = √(I²t) / K = ${Math.sqrt(i2t).toFixed(0)} / ${kThermal} = ${minSection.toFixed(1)} mm²`,
    `  Cabo instalado: ${cableSection} mm² ${cableSection >= minSectionCommercial ? "✓ ATENDE" : "✗ NÃO ATENDE"} (mín. ${minSectionCommercial} mm²)`
  );

  // Verificações
  const thermalOk = cableSection >= minSectionCommercial;
  
  if (!thermalOk) {
    status = "error";
    messages.push(`⚠ CABO SUBDIMENSIONADO TERMICAMENTE: ${cableSection} mm² < ${minSectionCommercial} mm² exigidos`);
  } else {
    messages.push(`✓ Cabo atende verificação térmica com margem`);
  }
  
  // Verificação de proteção (coordenação)
  // Simplificado: verifica se Ik é suficiente para atuar proteção
  if (ik < 100) {
    status = "warning";
    messages.push(`⚠ Ik muito baixa (${ik.toFixed(0)} A) - verificar coordenação de proteção`);
  }

  if (status === "ok") {
    messages.unshift("✓ Cálculo de curto-circuito OK - Todas as verificações atendidas (NBR 5410 / IEC 60909)");
  }

  return {
    ik3: faultType === "3ph" ? Math.round(ik) : Math.round(ik / factor),
    ik2: faultType === "ph-ph" ? Math.round(ik) : Math.round(ik * 0.866),
    ik1: faultType === "ph-gnd" ? Math.round(ik) : Math.round(ik),
    ip: Math.round(ip),
    i2t: i2t,
    zGrid,
    zTrafo,
    zCable,
    zTotal,
    minSectionThermal: minSectionCommercial,
    voltageDropOk: true, // N/A
    thermalOk,
    status,
    messages,
    criteria,
  };
}

export default function CurtoCircuitoPage() {
  const [input, setInput] = useState<SCInput>({
    voltage: 380,
    sccGrid: undefined,
    xrGrid: undefined,
    trafoPower: 750,
    trafoVoltagePrimary: 13800,
    trafoVoltageSecondary: 380,
    trafoImpedance: 4.5,
    trafoXR: 4.5,
    cableLength: 50,
    cableSection: 95,
    cablePhases: 3,
    cableInsulation: "PVC",
    cableInstallation: "E",
    cableMaterial: "Cu",
    faultType: "3ph",
    frequency: 60,
    time: 0.1,
  });
  const [result, setResult] = useState<SCResult | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleInputChange = (field: keyof SCInput, value: string | number) => {
    const stringFields: (keyof SCInput)[] = ["cablePhases", "cableInsulation", "cableInstallation", "cableMaterial", "faultType", "frequency"];
    const newValue = stringFields.includes(field) ? value : (value === "" ? undefined : Number(value));
    setInput(prev => ({ ...prev, [field]: newValue }));
  };

  const handleCalculate = () => {
    const result = calculateShortCircuit(input);
    setResult(result);
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-background dark">
      <div className="max-w-4xl mx-0 ml-4 sm:ml-6 lg:ml-8">
        <div className="mb-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.history.back()}
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-white font-medium">Voltar</span>
            </button>
            <a
              href="/"
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </svg>
              <span className="text-white font-medium">Home</span>
            </a>
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-center mb-1">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-0.5">
              Cálculo de Curto-Circuito
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-justify">
              Cálculo de correntes de curto-circuito trifásico, bifásico e fase-terra com verificação térmica do cabo conforme NBR 5410 e IEC 60909.
            </p>
          </div>

          <div className="bg-[#1a2a4a]/90 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 space-y-6">
            {/* Tipo de Curto */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-red-400" />
                Tipo de Curto-Circuito
              </h2>
              <div className="flex gap-4 flex-wrap">
                {FAULT_TYPES.map((f) => (
                  <label key={f.value} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="faultType"
                      value={f.value}
                      checked={input.faultType === f.value}
                      onChange={(e) => handleInputChange("faultType", e.target.value)}
                      className="w-4 h-4 text-dcs-accent border-border bg-[#1e2a4a] focus:ring-dcs-accent"
                    />
                    <span className="text-white">{f.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Rede / Concessionária */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-400" />
                Rede / Concessionária
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Tensão Nominal (V)</label>
                  <select
                    value={input.voltage}
                    onChange={(e) => handleInputChange("voltage", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    {VOLTAGE_OPTIONS.map((v) => (
                      <option key={v.value} value={v.value}>{v.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Curto na Rede (MVA) <span className="text-amber-400">(opcional)</span></label>
                  <input
                    type="number"
                    step="1"
                    min="0"
                    value={input.sccGrid || ""}
                    onChange={(e) => handleInputChange("sccGrid", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Vazio = barramento infinito"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">X/R da Rede <span className="text-amber-400">(opcional)</span></label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={input.xrGrid || ""}
                    onChange={(e) => handleInputChange("xrGrid", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 10"
                  />
                </div>
              </div>
            </div>

            {/* Transformador */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-400" />
                Transformador
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Potência (kVA)</label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    value={input.trafoPower}
                    onChange={(e) => handleInputChange("trafoPower", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 750"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Tensão Primária (V)</label>
                  <select
                    value={input.trafoVoltagePrimary}
                    onChange={(e) => handleInputChange("trafoVoltagePrimary", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    <option value={13800}>13.800 V</option>
                    <option value={34500}>34.500 V</option>
                    <option value={69000}>69.000 V</option>
                    <option value={138000}>138.000 V</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Tensão Secundária (V)</label>
                  <select
                    value={input.trafoVoltageSecondary}
                    onChange={(e) => handleInputChange("trafoVoltageSecondary", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    {VOLTAGE_OPTIONS.map((v) => (
                      <option key={v.value} value={v.value}>{v.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Impedância (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    max="20"
                    value={input.trafoImpedance}
                    onChange={(e) => handleInputChange("trafoImpedance", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 4.5"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <label className="block text-xs font-medium text-muted-foreground mb-1">X/R do Trafo <span className="text-amber-400">(opcional)</span></label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.5"
                    value={input.trafoXR || ""}
                    onChange={(e) => handleInputChange("trafoXR", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 4.5 (padrão)"
                  />
                </div>
              </div>
            </div>

            {/* Cabo */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Info className="h-5 w-5 text-cyan-400" />
                Cabo do Circuito
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Comprimento (m)</label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    value={input.cableLength}
                    onChange={(e) => handleInputChange("cableLength", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Seção (mm²)</label>
                  <select
                    value={input.cableSection}
                    onChange={(e) => handleInputChange("cableSection", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    {STANDARD_SECTIONS.map((s) => (
                      <option key={s} value={s}>{s} mm²</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Material</label>
                  <select
                    value={input.cableMaterial}
                    onChange={(e) => handleInputChange("cableMaterial", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    <option value="Cu">Cobre (Cu)</option>
                    <option value="Al">Alumínio (Al)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Fases</label>
                  <select
                    value={input.cablePhases}
                    onChange={(e) => handleInputChange("cablePhases", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    <option value={3}>Trifásico</option>
                    <option value={1}>Monofásico</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Isolação</label>
                  <select
                    value={input.cableInsulation}
                    onChange={(e) => handleInputChange("cableInsulation", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    <option value="PVC">PVC (70°C)</option>
                    <option value="XLPE">XLPE (90°C)</option>
                    <option value="EPR">EPR (90°C)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Método</label>
                  <select
                    value={input.cableInstallation}
                    onChange={(e) => handleInputChange("cableInstallation", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    <option value="B1">B1 - Eletroduto parede</option>
                    <option value="B2">B2 - Eletroduto teto/piso</option>
                    <option value="C">C - Parede/bandeja lisa</option>
                    <option value="E">E - Eletrocalha perfurada</option>
                    <option value="F">F - Ar livre</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Parâmetros de Proteção */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-400" />
                Parâmetros de Proteção
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Frequência (Hz)</label>
                  <select
                    value={input.frequency}
                    onChange={(e) => handleInputChange("frequency", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    <option value={60}>60 Hz</option>
                    <option value={50}>50 Hz</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Tempo atuação proteção (s)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    max="5"
                    value={input.time}
                    onChange={(e) => handleInputChange("time", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 0.1"
                  />
                </div>
              </div>
            </div>

            {/* Calculate Button */}
            <div className="pt-4">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleCalculate}
                  disabled={input.trafoPower <= 0 || input.cableLength <= 0}
                  className="w-full sm:w-auto px-8 py-4 bg-dcs-primary hover:bg-dcs-primary-dark text-white text-lg font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
                >
                  <Calculator className="h-5 w-5" />
                  Calcular Curto-Circuito
                </button>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-500 text-white border-2 border-amber-400 shadow-lg shadow-amber-500/25">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
                  </span>
                  EM BREVE GERE SEU PDF
                </span>
              </div>
            </div>
          </div>

          {/* Results */}
          {showResults && result && (
            <div className="space-y-6 animate-fade-in-up">
              <div className="bg-[#1a2a4a]/90 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">Resultado do Cálculo</h2>
                  <span className={cn(
                    "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium",
                    result.status === "ok" && "bg-green-500/20 text-green-500",
                    result.status === "warning" && "bg-amber-500/20 text-amber-500",
                    result.status === "error" && "bg-red-500/20 text-red-500"
                  )}>
                    {result.status === "ok" && (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        OK
                      </>
                    )}
                    {result.status === "warning" && (
                      <>
                        <AlertCircle className="h-4 w-4" />
                        Atenção
                      </>
                    )}
                    {result.status === "error" && (
                      <>
                        <AlertCircle className="h-4 w-4" />
                        Erro
                      </>
                    )}
                  </span>
                </div>

                <div className="space-y-3">
                  {result.messages.map((msg, i) => (
                    <p key={i} className="text-white/80 text-base">
                      {msg.startsWith("⚠") ? (
                        <span className="text-amber-400">{msg}</span>
                      ) : msg.startsWith("✓") ? (
                        <span className="text-green-400">{msg}</span>
                      ) : (
                        msg
                      )}
                    </p>
                  ))}
                </div>

                {/* Critérios de Cálculo e Normas */}
                {result.criteria && result.criteria.length > 0 && (
                  <div className="bg-[#1e2a4a]/50 border border-border/50 rounded-xl p-4 space-y-2">
                    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                      <Shield className="h-5 w-5 text-blue-400" />
                      Critérios de Cálculo e Normas Aplicadas (NBR 5410 / IEC 60909)
                    </h3>
                    <div className="font-mono text-xs text-white/80 space-y-1 ml-2">
                      {result.criteria.map((criterion, i) => (
                        <div key={i} className={cn(
                          "whitespace-pre-wrap",
                          criterion.startsWith("  ") ? "text-white/70" : "font-medium text-white",
                          criterion.includes("✓") ? "text-green-400" : 
                          criterion.includes("✗") ? "text-red-400" : 
                          criterion.includes("⚠") ? "text-amber-400" : ""
                        )}>
                          {criterion}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-border">
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Ik Trifásico</p>
                    <p className="text-2xl font-bold text-white">{result.ik3.toLocaleString()} A</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Ik Bifásico</p>
                    <p className="text-2xl font-bold text-white">{result.ik2.toLocaleString()} A</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Ik Fase-Terra</p>
                    <p className="text-2xl font-bold text-white">{result.ik1.toLocaleString()} A</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Ip (Pico)</p>
                    <p className="text-2xl font-bold text-white">{result.ip.toLocaleString()} A</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4 sm:col-span-2 lg:col-span-1">
                    <p className="text-xs font-medium text-muted-foreground mb-1">I²t (Energia Térmica)</p>
                    <p className="text-xl font-bold text-white">{result.i2t.toExponential(2)} A²s</p>
                    <p className="text-xs text-muted-foreground mt-1">t = {input.time}s</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4 sm:col-span-2 lg:col-span-1">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Seção Mínima Térmica</p>
                    <p className={`text-xl font-bold ${result.thermalOk ? "text-green-400" : "text-red-400"}`}>
                      {result.minSectionThermal} mm²
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Cabo: {input.cableSection} mm² {result.thermalOk ? "✓" : "✗"}</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Z Total</p>
                    <p className="text-xl font-bold text-white">{result.zTotal.toFixed(4)} Ω</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border">
                  <button
                    onClick={() => { setShowResults(false); setResult(null); }}
                    className="flex-1 px-6 py-3 bg-[#1e2a4a] border border-border text-white font-medium rounded-xl hover:bg-[#223050] transition-colors"
                  >
                    Nova Simulação
                  </button>
                  <button className="flex-1 px-6 py-3 bg-dcs-primary hover:bg-dcs-primary-dark text-white font-semibold rounded-xl transition-colors">
                    <Download className="h-4 w-4 mr-2" />
                    Exportar PDF
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}