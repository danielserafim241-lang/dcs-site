"use client";

import React, { useState } from "react";
import { Calculator, ArrowLeft, Download, CheckCircle2, AlertCircle, Info, Zap, Shield, Settings, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

type CircuitType = "AC" | "DC";
type ACPhases = 1 | 3;

interface VdInput {
  // Tipo de circuito
  circuitType: CircuitType;  // CA ou CC
  
  // Dados do circuito
  current: number;           // A (Ib)
  voltage: number;           // V
  phases: ACPhases;          // monofásico ou trifásico (só CA)
  powerFactor: number;       // cos φ (só CA)
  length: number;            // metros
  
  // Cabo
  installation: "B1" | "B2" | "C" | "E" | "F";
  insulation: "PVC" | "XLPE" | "EPR";
  ambientTemp: number;       // °C
  
  // Modo de cálculo
  mode: "verify" | "select"; // verificar cabo existente ou selecionar mínimo
  
  // Para modo verify
  cableSection?: number;     // mm²
  
  // Para modo select
  maxVdPercent?: number;     // limite % (padrão 4%)
}

interface VdResult {
  // Entradas
  current: number;
  voltage: number;
  circuitType: CircuitType;
  phases: ACPhases;
  powerFactor: number;
  length: number;
  
  // Cabo
  cableSection: number;
  cableName: string;
  R: number;                 // Ω/km (a 20°C)
  X: number;                 // Ω/km (0 para CC)
  R_corrected: number;       // Ω/km (corrigido temperatura)
  
  // Cálculo
  cosPhi: number;
  sinPhi: number;
  Vd: number;                // V
  VdPercent: number;         // %
  VdLimit: number;           // % limite
  
  // Status
  voltageDropOk: boolean;
  status: "ok" | "warning" | "error";
  messages: string[];
  criteria: string[];
}

const INSTALLATION_METHODS = [
  { value: "B1", label: "B1 - Eletroduto em parede" },
  { value: "B2", label: "B2 - Eletroduto no teto/piso" },
  { value: "C", label: "C - Direto em parede/bandeja lisa" },
  { value: "E", label: "E - Eletrocalha perfurada/leito (multipolar)" },
  { value: "F", label: "F - Eletrocalha perfurada/leito (unipolares trifólio)" },
];

const INSULATION_TYPES = [
  { value: "PVC", label: "PVC (70°C)", maxTemp: 70, tempCoeff: 0.00393 },
  { value: "XLPE", label: "XLPE (90°C)", maxTemp: 90, tempCoeff: 0.00393 },
  { value: "EPR", label: "EPR (90°C)", maxTemp: 90, tempCoeff: 0.00393 },
];

const STANDARD_SECTIONS = [
  1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500, 630
];

// Tabelas de R e X (Ω/km) a 20°C - Cobre
// Baseadas nas mesmas tabelas do Cabo Motor
const CABLE_PARAMS_3C: Record<number, { R: number; X: number }> = {
  // Método E (Tabela 38) - referência, outros métodos ajustam seção equivalente
  1.5: { R: 12.1, X: 0.115 },
  2.5: { R: 7.41, X: 0.105 },
  4: { R: 4.61, X: 0.1 },
  6: { R: 3.08, X: 0.095 },
  10: { R: 1.83, X: 0.09 },
  16: { R: 1.15, X: 0.085 },
  25: { R: 0.727, X: 0.085 },
  35: { R: 0.524, X: 0.08 },
  50: { R: 0.387, X: 0.08 },
  70: { R: 0.268, X: 0.075 },
  95: { R: 0.193, X: 0.075 },
  120: { R: 0.153, X: 0.075 },
  150: { R: 0.124, X: 0.075 },
  185: { R: 0.0991, X: 0.075 },
  240: { R: 0.0754, X: 0.075 },
  300: { R: 0.0601, X: 0.075 },
  400: { R: 0.047, X: 0.075 },
  500: { R: 0.0366, X: 0.075 },
  630: { R: 0.0283, X: 0.075 },
};

const CABLE_PARAMS_2C: Record<number, { R: number; X: number }> = {
  1.5: { R: 12.1, X: 0.115 },
  2.5: { R: 7.41, X: 0.105 },
  4: { R: 4.61, X: 0.1 },
  6: { R: 3.08, X: 0.095 },
  10: { R: 1.83, X: 0.09 },
  16: { R: 1.15, X: 0.085 },
  25: { R: 0.727, X: 0.085 },
  35: { R: 0.524, X: 0.08 },
  50: { R: 0.387, X: 0.08 },
  70: { R: 0.268, X: 0.075 },
  95: { R: 0.193, X: 0.075 },
  120: { R: 0.153, X: 0.075 },
  150: { R: 0.124, X: 0.075 },
  185: { R: 0.0991, X: 0.075 },
  240: { R: 0.0754, X: 0.075 },
  300: { R: 0.0601, X: 0.075 },
  400: { R: 0.047, X: 0.075 },
  500: { R: 0.0366, X: 0.075 },
  630: { R: 0.0283, X: 0.075 },
};

// Fator de correção de temperatura para resistência
// R_t = R_20 * [1 + α * (t - 20)]
// Para cabo em operação, usa temperatura de operação = 30°C + ΔT
// Simplificação NBR: usa temperatura máxima de operação da isolação
function getResistanceTempFactor(insulation: "PVC" | "XLPE" | "EPR", ambientTemp: number): number {
  const maxTemp = insulation === "PVC" ? 70 : 90;
  // Temperatura de operação = temp ambiente + (temp max - 30) * fator carga
  // Conservador: usa temperatura máxima de operação
  const tempOp = maxTemp;
  const alpha = 0.00393; // Cobre
  return 1 + alpha * (tempOp - 20);
}

function getCableParams(phases: 1 | 3, section: number) {
  const table = phases === 3 ? CABLE_PARAMS_3C : CABLE_PARAMS_2C;
  return table[section] || { R: 0, X: 0 };
}

function calculateVoltageDrop(input: VdInput): VdResult {
  const messages: string[] = [];
  const criteria: string[] = [];
  let status: "ok" | "warning" | "error" = "ok";

  const { current, voltage, circuitType, phases, powerFactor, length, installation, insulation, ambientTemp, mode, cableSection: inputSection, maxVdPercent = 4 } = input;

  // 1. Parâmetros do circuito
  let cosPhi: number;
  let sinPhi: number;
  let circuitDesc: string;
  
  if (circuitType === "DC") {
    cosPhi = 1;
    sinPhi = 0;
    circuitDesc = "Corrente Contínua (CC)";
  } else {
    cosPhi = powerFactor;
    sinPhi = Math.sqrt(1 - cosPhi * cosPhi);
    circuitDesc = phases === 3 ? "Trifásico (CA)" : "Monofásico (CA)";
  }
  
  messages.push(`Corrente do circuito (Ib): ${current.toFixed(1)} A`);
  messages.push(`Tensão nominal: ${voltage} V (${circuitDesc})`);
  if (circuitType === "AC") {
    messages.push(`Fator de potência: ${cosPhi} (sen φ = ${sinPhi.toFixed(4)})`);
  }
  messages.push(`Comprimento: ${length} m`);

  criteria.push(
    `Dados do Circuito:`,
    `  Tipo: ${circuitType === "AC" ? "Corrente Alternada (CA)" : "Corrente Contínua (CC)"}`,
    `  Ib = ${current.toFixed(1)} A | V = ${voltage} V | ${circuitDesc} | ${circuitType === "AC" ? `cos φ = ${cosPhi} | ` : ""}L = ${length} m`,
    circuitType === "AC" ? `  sen φ = √(1 - cos²φ) = ${sinPhi.toFixed(4)}` : `  CC: sem parcela reativa (X = 0), cos φ = 1`
  );

  // 2. Seleção/verificação do cabo
  let cableSection: number;
  let cableName: string;
  let R_20: number;
  let X: number;
  
  // Para CC, usa tabela monofásica (2 condutores: + e -)
  const table = circuitType === "AC" 
    ? (phases === 3 ? CABLE_PARAMS_3C : CABLE_PARAMS_2C)
    : CABLE_PARAMS_2C;
  
  if (mode === "verify" && inputSection) {
    // Modo verificar: usa seção informada
    cableSection = inputSection;
    const params = table[cableSection];
    R_20 = params?.R || 0;
    X = circuitType === "AC" ? (params?.X || 0) : 0; // X = 0 para CC
    
    if (R_20 === 0) {
      status = "error";
      messages.push(`⚠ Seção ${cableSection} mm² não encontrada nas tabelas`);
    }
  } else {
    // Modo selecionar: encontra menor seção que atende Vd ≤ limite
    
    let selectedSection = STANDARD_SECTIONS[STANDARD_SECTIONS.length - 1];
    let selectedR = 0;
    let selectedX = 0;
    
    for (const section of STANDARD_SECTIONS) {
      const params = table[section];
      if (!params) continue;
      
      // Correção de temperatura
      const kTemp = getResistanceTempFactor(insulation, ambientTemp);
      const R_corr = params.R * kTemp;
      
      // Calcula Vd para esta seção
      let Vd_test: number;
      if (circuitType === "DC") {
        // CC: Vd = 2 × Ib × L × R' / 1000
        Vd_test = (2 * current * length * R_corr) / 1000;
      } else if (phases === 3) {
        // CA Trifásico
        Vd_test = (Math.sqrt(3) * current * length * (R_corr * cosPhi + params.X * sinPhi)) / 1000;
      } else {
        // CA Monofásico
        Vd_test = (2 * current * length * (R_corr * cosPhi + params.X * sinPhi)) / 1000;
      }
      const VdPercent_test = (Vd_test / voltage) * 100;
      
      if (VdPercent_test <= maxVdPercent) {
        selectedSection = section;
        selectedR = params.R;
        selectedX = circuitType === "AC" ? params.X : 0;
        break;
      }
    }
    
    cableSection = selectedSection;
    R_20 = selectedR;
    X = selectedX;
    
    if (R_20 === 0) {
      status = "error";
      messages.push(`⚠ Nenhuma seção padrão atende Vd ≤ ${maxVdPercent}% para as condições informadas`);
    }
  }
  
  cableName = `${cableSection} mm²`;
  
  // 3. Correção de resistência por temperatura
  const kTempR = getResistanceTempFactor(insulation, ambientTemp);
  const R_corrected = R_20 * kTempR;
  
  messages.push(`Seção do cabo: ${cableName}`);
  messages.push(`Resistência a 20°C (R₂₀): ${R_20} Ω/km`);
  if (circuitType === "AC") {
    messages.push(`Reatância (X): ${X} Ω/km`);
  } else {
    messages.push(`Reatância (X): 0 Ω/km (CC não tem reatância)`);
  }
  messages.push(`Fator temperatura resistência (${insulation} a ${ambientTemp}°C → ${insulation === "PVC" ? 70 : 90}°C op.): ${kTempR.toFixed(4)}`);
  messages.push(`Resistência corrigida (R'): ${R_corrected.toFixed(4)} Ω/km`);

  criteria.push(
    `Parâmetros do Cabo (NBR 5410 - Tabelas 36/38):`,
    `  Seção: ${cableName} | Isolação: ${insulation} | Método: ${installation}`,
    `  R₂₀ = ${R_20} Ω/km | X = ${X} Ω/km${circuitType === "DC" ? " (CC: X=0)" : ""}`,
    `  Fator temperatura resistência: k = 1 + α(θ - 20) = 1 + 0.00393 × (${insulation === "PVC" ? 70 : 90} - 20) = ${kTempR.toFixed(4)}`,
    `  R' = R₂₀ × k = ${R_20} × ${kTempR.toFixed(4)} = ${R_corrected.toFixed(4)} Ω/km`
  );

  // 4. Cálculo da queda de tensão
  let Vd: number;
  let formula: string;
  let resistivePart: number;
  let reactivePart: number;
  
  if (circuitType === "DC") {
    // CC: Vd = 2 × Ib × L × R' / 1000
    Vd = (2 * current * length * R_corrected) / 1000;
    formula = "Vd = 2 × Ib × L × R' / 1000";
    resistivePart = Vd;
    reactivePart = 0;
  } else if (phases === 3) {
    // CA Trifásico
    Vd = (Math.sqrt(3) * current * length * (R_corrected * cosPhi + X * sinPhi)) / 1000;
    formula = "Vd = √3 × Ib × L × (R' × cos φ + X × sen φ) / 1000";
    resistivePart = (Math.sqrt(3) * current * length * R_corrected * cosPhi) / 1000;
    reactivePart = (Math.sqrt(3) * current * length * X * sinPhi) / 1000;
  } else {
    // CA Monofásico
    Vd = (2 * current * length * (R_corrected * cosPhi + X * sinPhi)) / 1000;
    formula = "Vd = 2 × Ib × L × (R' × cos φ + X × sen φ) / 1000";
    resistivePart = (2 * current * length * R_corrected * cosPhi) / 1000;
    reactivePart = (2 * current * length * X * sinPhi) / 1000;
  }
  
  const VdPercent = (Vd / voltage) * 100;
  const VdLimit = maxVdPercent;
  
  messages.push(`Queda de tensão: ${Vd.toFixed(2)} V = ${VdPercent.toFixed(2)}%`);
  messages.push(`Limite adotado: ${VdLimit}% (${VdLimit === 4 ? "Circuito terminal - Item 6.2.7.2" : VdLimit === 5 ? "Instalação total 5%" : "Instalação total 7%"})`);

  criteria.push(
    `Cálculo da Queda de Tensão (NBR 5410 - Item 6.2.7):`,
    `  Fórmula: ${formula}`,
    `  Parâmetros: L=${length}m, R'=${R_corrected.toFixed(4)}Ω/km${circuitType === "AC" ? `, X=${X}Ω/km, cos φ=${cosPhi}, sen φ=${sinPhi.toFixed(4)}` : ""}`,
    `  Parcela resistiva: ${resistivePart.toFixed(2)} V`,
    circuitType === "AC" ? `  Parcela reativa: ${reactivePart.toFixed(2)} V` : `  Parcela reativa: 0 V (CC)`,
    `  Vd = ${Vd.toFixed(2)} V → ${VdPercent.toFixed(2)}%`,
    `  Limite NBR 5410: ${VdLimit}%`,
    `  Verificação: ${VdPercent.toFixed(2)}% ≤ ${VdLimit}% ${VdPercent <= VdLimit ? "✓" : "✗"}`
  );

  // 5. Verificações
  const voltageDropOk = VdPercent <= VdLimit;
  
  if (!voltageDropOk) {
    status = "error";
    messages.push(`⚠ Queda de tensão EXCEDE o limite: ${VdPercent.toFixed(2)}% > ${VdLimit}%`);
  } else if (VdPercent > VdLimit * 0.8) {
    status = "warning";
    messages.push(`⚠ Queda de tensão próxima do limite: ${VdPercent.toFixed(2)}% (margem < 20%)`);
  } else {
    messages.push(`✓ Queda de tensão dentro do limite: ${VdPercent.toFixed(2)}% ≤ ${VdLimit}%`);
  }

  // Verificação adicional: cabo atende capacidade de corrente? (apenas aviso)
  criteria.push(
    `Observação Importante:`,
    `  Este cálculo verifica APENAS a queda de tensão.`,
    `  A seção do cabo deve também atender à capacidade de corrente (Iz) conforme`,
    `  Tabelas 36/38 com fatores de temperatura (Tab. 40) e agrupamento (Tab. 42).`,
    `  Use a calculadora "Cabo de Motor" para dimensionamento completo.`
  );

  if (status === "ok") {
    messages.unshift("✓ Queda de tensão OK - Dentro dos limites da NBR 5410");
  }

  return {
    current,
    voltage,
    circuitType,
    phases,
    powerFactor,
    length,
    cableSection,
    cableName,
    R: R_20,
    X,
    R_corrected,
    cosPhi,
    sinPhi,
    Vd,
    VdPercent: Math.round(VdPercent * 100) / 100,
    VdLimit,
    voltageDropOk,
    status,
    messages,
    criteria,
  };
}

export default function QuedaTensaoPage() {
  const [input, setInput] = useState<VdInput>({
    current: 50,
    voltage: 380,
    circuitType: "AC",
    phases: 3,
    powerFactor: 0.85,
    length: 100,
    installation: "E",
    insulation: "PVC",
    ambientTemp: 30,
    mode: "select",
    maxVdPercent: 4,
  });
  const [result, setResult] = useState<VdResult | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleInputChange = (field: keyof VdInput, value: string | number) => {
    const stringFields: (keyof VdInput)[] = ["installation", "insulation", "phases", "mode", "circuitType"];
    const newValue = stringFields.includes(field) ? value : Number(value);
    setInput(prev => ({ ...prev, [field]: newValue }));
  };

  const handleCalculate = () => {
    const result = calculateVoltageDrop(input);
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
              Cálculo de Queda de Tensão
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-justify">
              Verificação de queda de tensão em circuitos CA e CC conforme NBR 5410 (Item 6.2.7).
              Modos: verificar cabo existente ou selecionar seção mínima.
            </p>
          </div>

          <div className="bg-[#1a2a4a]/90 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 space-y-6">
            {/* Tipo de Circuito */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-amber-400" />
                Tipo de Circuito
              </h2>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="AC"
                    checked={input.circuitType === "AC"}
                    onChange={(e) => handleInputChange("circuitType", e.target.value)}
                    className="w-4 h-4 text-dcs-accent border-border bg-[#1e2a4a] focus:ring-dcs-accent"
                  />
                  <span className="text-white">Corrente Alternada (CA) - Monofásico/Trifásico</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="DC"
                    checked={input.circuitType === "DC"}
                    onChange={(e) => handleInputChange("circuitType", e.target.value)}
                    className="w-4 h-4 text-dcs-accent border-border bg-[#1e2a4a] focus:ring-dcs-accent"
                  />
                  <span className="text-white">Corrente Contínua (CC) - Solar/Baterias/UPS</span>
                </label>
              </div>
            </div>

            {/* Modo de Cálculo */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-400" />
                Modo de Cálculo
              </h2>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="select"
                    checked={input.mode === "select"}
                    onChange={(e) => handleInputChange("mode", e.target.value)}
                    className="w-4 h-4 text-dcs-accent border-border bg-[#1e2a4a] focus:ring-dcs-accent"
                  />
                  <span className="text-white">Selecionar seção mínima (Vd ≤ limite)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="verify"
                    checked={input.mode === "verify"}
                    onChange={(e) => handleInputChange("mode", e.target.value)}
                    className="w-4 h-4 text-dcs-accent border-border bg-[#1e2a4a] focus:ring-dcs-accent"
                  />
                  <span className="text-white">Verificar cabo existente</span>
                </label>
              </div>
            </div>

            {/* Dados do Circuito */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-amber-400" />
                Dados do Circuito
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Corrente (Ib) em A</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={input.current}
                    onChange={(e) => handleInputChange("current", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Tensão (V)</label>
                  <select
                    value={input.voltage}
                    onChange={(e) => handleInputChange("voltage", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    {input.circuitType === "AC" ? (
                      <>
                        <option value={220}>220 V</option>
                        <option value={380}>380 V</option>
                        <option value={440}>440 V</option>
                        <option value={660}>660 V</option>
                        <option value={2200}>2.200 V</option>
                        <option value={13800}>13.800 V</option>
                      </>
                    ) : (
                      <>
                        <option value={12}>12 V</option>
                        <option value={24}>24 V</option>
                        <option value={48}>48 V</option>
                        <option value={125}>125 V</option>
                        <option value={220}>220 V</option>
                        <option value={400}>400 V</option>
                        <option value={600}>600 V</option>
                        <option value={800}>800 V</option>
                        <option value={1000}>1.000 V</option>
                      </>
                    )}
                  </select>
                </div>
                {input.circuitType === "AC" && (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">Fator de Potência (cos φ)</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0.1"
                        max="1"
                        value={input.powerFactor}
                        onChange={(e) => handleInputChange("powerFactor", e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                        placeholder="Ex: 0.85"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">Nº de Fases</label>
                      <select
                        value={input.phases}
                        onChange={(e) => handleInputChange("phases", e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                      >
                        <option value={3}>Trifásico</option>
                        <option value={1}>Monofásico</option>
                      </select>
                    </div>
                  </>
                )}
                <div className="sm:col-span-2 lg:col-span-1">
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Comprimento do Circuito (m)</label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    value={input.length}
                    onChange={(e) => handleInputChange("length", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 100"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Limite de Queda de Tensão (%)</label>
                  <select
                    value={input.maxVdPercent}
                    onChange={(e) => handleInputChange("maxVdPercent", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    <option value={4}>4% - Circuito terminal (NBR 5410 Item 6.2.7.2)</option>
                    <option value={5}>5% - Instalação total</option>
                    <option value={7}>7% - Instalação total (cargas não sensíveis)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Cabo */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Info className="h-5 w-5 text-cyan-400" />
                {input.mode === "select" ? "Seleção Automática de Seção" : "Cabo Existente"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {input.mode === "verify" && (
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">Seção do Cabo (mm²)</label>
                    <select
                      value={input.cableSection || 16}
                      onChange={(e) => handleInputChange("cableSection", e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    >
                      {STANDARD_SECTIONS.map((s) => (
                        <option key={s} value={s}>{s} mm²</option>
                      ))}
                    </select>
                  </div>
                )}
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Método de Instalação</label>
                  <select
                    value={input.installation}
                    onChange={(e) => handleInputChange("installation", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    {INSTALLATION_METHODS.map((m) => (
                      <option key={m.value} value={m.value}>{m.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Isolação do Cabo</label>
                  <select
                    value={input.insulation}
                    onChange={(e) => handleInputChange("insulation", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    {INSULATION_TYPES.map((i) => (
                      <option key={i.value} value={i.value}>{i.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Temperatura Ambiente (°C)</label>
                  <input
                    type="number"
                    step="1"
                    min="-10"
                    max="60"
                    value={input.ambientTemp}
                    onChange={(e) => handleInputChange("ambientTemp", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 30"
                  />
                </div>
              </div>
            </div>

            {/* Calculate Button */}
            <div className="pt-4">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleCalculate}
                  disabled={input.current <= 0 || input.length <= 0}
                  className="w-full sm:w-auto px-8 py-4 bg-dcs-primary hover:bg-dcs-primary-dark text-white text-lg font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
                >
                  <Calculator className="h-5 w-5" />
                  Calcular Queda de Tensão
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
                        Excede Limite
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
                      Critérios de Cálculo e Normas Aplicadas (NBR 5410)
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
                    <p className="text-xs font-medium text-muted-foreground mb-1">Corrente (Ib)</p>
                    <p className="text-2xl font-bold text-white">{result.current} A</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Tipo de Circuito</p>
                    <p className="text-xl font-bold text-white">
                      {result.circuitType === "AC" 
                        ? (result.phases === 3 ? "CA Trifásico" : "CA Monofásico") 
                        : "Corrente Contínua (CC)"
                      }
                    </p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Seção do Cabo</p>
                    <p className="text-2xl font-bold text-white">{result.cableName}</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Queda de Tensão</p>
                    <p className={`text-2xl font-bold ${result.voltageDropOk ? "text-green-400" : "text-red-400"}`}>
                      {result.VdPercent}%
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Limite: {result.VdLimit}%</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Vd (Volts)</p>
                    <p className="text-2xl font-bold text-white">{result.Vd.toFixed(1)} V</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4 sm:col-span-2 lg:col-span-1">
                    <p className="text-xs font-medium text-muted-foreground mb-1">R' (Ω/km)</p>
                    <p className="text-xl font-bold text-white">{result.R_corrected.toFixed(4)}</p>
                    <p className="text-xs text-muted-foreground mt-1">R₂₀: {result.R} Ω/km</p>
                  </div>
                  {result.circuitType === "AC" && (
                    <div className="bg-[#1e2a4a] border border-border rounded-xl p-4 sm:col-span-2 lg:col-span-1">
                      <p className="text-xs font-medium text-muted-foreground mb-1">X (Ω/km)</p>
                      <p className="text-xl font-bold text-white">{result.X}</p>
                      <p className="text-xs text-muted-foreground mt-1">sen φ: {result.sinPhi.toFixed(4)}</p>
                    </div>
                  )}
                  {result.circuitType === "DC" && (
                    <div className="bg-[#1e2a4a] border border-border rounded-xl p-4 sm:col-span-2 lg:col-span-1">
                      <p className="text-xs font-medium text-muted-foreground mb-1">cos φ</p>
                      <p className="text-xl font-bold text-white">1,000</p>
                      <p className="text-xs text-muted-foreground mt-1">CC: sem parcela reativa</p>
                    </div>
                  )}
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