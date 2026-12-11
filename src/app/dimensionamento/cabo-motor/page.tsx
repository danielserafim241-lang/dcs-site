"use client";

import React, { useState } from "react";
import { Calculator, ArrowLeft, Download, AlertCircle, CheckCircle2, Info, Zap, Shield, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

interface MotorInput {
  power: number;        // kW
  voltage: number;      // V
  powerFactor: number;  // cos φ
  efficiency: number;   // %
  length: number;       // metros
  installation: "B1" | "B2" | "C" | "E" | "F"; // NBR 5410 métodos
  insulation: "PVC" | "XLPE" | "EPR"; // tipo de isolação
  phases: 1 | 3;        // monofásico ou trifásico
  ambientTemp: number;  // °C
  grouping: number;     // nº de circuitos
}

interface CableResult {
  current: number;           // A (Ib - corrente de projeto do motor)
  currentCorrected: number;  // A (Iz requerida = Ib / (k1 × k2))
  section: number;           // mm²
  cableName: string;         // ex: "120 mm²"
  voltageDrop: number;       // %
  voltageDropOk: boolean;
  protection: string;        // disjuntor recomendado
  protectionOk: boolean;
  status: "ok" | "warning" | "error";
  messages: string[];
  criteria: string[];        // Critérios e normas utilizadas
}

const INSTALLATION_METHODS = [
  { value: "B1", label: "B1 - Eletroduto em parede" },
  { value: "B2", label: "B2 - Eletroduto no teto/piso" },
  { value: "C", label: "C - Direto em parede/bandeja lisa" },
  { value: "E", label: "E - Eletrocalha perfurada/leito (multipolar)" },
  { value: "F", label: "F - Eletrocalha perfurada/leito (unipolares trifólio)" },
];

const INSULATION_TYPES = [
  { value: "PVC", label: "PVC (70°C)", maxTemp: 70 },
  { value: "XLPE", label: "XLPE (90°C)", maxTemp: 90 },
  { value: "EPR", label: "EPR (90°C)", maxTemp: 90 },
];

const STANDARD_SECTIONS = [
  1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500, 630
];

// ============================================================
// TABELAS DE CAPACIDADE DE CORRENTE (Iz) A 30°C - Cobre
// Base: NBR 5410 Tabelas 36, 38 (PVC 70°C) e equivalentes 90°C
// ============================================================

// Tabela 36 - Método B1 (Eletroduto em parede) - 3 condutores carregados
const TABLE_B1_3C_PVC: Record<number, { current: number; resistance: number; reactance: number }> = {
  1.5: { current: 15.5, resistance: 12.1, reactance: 0.115 },
  2.5: { current: 21, resistance: 7.41, reactance: 0.105 },
  4: { current: 28, resistance: 4.61, reactance: 0.1 },
  6: { current: 36, resistance: 3.08, reactance: 0.095 },
  10: { current: 49, resistance: 1.83, reactance: 0.09 },
  16: { current: 66, resistance: 1.15, reactance: 0.085 },
  25: { current: 86, resistance: 0.727, reactance: 0.085 },
  35: { current: 107, resistance: 0.524, reactance: 0.08 },
  50: { current: 129, resistance: 0.387, reactance: 0.08 },
  70: { current: 164, resistance: 0.268, reactance: 0.075 },
  95: { current: 198, resistance: 0.193, reactance: 0.075 },
  120: { current: 228, resistance: 0.153, reactance: 0.075 },
  150: { current: 258, resistance: 0.124, reactance: 0.075 },
  185: { current: 294, resistance: 0.0991, reactance: 0.075 },
  240: { current: 343, resistance: 0.0754, reactance: 0.075 },
  300: { current: 391, resistance: 0.0601, reactance: 0.075 },
  400: { current: 448, resistance: 0.047, reactance: 0.075 },
  500: { current: 511, resistance: 0.0366, reactance: 0.075 },
  630: { current: 579, resistance: 0.0283, reactance: 0.075 },
};

// Tabela 36 - Método C (Direto em parede/bandeja lisa) - 3 condutores carregados
const TABLE_C_3C_PVC: Record<number, { current: number; resistance: number; reactance: number }> = {
  1.5: { current: 17.5, resistance: 12.1, reactance: 0.115 },
  2.5: { current: 24, resistance: 7.41, reactance: 0.105 },
  4: { current: 32, resistance: 4.61, reactance: 0.1 },
  6: { current: 41, resistance: 3.08, reactance: 0.095 },
  10: { current: 57, resistance: 1.83, reactance: 0.09 },
  16: { current: 76, resistance: 1.15, reactance: 0.085 },
  25: { current: 101, resistance: 0.727, reactance: 0.085 },
  35: { current: 125, resistance: 0.524, reactance: 0.08 },
  50: { current: 151, resistance: 0.387, reactance: 0.08 },
  70: { current: 192, resistance: 0.268, reactance: 0.075 },
  95: { current: 232, resistance: 0.193, reactance: 0.075 },
  120: { current: 269, resistance: 0.153, reactance: 0.075 },
  150: { current: 300, resistance: 0.124, reactance: 0.075 },
  185: { current: 341, resistance: 0.0991, reactance: 0.075 },
  240: { current: 400, resistance: 0.0754, reactance: 0.075 },
  300: { current: 458, resistance: 0.0601, reactance: 0.075 },
  400: { current: 528, resistance: 0.047, reactance: 0.075 },
  500: { current: 608, resistance: 0.0366, reactance: 0.075 },
  630: { current: 698, resistance: 0.0283, reactance: 0.075 },
};

// Tabela 38 - Método E (Eletrocalha perfurada/leito - multipolar) - 3 condutores carregados
// Valores com errata/revisão NBR 5410:2004 (95mm²=215A, 120mm²=249A)
const TABLE_E_3C_PVC: Record<number, { current: number; resistance: number; reactance: number }> = {
  1.5: { current: 18.5, resistance: 12.1, reactance: 0.115 },
  2.5: { current: 25, resistance: 7.41, reactance: 0.105 },
  4: { current: 34, resistance: 4.61, reactance: 0.1 },
  6: { current: 43, resistance: 3.08, reactance: 0.095 },
  10: { current: 60, resistance: 1.83, reactance: 0.09 },
  16: { current: 80, resistance: 1.15, reactance: 0.085 },
  25: { current: 106, resistance: 0.727, reactance: 0.085 },
  35: { current: 131, resistance: 0.524, reactance: 0.08 },
  50: { current: 158, resistance: 0.387, reactance: 0.08 },
  70: { current: 201, resistance: 0.268, reactance: 0.075 },
  95: { current: 215, resistance: 0.193, reactance: 0.075 },  // Valor errata NBR 5410
  120: { current: 249, resistance: 0.153, reactance: 0.075 }, // Valor errata NBR 5410
  150: { current: 286, resistance: 0.124, reactance: 0.075 },
  185: { current: 324, resistance: 0.0991, reactance: 0.075 },
  240: { current: 380, resistance: 0.0754, reactance: 0.075 },
  300: { current: 435, resistance: 0.0601, reactance: 0.075 },
  400: { current: 500, resistance: 0.047, reactance: 0.075 },
  500: { current: 570, resistance: 0.0366, reactance: 0.075 },
  630: { current: 645, resistance: 0.0283, reactance: 0.075 },
};

// Tabela 38 - Método F (Eletrocalha perfurada/leito - unipolares trifólio) - 3 condutores carregados
const TABLE_F_3C_PVC: Record<number, { current: number; resistance: number; reactance: number }> = {
  1.5: { current: 19.5, resistance: 12.1, reactance: 0.115 },
  2.5: { current: 27, resistance: 7.41, reactance: 0.105 },
  4: { current: 36, resistance: 4.61, reactance: 0.1 },
  6: { current: 46, resistance: 3.08, reactance: 0.095 },
  10: { current: 64, resistance: 1.83, reactance: 0.09 },
  16: { current: 85, resistance: 1.15, reactance: 0.085 },
  25: { current: 112, resistance: 0.727, reactance: 0.085 },
  35: { current: 138, resistance: 0.524, reactance: 0.08 },
  50: { current: 167, resistance: 0.387, reactance: 0.08 },
  70: { current: 212, resistance: 0.268, reactance: 0.075 },
  95: { current: 253, resistance: 0.193, reactance: 0.075 },
  120: { current: 290, resistance: 0.153, reactance: 0.075 },
  150: { current: 331, resistance: 0.124, reactance: 0.075 },
  185: { current: 378, resistance: 0.0991, reactance: 0.075 },
  240: { current: 443, resistance: 0.0754, reactance: 0.075 },
  300: { current: 506, resistance: 0.0601, reactance: 0.075 },
  400: { current: 582, resistance: 0.047, reactance: 0.075 },
  500: { current: 663, resistance: 0.0366, reactance: 0.075 },
  630: { current: 751, resistance: 0.0283, reactance: 0.075 },
};

// Monofásico (2 condutores carregados) - PVC 70°C
const TABLE_B1_2C_PVC: Record<number, { current: number; resistance: number; reactance: number }> = {
  1.5: { current: 18.5, resistance: 12.1, reactance: 0.115 },
  2.5: { current: 25, resistance: 7.41, reactance: 0.105 },
  4: { current: 33, resistance: 4.61, reactance: 0.1 },
  6: { current: 43, resistance: 3.08, reactance: 0.095 },
  10: { current: 59, resistance: 1.83, reactance: 0.09 },
  16: { current: 79, resistance: 1.15, reactance: 0.085 },
  25: { current: 104, resistance: 0.727, reactance: 0.085 },
  35: { current: 129, resistance: 0.524, reactance: 0.08 },
  50: { current: 155, resistance: 0.387, reactance: 0.08 },
  70: { current: 197, resistance: 0.268, reactance: 0.075 },
  95: { current: 238, resistance: 0.193, reactance: 0.075 },
  120: { current: 274, resistance: 0.153, reactance: 0.075 },
  150: { current: 310, resistance: 0.124, reactance: 0.075 },
  185: { current: 353, resistance: 0.0991, reactance: 0.075 },
  240: { current: 412, resistance: 0.0754, reactance: 0.075 },
  300: { current: 470, resistance: 0.0601, reactance: 0.075 },
  400: { current: 539, resistance: 0.047, reactance: 0.075 },
  500: { current: 614, resistance: 0.0366, reactance: 0.075 },
  630: { current: 696, resistance: 0.0283, reactance: 0.075 },
};

const TABLE_C_2C_PVC: Record<number, { current: number; resistance: number; reactance: number }> = {
  1.5: { current: 21, resistance: 12.1, reactance: 0.115 },
  2.5: { current: 28, resistance: 7.41, reactance: 0.105 },
  4: { current: 38, resistance: 4.61, reactance: 0.1 },
  6: { current: 48, resistance: 3.08, reactance: 0.095 },
  10: { current: 66, resistance: 1.83, reactance: 0.09 },
  16: { current: 88, resistance: 1.15, reactance: 0.085 },
  25: { current: 117, resistance: 0.727, reactance: 0.085 },
  35: { current: 145, resistance: 0.524, reactance: 0.08 },
  50: { current: 175, resistance: 0.387, reactance: 0.08 },
  70: { current: 222, resistance: 0.268, reactance: 0.075 },
  95: { current: 269, resistance: 0.193, reactance: 0.075 },
  120: { current: 310, resistance: 0.153, reactance: 0.075 },
  150: { current: 351, resistance: 0.124, reactance: 0.075 },
  185: { current: 399, resistance: 0.0991, reactance: 0.075 },
  240: { current: 466, resistance: 0.0754, reactance: 0.075 },
  300: { current: 531, resistance: 0.0601, reactance: 0.075 },
  400: { current: 609, resistance: 0.047, reactance: 0.075 },
  500: { current: 694, resistance: 0.0366, reactance: 0.075 },
  630: { current: 785, resistance: 0.0283, reactance: 0.075 },
};

const TABLE_E_2C_PVC: Record<number, { current: number; resistance: number; reactance: number }> = {
  1.5: { current: 22, resistance: 12.1, reactance: 0.115 },
  2.5: { current: 30, resistance: 7.41, reactance: 0.105 },
  4: { current: 40, resistance: 4.61, reactance: 0.1 },
  6: { current: 51, resistance: 3.08, reactance: 0.095 },
  10: { current: 71, resistance: 1.83, reactance: 0.09 },
  16: { current: 94, resistance: 1.15, reactance: 0.085 },
  25: { current: 125, resistance: 0.727, reactance: 0.085 },
  35: { current: 155, resistance: 0.524, reactance: 0.08 },
  50: { current: 186, resistance: 0.387, reactance: 0.08 },
  70: { current: 237, resistance: 0.268, reactance: 0.075 },
  95: { current: 286, resistance: 0.193, reactance: 0.075 },
  120: { current: 330, resistance: 0.153, reactance: 0.075 },
  150: { current: 373, resistance: 0.124, reactance: 0.075 },
  185: { current: 425, resistance: 0.0991, reactance: 0.075 },
  240: { current: 496, resistance: 0.0754, reactance: 0.075 },
  300: { current: 565, resistance: 0.0601, reactance: 0.075 },
  400: { current: 648, resistance: 0.047, reactance: 0.075 },
  500: { current: 738, resistance: 0.0366, reactance: 0.075 },
  630: { current: 835, resistance: 0.0283, reactance: 0.075 },
};

const TABLE_F_2C_PVC: Record<number, { current: number; resistance: number; reactance: number }> = {
  1.5: { current: 23, resistance: 12.1, reactance: 0.115 },
  2.5: { current: 31, resistance: 7.41, reactance: 0.105 },
  4: { current: 42, resistance: 4.61, reactance: 0.1 },
  6: { current: 53, resistance: 3.08, reactance: 0.095 },
  10: { current: 74, resistance: 1.83, reactance: 0.09 },
  16: { current: 98, resistance: 1.15, reactance: 0.085 },
  25: { current: 130, resistance: 0.727, reactance: 0.085 },
  35: { current: 161, resistance: 0.524, reactance: 0.08 },
  50: { current: 194, resistance: 0.387, reactance: 0.08 },
  70: { current: 246, resistance: 0.268, reactance: 0.075 },
  95: { current: 294, resistance: 0.193, reactance: 0.075 },
  120: { current: 338, resistance: 0.153, reactance: 0.075 },
  150: { current: 382, resistance: 0.124, reactance: 0.075 },
  185: { current: 436, resistance: 0.0991, reactance: 0.075 },
  240: { current: 510, resistance: 0.0754, reactance: 0.075 },
  300: { current: 582, resistance: 0.0601, reactance: 0.075 },
  400: { current: 668, resistance: 0.047, reactance: 0.075 },
  500: { current: 760, resistance: 0.0366, reactance: 0.075 },
  630: { current: 860, resistance: 0.0283, reactance: 0.075 },
};

// Fator de conversão PVC (70°C) → XLPE/EPR (90°C) ≈ 1.15 para condutores
const INSULATION_FACTOR = { PVC: 1.0, XLPE: 1.15, EPR: 1.15 };

// ============================================================
// FUNÇÕES AUXILIARES
// ============================================================

// Fator de temperatura - Tabela 40 NBR 5410
// Arredonda temperatura para o próximo múltiplo de 5°C (teto)
function getTemperatureFactor(insulation: "PVC" | "XLPE" | "EPR", ambientTemp: number): { factor: number; tempUsed: number } {
  const tempUsed = Math.ceil(ambientTemp / 5) * 5;
  
  if (insulation === "PVC") {
    // PVC 70°C
    if (tempUsed <= 30) return { factor: 1.0, tempUsed };
    if (tempUsed <= 35) return { factor: 0.94, tempUsed };
    if (tempUsed <= 40) return { factor: 0.87, tempUsed };
    if (tempUsed <= 45) return { factor: 0.79, tempUsed };
    if (tempUsed <= 50) return { factor: 0.71, tempUsed };
    if (tempUsed <= 55) return { factor: 0.61, tempUsed };
    return { factor: 0.5, tempUsed };
  } else {
    // XLPE/EPR 90°C
    if (tempUsed <= 30) return { factor: 1.0, tempUsed };
    if (tempUsed <= 35) return { factor: 0.96, tempUsed };
    if (tempUsed <= 40) return { factor: 0.91, tempUsed };
    if (tempUsed <= 45) return { factor: 0.87, tempUsed };
    if (tempUsed <= 50) return { factor: 0.82, tempUsed };
    if (tempUsed <= 55) return { factor: 0.76, tempUsed };
    if (tempUsed <= 60) return { factor: 0.71, tempUsed };
    if (tempUsed <= 65) return { factor: 0.65, tempUsed };
    if (tempUsed <= 70) return { factor: 0.58, tempUsed };
    if (tempUsed <= 75) return { factor: 0.5, tempUsed };
    return { factor: 0.41, tempUsed };
  }
}

// Fator de agrupamento - Tabela 42 NBR 5410
function getGroupingFactor(grouping: number, installation: "B1" | "B2" | "C" | "E" | "F"): number {
  if (grouping <= 1) return 1.0;
  
  if (installation === "B1" || installation === "B2") {
    // Linha 1 Tabela 42: Em feixe, em conduto fechado
    if (grouping <= 2) return 0.80;
    if (grouping <= 3) return 0.70;
    if (grouping <= 4) return 0.65;
    if (grouping <= 5) return 0.60;
    if (grouping <= 6) return 0.57;
    if (grouping <= 7) return 0.54;
    if (grouping <= 8) return 0.52;
    if (grouping <= 9) return 0.50;
    return 0.48;
  } else if (installation === "C") {
    // Linha 2 Tabela 42: Camada única sobre parede/piso ou bandeja não perfurada
    if (grouping <= 2) return 0.85;
    if (grouping <= 3) return 0.79;
    if (grouping <= 4) return 0.75;
    if (grouping <= 5) return 0.72;
    if (grouping <= 6) return 0.69;
    if (grouping <= 7) return 0.67;
    if (grouping <= 8) return 0.65;
    if (grouping <= 9) return 0.63;
    return 0.61;
  } else {
    // E ou F - Eletrocalha perfurada ou leito
    // Linha 4: Bandeja perfurada, cabos encostados
    // Linha 5: Leito, cabos encostados
    // Se espaçamento ≥ 1×diâmetro (multipolar) ou 2×diâmetro (unipolar trifólio) → fator 1.0
    // Assumimos instalação padrão (encostados) - Linha 4
    if (grouping <= 2) return 0.88;
    if (grouping <= 3) return 0.82;
    if (grouping <= 4) return 0.78;
    if (grouping <= 5) return 0.75;
    if (grouping <= 6) return 0.72;
    if (grouping <= 7) return 0.70;
    if (grouping <= 8) return 0.68;
    if (grouping <= 9) return 0.66;
    return 0.64;
  }
}

// Seleciona a tabela correta baseada no método, fases e isolação
function getCableTable(installation: "B1" | "B2" | "C" | "E" | "F", phases: 1 | 3, insulation: "PVC" | "XLPE" | "EPR") {
  const isXLPE = insulation !== "PVC";
  const factor = INSULATION_FACTOR[insulation];
  const loadedConductors = phases === 3 ? 3 : 2;
  
  let baseTable: Record<number, { current: number; resistance: number; reactance: number }>;
  
  if (loadedConductors === 3) {
    // Trifásico - 3 condutores carregados
    switch (installation) {
      case "B1":
      case "B2": // B2 usa mesma tabela que B1 para condutores carregados
        baseTable = TABLE_B1_3C_PVC;
        break;
      case "C":
        baseTable = TABLE_C_3C_PVC;
        break;
      case "E":
        baseTable = TABLE_E_3C_PVC;
        break;
      case "F":
        baseTable = TABLE_F_3C_PVC;
        break;
      default:
        baseTable = TABLE_B1_3C_PVC;
    }
  } else {
    // Monofásico/Bifásico - 2 condutores carregados
    switch (installation) {
      case "B1":
      case "B2":
        baseTable = TABLE_B1_2C_PVC;
        break;
      case "C":
        baseTable = TABLE_C_2C_PVC;
        break;
      case "E":
        baseTable = TABLE_E_2C_PVC;
        break;
      case "F":
        baseTable = TABLE_F_2C_PVC;
        break;
      default:
        baseTable = TABLE_B1_2C_PVC;
    }
  }
  
  // Aplica fator de isolação se XLPE/EPR
  if (isXLPE) {
    const adjustedTable: Record<number, { current: number; resistance: number; reactance: number }> = {};
    for (const [section, data] of Object.entries(baseTable)) {
      const sec = Number(section);
      adjustedTable[sec] = {
        current: Math.round(data.current * factor * 10) / 10,
        resistance: data.resistance,
        reactance: data.reactance,
      };
    }
    return adjustedTable;
  }
  
  return baseTable;
}

// Disjuntores padrão
const STANDARD_BREAKERS = [10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630];

function calculateMotorCable(input: MotorInput): CableResult {
  const messages: string[] = [];
  const criteria: string[] = [];
  let status: "ok" | "warning" | "error" = "ok";

  // 1. Corrente de projeto do circuito (Ib) = Corrente nominal do motor
  // NBR 5410 item 5.3.4.1
  let Ib: number;
  if (input.phases === 3) {
    Ib = (input.power * 1000) / (Math.sqrt(3) * input.voltage * input.powerFactor * (input.efficiency / 100));
  } else {
    Ib = (input.power * 1000) / (input.voltage * input.powerFactor * (input.efficiency / 100));
  }

  messages.push(`Corrente de projeto do circuito (Ib): ${Ib.toFixed(1)} A`);

  criteria.push(
    `Corrente de Projeto do Circuito (Ib) - NBR 5410 item 5.3.4.1:`,
    `  ${input.phases === 3 ? "Trifásico" : "Monofásico"}: Ib = P × 1000 / (${input.phases === 3 ? "√3 × V × cos φ × η" : "V × cos φ × η"})`,
    `  Valores: P=${input.power}kW, V=${input.voltage}V, cos φ=${input.powerFactor}, η=${input.efficiency}%`,
    `  Resultado: Ib = ${Ib.toFixed(1)} A`
  );

  // 2. Fatores de correção
  // k1 = temperatura (Tabela 40), k2 = agrupamento (Tabela 42)
  // NÃO existe k3 de método - a Tabela 36/38 já traz valores por método!
  const { factor: k1, tempUsed } = getTemperatureFactor(input.insulation, input.ambientTemp);
  const k2 = getGroupingFactor(input.grouping, input.installation);
  
  const kTotal = k1 * k2;
  // Iz requerida = Ib / (k1 × k2) - corrente que o cabo deve suportar a 30°C
  const Iz_required = Ib / kTotal;

  messages.push(`Fator temperatura (k1): ${k1.toFixed(2)} (${input.insulation} a ${tempUsed}°C - Tabela 40)`);
  messages.push(`Fator agrupamento (k2): ${k2.toFixed(2)} (${input.grouping} circuitos, método ${input.installation} - Tabela 42)`);
  messages.push(`Fator total (k1 × k2): ${kTotal.toFixed(3)}`);
  messages.push(`Capacidade requerida do cabo a 30°C (Iz_req = Ib / k): ${Iz_required.toFixed(1)} A`);

  criteria.push(
    `Fatores de Correção (NBR 5410):`,
    `  k1 (Temperatura - Tabela 40): ${k1.toFixed(2)} - ${input.insulation} a ${tempUsed}°C (ref. 30°C, teto para ${Math.ceil(input.ambientTemp/5)*5}°C)`,
    `  k2 (Agrupamento - Tabela 42): ${k2.toFixed(2)} - ${input.grouping} circuitos, método ${input.installation}`,
    `  NOTA: Não se aplica fator de método (k3) pois Tabelas 36/38 já fornecem valores por método`,
    `  k Total = k1 × k2 = ${kTotal.toFixed(3)}`,
    `  Iz Requerida (a 30°C) = Ib / k = ${Ib.toFixed(1)} / ${kTotal.toFixed(3)} = ${Iz_required.toFixed(1)} A`
  );

  // 3. Seleção da seção do cabo (Tabela 36 ou 38 do método selecionado)
  const cableTable = getCableTable(input.installation, input.phases, input.insulation);
  
  // PISO MÍNIMO: Para circuitos de força/motor, Tabela 47 exige mínimo 2,5 mm²
  // (1,5 mm² só para iluminação). Filtramos o array de bitolas.
  const MIN_SECTION_MOTOR = 2.5;
  const eligibleSections = STANDARD_SECTIONS.filter(s => s >= MIN_SECTION_MOTOR);
  
  // Loop de subida: avança bitola até atender AMBOS critérios:
  // 1) Iz_cabo (30°C) ≥ Iz_requerida  E  2) Vd ≤ 4% (item 6.2.7.2)
  let selectedSection = eligibleSections[eligibleSections.length - 1]; // fallback para maior
  let selectedCable: { current: number; resistance: number; reactance: number } | null = null;
  let Iz_cable_30C = 0;
  let Iz_cable_real = 0;
  let VdPercent = 100;
  let Vd = 0;
  
  for (const section of eligibleSections) {
    const cable = cableTable[section];
    if (!cable) continue;
    
    const Iz_30C = cable.current;
    const Iz_real = Iz_30C * kTotal;
    
    // Calcula queda de tensão para esta bitola
    const R = cable.resistance;
    const X = cable.reactance;
    const cosPhi = input.powerFactor;
    const sinPhi = Math.sqrt(1 - cosPhi * cosPhi);
    
    let Vd_test: number;
    if (input.phases === 3) {
      Vd_test = (Math.sqrt(3) * Ib * input.length * (R * cosPhi + X * sinPhi)) / 1000;
    } else {
      Vd_test = (2 * Ib * input.length * (R * cosPhi + X * sinPhi)) / 1000;
    }
    const VdPercent_test = (Vd_test / input.voltage) * 100;
    
    const izOk = Iz_30C >= Iz_required;
    const vdOk = VdPercent_test <= 4; // Limite terminal 4%
    
    if (izOk && vdOk) {
      selectedSection = section;
      selectedCable = cable;
      Iz_cable_30C = Iz_30C;
      Iz_cable_real = Iz_real;
      Vd = Vd_test;
      VdPercent = VdPercent_test;
      break;
    }
  }
  
  // Se não encontrou nenhuma que atenda ambos, pega a maior (última do loop)
  if (!selectedCable) {
    selectedSection = eligibleSections[eligibleSections.length - 1];
    selectedCable = cableTable[selectedSection];
    Iz_cable_30C = selectedCable.current;
    Iz_cable_real = Iz_cable_30C * kTotal;
    
    const R = selectedCable.resistance;
    const X = selectedCable.reactance;
    const cosPhi = input.powerFactor;
    const sinPhi = Math.sqrt(1 - cosPhi * cosPhi);
    if (input.phases === 3) {
      Vd = (Math.sqrt(3) * Ib * input.length * (R * cosPhi + X * sinPhi)) / 1000;
    } else {
      Vd = (2 * Ib * input.length * (R * cosPhi + X * sinPhi)) / 1000;
    }
    VdPercent = (Vd / input.voltage) * 100;
  }
  
  messages.push(`Seção selecionada: ${selectedSection} mm² (Iz a 30°C Tabela ${input.installation === "E" || input.installation === "F" ? "38" : "36"} método ${input.installation}: ${Iz_cable_30C} A)`);
  messages.push(`Capacidade real do cabo (Iz_real = Iz_30C × k): ${Iz_cable_real.toFixed(1)} A`);
  messages.push(`Queda de tensão: ${VdPercent.toFixed(2)}% (limite terminal: 4% - item 6.2.7.2)`);

  criteria.push(
    `Seleção da Seção do Cabo (NBR 5410 - Tabela ${input.installation === "E" || input.installation === "F" ? "38" : "36"} Método ${input.installation}):`,
    `  Piso mínimo circuito força (Tabela 47): 2,5 mm²`,
    `  Critérios combinados: Iz_cabo (30°C) ≥ Iz_req (${Iz_required.toFixed(1)}A) E Vd ≤ 4%`,
    `  Cabo ${selectedSection} mm² - Iz (30°C, método ${input.installation}, ${input.insulation}): ${Iz_cable_30C} A`,
    `  Verificação Iz: ${Iz_cable_30C} A ≥ ${Iz_required.toFixed(1)} A ${Iz_cable_30C >= Iz_required ? "✓" : "✗"}`,
    `  Verificação Vd: ${VdPercent.toFixed(2)}% ≤ 4% ${VdPercent <= 4 ? "✓" : "✗"}`,
    `  Capacidade Real nas condições = ${Iz_cable_30C} × ${kTotal.toFixed(3)} = ${Iz_cable_real.toFixed(1)} A`,
    `  Verificação: Iz_real ≥ Ib → ${Iz_cable_real.toFixed(1)} A ≥ ${Ib.toFixed(1)} A ${Iz_cable_real >= Ib ? "✓" : "✗"}`
  );

  // Verificar se o cabo atende
  const cableOk = Iz_cable_30C >= Iz_required;
  const vdOk = VdPercent <= 4;
  
  if (!cableOk) {
    status = "error";
    messages.push(`⚠ Cabo ${selectedSection} mm² insuficiente: Iz_30C ${Iz_cable_30C}A < ${Iz_required.toFixed(1)}A exigida`);
  } else if (!vdOk) {
    status = "warning";
    messages.push(`⚠ Cabo ${selectedSection} mm² atende Iz mas Vd = ${VdPercent.toFixed(2)}% > 4%`);
  } else if (Iz_cable_real < Ib * 1.05) {
    status = "warning";
    messages.push(`⚠ Cabo ${selectedSection} mm² próximo do limite (Iz_real: ${Iz_cable_real.toFixed(1)}A vs Ib: ${Ib.toFixed(1)}A)`);
  } else {
    messages.push(`✓ Cabo ${selectedSection} mm² atende com folga (Iz_real: ${Iz_cable_real.toFixed(1)}A > Ib: ${Ib.toFixed(1)}A, Vd: ${VdPercent.toFixed(2)}%)`);
  }

  // 5. Proteção (disjuntor) - NBR 5410 item 6.3.3 / 7.2
  // Para motores: disjuntor protege contra curto-circuito; sobrecarga é por relé térmico
  // Disjuntor: Ib ≤ In ≤ Iz_real (proteção do cabo nas condições REAIS de instalação)
  const In_min = Ib;
  const In_max_cable = Iz_cable_real; // USA Iz_real (capacidade corrigida), não Iz_30C
  
  let selectedBreaker = STANDARD_BREAKERS.find(b => 
    b >= In_min && b <= In_max_cable
  );
  
  let breakerNote = "";
  if (!selectedBreaker) {
    selectedBreaker = STANDARD_BREAKERS.find(b => b >= In_min) || STANDARD_BREAKERS[STANDARD_BREAKERS.length - 1];
    breakerNote = " ⚠ (In > Iz_real - requer relé térmico para proteção de sobrecarga do motor)";
    messages.push(`⚠ Disjuntor ${selectedBreaker}A: In > Iz_real (${In_min.toFixed(0)} > ${In_max_cable.toFixed(1)}). Proteção de sobrecarga do motor deve ser por relé térmico/eletrônico ajustado em ${Ib.toFixed(1)}A.`);
  }
  
  messages.push(`Disjuntor recomendado: ${selectedBreaker} A (faixa ideal Ib ≤ In ≤ Iz_real: ${In_min.toFixed(0)}-${In_max_cable.toFixed(1)}A)${breakerNote}`);

  criteria.push(
    `Proteção - Disjuntor (NBR 5410 - Item 6.3.3 / 7.2):`,
    `  Para circuitos de motor:`,
    `  • Proteção contra curto-circuito: Disjuntor (ou fusível)`,
    `  • Proteção contra sobrecarga: Relé térmico/eletrônico ajustado em Ib = ${Ib.toFixed(1)} A`,
    `  Condição cabo: Ib ≤ In ≤ Iz_real (condições reais)`,
    `  Ib = ${Ib.toFixed(1)} A | Iz_real = ${Iz_cable_real.toFixed(1)} A (Iz_30C ${Iz_cable_30C}A × k=${kTotal.toFixed(3)})`,
    `  Faixa ideal para In: ${In_min.toFixed(0)} A a ${In_max_cable.toFixed(1)} A`,
    `  Disjuntor selecionado: ${selectedBreaker} A ${selectedBreaker >= In_min && selectedBreaker <= In_max_cable ? "✓ (na faixa ideal)" : "⚠ (fora da faixa - usar relé térmico)"}`,
    `  Verificações:`,
    `    • In ≥ Ib (suporta corrente motor): ${selectedBreaker} A ≥ ${Ib.toFixed(1)} A ${selectedBreaker >= Ib ? "✓" : "✗"}`,
    `    • In ≤ Iz_real (protege cabo nas condições): ${selectedBreaker} A ≤ ${Iz_cable_real.toFixed(1)} A ${selectedBreaker <= Iz_cable_real ? "✓" : "✗"}`,
    `    • Cabo suporta motor: Iz_real (${Iz_cable_real.toFixed(1)}A) ≥ Ib (${Ib.toFixed(1)}A) ${Iz_cable_real >= Ib ? "✓" : "✗"}`
  );

  // Proteção OK se:
  const protectionOk = selectedBreaker <= Iz_cable_real && 
                       selectedBreaker >= Ib &&
                       Iz_cable_real >= Ib;
  
  const voltageDropOk = VdPercent <= 4;

  if (!voltageDropOk) {
    status = "warning";
    messages.push(`⚠ Queda de tensão excede o limite de 4% (NBR 5410 item 6.2.7.2)`);
  }
  if (!protectionOk) {
    status = "error";
    messages.push(`⚠ Coordenação inadequada: Disjuntor ${selectedBreaker}A, Cabo ${selectedSection}mm² (Iz_real=${Iz_cable_real.toFixed(1)}A), Motor ${Ib.toFixed(1)}A`);
  }
  if (Iz_required > Iz_cable_30C) {
    status = "error";
    messages.push(`⚠ Iz requerida (${Iz_required.toFixed(1)}A) excede Iz do cabo ${selectedSection}mm² (${Iz_cable_30C}A)`);
  }
  if (Iz_cable_real < Ib) {
    status = "error";
    messages.push(`⚠ Capacidade real do cabo (${Iz_cable_real.toFixed(1)}A) < Corrente do motor (${Ib.toFixed(1)}A)`);
  }

  if (status === "ok") {
    messages.unshift("✓ Dimensionamento OK - Todos os critérios atendidos (NBR 5410)");
  }

  return {
    current: Math.round(Ib * 10) / 10,
    currentCorrected: Math.round(Iz_required * 10) / 10,
    section: selectedSection,
    cableName: `${selectedSection} mm²`,
    voltageDrop: Math.round(VdPercent * 100) / 100,
    voltageDropOk,
    protection: `${selectedBreaker} A`,
    protectionOk,
    status,
    messages,
    criteria,
  };
}

export default function CaboMotorPage() {
  const [input, setInput] = useState<MotorInput>({
    power: 110,
    voltage: 380,
    powerFactor: 0.85,
    efficiency: 90,
    length: 75,
    installation: "E",
    insulation: "PVC",
    phases: 3,
    ambientTemp: 34,
    grouping: 1,
  });
  const [result, setResult] = useState<CableResult | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleInputChange = (field: keyof MotorInput, value: string | number) => {
    // Campos que são strings (selects)
    const stringFields: (keyof MotorInput)[] = ["installation", "insulation", "phases"];
    const newValue = stringFields.includes(field) ? value : Number(value);
    setInput(prev => ({ ...prev, [field]: newValue }));
  };

  const handleCalculate = () => {
    const result = calculateMotorCable(input);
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
              Dimensionamento de Cabo de Motor
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-justify">
              Dimensionamento de cabos para motores trifásicos e monofásicos com proteção e queda de tensão conforme NBR 5410.
            </p>
          </div>

          <div className="bg-[#1a2a4a]/90 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-amber-400" />
                Dados do Motor
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Potência (kW)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={input.power}
                    onChange={(e) => handleInputChange("power", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 110"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Tensão (V)</label>
                  <select
                    value={input.voltage}
                    onChange={(e) => handleInputChange("voltage", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                  >
                    <option value={220}>220 V</option>
                    <option value={380}>380 V</option>
                    <option value={440}>440 V</option>
                    <option value={660}>660 V</option>
                    <option value={2200}>2.200 V</option>
                  </select>
                </div>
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
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Rendimento (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="50"
                    max="100"
                    value={input.efficiency}
                    onChange={(e) => handleInputChange("efficiency", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 90"
                  />
                </div>
              </div>
            </div>

            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-400" />
                Configuração da Instalação
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Comprimento do Circuito (m)</label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    value={input.length}
                    onChange={(e) => handleInputChange("length", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 75"
                  />
                </div>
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
              </div>
            </div>

            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Info className="h-5 w-5 text-cyan-400" />
                Condições Ambientais
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    placeholder="Ex: 34"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Agrupamento (nº circuitos)</label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    max="20"
                    value={input.grouping}
                    onChange={(e) => handleInputChange("grouping", e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors"
                    placeholder="Ex: 1"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleCalculate}
                  disabled={input.power <= 0 || input.length <= 0}
                  className="w-full sm:w-auto px-8 py-4 bg-dcs-primary hover:bg-dcs-primary-dark text-white text-lg font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
                >
                  <Calculator className="h-5 w-5" />
                  Calcular Cabo de Motor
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

          {showResults && result && (
            <div className="space-y-6 animate-fade-in-up">
              <div className="bg-[#1a2a4a]/90 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">Resultado do Dimensionamento</h2>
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
                    <p className="text-xs font-medium text-muted-foreground mb-1">Corrente de Projeto (Ib)</p>
                    <p className="text-2xl font-bold text-white">{result.current} A</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Iz Requerida (a 30°C)</p>
                    <p className="text-2xl font-bold text-white">{result.currentCorrected} A</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Seção do Cabo</p>
                    <p className="text-2xl font-bold text-white">{result.cableName}</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Disjuntor Recomendado</p>
                    <p className="text-2xl font-bold text-white">{result.protection}</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4 sm:col-span-2 lg:col-span-1">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Queda de Tensão</p>
                    <p className={`text-2xl font-bold ${result.voltageDropOk ? "text-green-400" : "text-red-400"}`}>
                      {result.voltageDrop}%
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Limite: 4% terminal (item 6.2.7.2)</p>
                  </div>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4 sm:col-span-2 lg:col-span-1">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Proteção</p>
                    <p className={`text-xl font-bold ${result.protectionOk ? "text-green-400" : "text-red-400"}`}>
                      {result.protectionOk ? "OK" : "Revisar"}
                    </p>
                  </div>
                </div>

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