"use client";

export interface CableInput {
  id: string;
  quantity: number;
  diameter: number;
  area: number | string;
  type: "power" | "control" | "data";
  tag?: string;
  source?: string;
}

export interface StandardCable {
  bitola: number;
  diametroExterno: number;
  nome: string;
  config: string;
  areaConfig?: string;
}

export interface StandardCableGroup {
  label: string;
  fabricante: string;
  pagina: string;
  cables: StandardCable[];
}

export interface CalculationResult {
  totalArea: number;
  fillPercentage: number;
  maxAllowedPercentage: number;
  recommendedTray: string;
  recommendedTrayArea: number;
  status: "ok" | "warning" | "error";
  message: string;
  trayOptions: TrayOption[];
  criteria: string[];
  messages: string[];
}

export interface TrayOption {
  width: number;
  height: number;
  area: number;
  fillPercentage: number;
  suitable: boolean;
  type: string;
}

export const CABLE_TYPES = [
  { value: "power", label: "Potência", color: "bg-red-500", maxFill: 50, description: "Cabos de potência (NBR 5410: 50%)" },
  { value: "control", label: "Comando", color: "bg-blue-500", maxFill: 40, description: "Cabos de comando/sinal (NBR 5410: 40%)" },
  { value: "data", label: "Dados/Sinal", color: "bg-green-500", maxFill: 40, description: "Cabos de dados/instrumentação (NBR 5410: 40%)" },
];

export const TRAY_TYPES = [
  { value: "perforated", label: "Eletrocalha Perfurada", description: "Fundo e laterais perfurados - melhor ventilação" },
  { value: "wire_mesh", label: "Eletrocalha Telada/Aramada", description: "Estrutura em malha de arame - máxima ventilação" },
  { value: "ladder", label: "Leito (Cable Ladder)", description: "Perfis laterais com degraus - cabos pesados" },
  { value: "solid", label: "Bandeja Sólida (Fundo cego)", description: "Fundo liso - proteção mecânica, menor ventilação" },
];

export const STANDARD_TRAYS: TrayOption[] = [
  // Altura 50mm
  { width: 50, height: 50, area: 2200, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 100, height: 50, area: 4500, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 150, height: 50, area: 6800, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 200, height: 50, area: 9200, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 300, height: 50, area: 13800, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 400, height: 50, area: 18500, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 500, height: 50, area: 23200, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 600, height: 50, area: 27800, fillPercentage: 0, suitable: false, type: "perforated" },

  // Altura 75mm
  { width: 100, height: 75, area: 6800, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 150, height: 75, area: 10200, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 200, height: 75, area: 13700, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 300, height: 75, area: 20600, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 400, height: 75, area: 27500, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 500, height: 75, area: 34400, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 600, height: 75, area: 41300, fillPercentage: 0, suitable: false, type: "perforated" },

  // Altura 100mm
  { width: 100, height: 100, area: 9200, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 150, height: 100, area: 13800, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 200, height: 100, area: 18500, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 300, height: 100, area: 27800, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 400, height: 100, area: 37000, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 500, height: 100, area: 46300, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 600, height: 100, area: 55500, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 800, height: 100, area: 74000, fillPercentage: 0, suitable: false, type: "perforated" },
  { width: 1000, height: 100, area: 92500, fillPercentage: 0, suitable: false, type: "perforated" },

  // Altura 125mm - Leitos reforçados
  { width: 200, height: 125, area: 23200, fillPercentage: 0, suitable: false, type: "ladder" },
  { width: 300, height: 125, area: 34800, fillPercentage: 0, suitable: false, type: "ladder" },
  { width: 400, height: 125, area: 46300, fillPercentage: 0, suitable: false, type: "ladder" },
  { width: 500, height: 125, area: 57900, fillPercentage: 0, suitable: false, type: "ladder" },
  { width: 600, height: 125, area: 69500, fillPercentage: 0, suitable: false, type: "ladder" },
  { width: 800, height: 125, area: 92600, fillPercentage: 0, suitable: false, type: "ladder" },
  { width: 1000, height: 125, area: 115800, fillPercentage: 0, suitable: false, type: "ladder" },

  // Altura 150mm
  { width: 300, height: 150, area: 41800, fillPercentage: 0, suitable: false, type: "ladder" },
  { width: 400, height: 150, area: 55800, fillPercentage: 0, suitable: false, type: "ladder" },
  { width: 500, height: 150, area: 69700, fillPercentage: 0, suitable: false, type: "ladder" },
  { width: 600, height: 150, area: 83600, fillPercentage: 0, suitable: false, type: "ladder" },
  { width: 800, height: 150, area: 111500, fillPercentage: 0, suitable: false, type: "ladder" },
  { width: 1000, height: 150, area: 139400, fillPercentage: 0, suitable: false, type: "ladder" },
];

export const MAX_FILL_BY_TYPE = {
  power: 50,
  control: 40,
  data: 40,
};

export const TRAY_VENTILATION_FACTOR = {
  perforated: 1.0,
  wire_mesh: 1.05,
  ladder: 1.1,
  solid: 0.85,
};

export function translateTrayType(type: string): string {
  const translations: Record<string, string> = {
    perforated: "Perfurada",
    wire_mesh: "Telada/Aramada",
    ladder: "Leito (Cable Ladder)",
    solid: "Sólida (Fundo cego)",
  };
  return translations[type] || type;
}

export function translateCableType(type: string): string {
  const translations: Record<string, string> = {
    power: "Potência",
    control: "Comando/Dados",
    data: "Dados/Instrumentação",
  };
  return translations[type] || type;
}

function calculateCableArea(diameter: number): number {
  return Math.PI * Math.pow(diameter / 2, 2);
}

export interface TrayCalculationInput {
  cables: Array<{
    quantity: number;
    diameter: number;
    type: "power" | "control" | "data";
  }>;
  trayType: "perforated" | "wire_mesh" | "ladder" | "solid";
}

export interface TrayCalculationOutput {
  totalArea: number;
  maxFillPercentage: number;
  adjustedMaxFill: number;
  idealThreshold: number;
  warningThreshold: number;
  trayTypeLabel: string;
  ventilationFactor: number;
  results: Array<{
    width: number;
    height: number;
    area: number;
    fillPercentage: number;
    suitable: boolean;
    type: string;
  }>;
  recommendedTray: {
    width: number;
    height: number;
    area: number;
    fillPercentage: number;
    suitable: boolean;
    type: string;
  } | null;
  messages: string[];
  criteria: string[];
  status: "ok" | "warning" | "error";
  message: string;
  maxAllowedPercentage: number;
  recommendedTrayStr: string;
}

export function calculateTrayFill(input: TrayCalculationInput): CalculationResult {
  const messages: string[] = [];
  const criteria: string[] = [];
  let status: "ok" | "warning" | "error" = "ok";

  const { cables, trayType } = input;

  // 1. Calcular área total dos cabos
  let totalArea = 0;
  let maxFillPercentage = 50;

  cables.forEach((cable) => {
    const cableArea = Math.PI * Math.pow(cable.diameter / 2, 2);
    const cableTotalArea = cableArea * cable.quantity;
    totalArea += cableTotalArea;

    const typeMaxFill = cable.type === "power" ? 50 : 40;
    if (typeMaxFill < maxFillPercentage) {
      maxFillPercentage = typeMaxFill;
    }

    const cableTypeLabel = cable.type === "power" ? "Potência" : cable.type === "control" ? "Comando/Dados" : "Dados/Instrumentação";
    messages.push(`${cableTypeLabel}: ${cable.quantity}x Ø${cable.diameter}mm → ${cableTotalArea.toFixed(1)} mm² (limite: ${typeMaxFill}%)`);
  });

  criteria.push(
    `1. Área Total dos Cabos:`,
    `  Soma das áreas transversais: A = Σ (π × (d/2)² × qtd)`,
    `  Área total calculada: ${totalArea.toFixed(1)} mm²`,
    `  Limite de ocupação mais restritivo: ${maxFillPercentage}% (NBR 5410)`
  );

  const ventilationFactor = TRAY_VENTILATION_FACTOR[trayType];
  const adjustedMaxFill = maxFillPercentage * ventilationFactor;

  const trayTypeLabels: Record<string, string> = {
    perforated: "Perfurada",
    wire_mesh: "Telada/Aramada",
    ladder: "Leito (Cable Ladder)",
    solid: "Sólida (Fundo cego)",
  };
  const trayTypeLabel = trayTypeLabels[trayType] || trayType;

  messages.push(`Tipo de bandeja: ${trayTypeLabel}`);
  messages.push(`Fator de ventilação: ${ventilationFactor}`);
  messages.push(`Limite ajustado: ${maxFillPercentage}% × ${ventilationFactor} = ${adjustedMaxFill.toFixed(1)}%`);

  criteria.push(
    `2. Fator de Ventilação da Bandeja (NBR 5410 - Item 6.2.11 / Tabela 42):`,
    `  Tipo: ${trayTypeLabel}`,
    `  Fator: ${ventilationFactor}`,
    `  Limite base: ${maxFillPercentage}%`,
    `  Limite ajustado: ${maxFillPercentage}% × ${ventilationFactor} = ${adjustedMaxFill.toFixed(1)}%`
  );

  // Avaliar bandejas - ocupação física real
  const results = STANDARD_TRAYS.map((tray) => {
    const physicalFillPercentage = tray.area > 0 ? (totalArea / tray.area) * 100 : 0;
    const suitable = physicalFillPercentage <= adjustedMaxFill;
    return {
      ...tray,
      fillPercentage: Math.round(physicalFillPercentage * 10) / 10,
      suitable,
    };
  });

  const suitableTrays = results.filter((t) => t.suitable);

  const idealThreshold = adjustedMaxFill * 0.75;
  const warningThreshold = adjustedMaxFill;

  let recommendedTray: typeof STANDARD_TRAYS[0] | null = null;
  
  // Priority 1: Selected type
  const traysOfType = suitableTrays.filter((t) => t.type === trayType);
  if (traysOfType.length > 0) {
    recommendedTray = [...traysOfType].sort((a, b) => {
      const aHigh = a.height >= 100 ? 0 : 1;
      const bHigh = b.height >= 100 ? 0 : 1;
      if (aHigh !== bHigh) return aHigh - bHigh;
      const aDist = Math.abs(a.fillPercentage - 0.75 * adjustedMaxFill);
      const bDist = Math.abs(b.fillPercentage - 0.75 * adjustedMaxFill);
      return aDist - bDist;
    })[0];
  }

  // Priority 2: Fallback to other types
  if (!recommendedTray) {
    const otherTypes = suitableTrays.filter((t) => t.type !== trayType);
    if (otherTypes.length > 0) {
      recommendedTray = [...otherTypes].sort((a, b) => {
        const aHigh = a.height >= 100 ? 0 : 1;
        const bHigh = b.height >= 100 ? 0 : 1;
        if (aHigh !== bHigh) return aHigh - bHigh;
        const aDist = Math.abs(a.fillPercentage - 0.75 * adjustedMaxFill);
        const bDist = Math.abs(b.fillPercentage - 0.75 * adjustedMaxFill);
        return aDist - bDist;
      })[0];
    }
  }

  let message = "";
  let recommendedTrayStr = "";

  if (totalArea === 0) {
    status = "error";
    message = "Adicione pelo menos um cabo com diâmetro válido para calcular.";
  } else if (suitableTrays.length === 0) {
    status = "error";
    message = `Nenhuma eletrocalha/leito padrão comporta os cabos (área: ${totalArea.toFixed(1)} mm², limite: ${adjustedMaxFill.toFixed(1)}%). Considere bandejas maiores, reduzir cabos ou usar leito.`;
  } else if (recommendedTray && recommendedTray.fillPercentage > adjustedMaxFill) {
    status = "error";
    message = `Eletrocalha recomendada EXCEDE o limite (${recommendedTray.fillPercentage}% > ${adjustedMaxFill.toFixed(1)}%).`;
  } else if (recommendedTray && recommendedTray.fillPercentage > adjustedMaxFill * 0.75) {
    status = "warning";
    message = `Eletrocalha recomendada com ${recommendedTray.fillPercentage}% de ocupação. Dentro do limite (${adjustedMaxFill.toFixed(1)}%), mas acima de 75% do limite — considere bandeja maior para margem.`;
  } else if (recommendedTray) {
    status = "ok";
    message = `Eletrocalha recomendada com ${recommendedTray.fillPercentage}% de ocupação. Dentro do limite (${adjustedMaxFill.toFixed(1)}%) com margem conservadora.`;
  } else {
    status = "error";
    message = "Erro interno: nenhuma bandeja recomendada encontrada.";
  }

  if (recommendedTray) {
    recommendedTrayStr = `${recommendedTray.width}x${recommendedTray.height} (${translateTrayType(recommendedTray.type)})`;
  }

  return {
    totalArea: Math.round(totalArea * 100) / 100,
    fillPercentage: recommendedTray ? Math.round(recommendedTray.fillPercentage * 10) / 10 : 0,
    maxAllowedPercentage: Math.round(adjustedMaxFill * 10) / 10,
    recommendedTray: recommendedTrayStr,
    recommendedTrayArea: recommendedTray ? recommendedTray.area : 0,
    status,
    message,
    trayOptions: results,
    criteria,
    messages,
  };
}

// Export the full STANDARD_TRAYS for use in components
export const TRAY_DATABASE = STANDARD_TRAYS;