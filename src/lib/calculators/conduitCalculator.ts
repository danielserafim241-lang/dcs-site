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

export interface ConduitCalculationInput {
  cables: Array<{
    quantity: number;
    diameter: number;
    type: "power" | "control" | "data";
  }>;
  conduitType: "pvc_rigid" | "pvc_flex" | "metal_rigid" | "metal_flex";
  installationType: "surface" | "embedded" | "aerial";
}

export interface ConduitCalculationOutput {
  totalArea: number;
  totalCables: number;
  maxFillPercentage: number;
  conduitTypeLabel: string;
  results: Array<{
    tradeSize: string;
    internalDiameter: number;
    internalArea: number;
    fillPercentage: number;
    suitable: boolean;
    type: string;
  }>;
  recommendedConduit: {
    tradeSize: string;
    internalDiameter: number;
    internalArea: number;
    fillPercentage: number;
    suitable: boolean;
    type: string;
  } | null;
  messages: string[];
  criteria: string[];
  status: "ok" | "warning" | "error";
  message: string;
  maxAllowedPercentage: number;
  recommendedConduitStr: string;
}

export const CABLE_TYPES = [
  { value: "power", label: "Potência", color: "bg-red-500", maxFill: 50, description: "Cabos de potência" },
  { value: "control", label: "Comando", color: "bg-blue-500", maxFill: 40, description: "Cabos de comando/sinal" },
  { value: "data", label: "Dados/Sinal", color: "bg-green-500", maxFill: 40, description: "Cabos de dados/instrumentação" },
];

export const CONDUIT_TYPES = [
  { value: "pvc_rigid", label: "PVC Rígido", description: "PVC rígido rosqueável (NBR 14758)" },
  { value: "pvc_flex", label: "PVC Flexível", description: "PVC flexível corrugado" },
  { value: "metal_rigid", label: "Metálico Rígido", description: "Aço galvanizado rosqueável (NBR 14758)" },
  { value: "metal_flex", label: "Metálico Flexível", description: "Aço galvanizado flexível" },
];

// Diâmetros internos nominais em mm (NBR 14758 / NEMA)
export const STANDARD_CONDUITS = [
  // PVC Rígido - Diâmetros internos nominais
  { tradeSize: "1/2\" (16mm)", internalDiameter: 16.0, internalArea: 201, type: "pvc_rigid" },
  { tradeSize: "3/4\" (21mm)", internalDiameter: 21.0, internalArea: 346, type: "pvc_rigid" },
  { tradeSize: "1\" (27mm)", internalDiameter: 27.0, internalArea: 573, type: "pvc_rigid" },
  { tradeSize: "1.1/4\" (35mm)", internalDiameter: 35.0, internalArea: 962, type: "pvc_rigid" },
  { tradeSize: "1.1/2\" (41mm)", internalDiameter: 41.0, internalArea: 1320, type: "pvc_rigid" },
  { tradeSize: "2\" (53mm)", internalDiameter: 53.0, internalArea: 2206, type: "pvc_rigid" },
  { tradeSize: "2.1/2\" (63mm)", internalDiameter: 63.0, internalArea: 3117, type: "pvc_rigid" },
  { tradeSize: "3\" (78mm)", internalDiameter: 78.0, internalArea: 4778, type: "pvc_rigid" },
  { tradeSize: "4\" (103mm)", internalDiameter: 103.0, internalArea: 8332, type: "pvc_rigid" },

  // PVC Flexível - Diâmetros internos nominais (ligeiramente menores)
  { tradeSize: "1/2\" (16mm)", internalDiameter: 15.5, internalArea: 189, type: "pvc_flex" },
  { tradeSize: "3/4\" (21mm)", internalDiameter: 20.5, internalArea: 330, type: "pvc_flex" },
  { tradeSize: "1\" (27mm)", internalDiameter: 26.0, internalArea: 531, type: "pvc_flex" },
  { tradeSize: "1.1/4\" (35mm)", internalDiameter: 34.0, internalArea: 908, type: "pvc_flex" },
  { tradeSize: "1.1/2\" (41mm)", internalDiameter: 40.0, internalArea: 1257, type: "pvc_flex" },
  { tradeSize: "2\" (53mm)", internalDiameter: 51.0, internalArea: 2043, type: "pvc_flex" },

  // Metálico Rígido (Aço galvanizado) - Diâmetros internos
  { tradeSize: "1/2\" (16mm)", internalDiameter: 15.8, internalArea: 196, type: "metal_rigid" },
  { tradeSize: "3/4\" (21mm)", internalDiameter: 20.9, internalArea: 343, type: "metal_rigid" },
  { tradeSize: "1\" (27mm)", internalDiameter: 26.6, internalArea: 556, type: "metal_rigid" },
  { tradeSize: "1.1/4\" (35mm)", internalDiameter: 35.1, internalArea: 968, type: "metal_rigid" },
  { tradeSize: "1.1/2\" (41mm)", internalDiameter: 40.9, internalArea: 1314, type: "metal_rigid" },
  { tradeSize: "2\" (53mm)", internalDiameter: 52.5, internalArea: 2165, type: "metal_rigid" },
  { tradeSize: "2.1/2\" (63mm)", internalDiameter: 62.7, internalArea: 3086, type: "metal_rigid" },
  { tradeSize: "3\" (78mm)", internalDiameter: 77.9, internalArea: 4768, type: "metal_rigid" },
  { tradeSize: "4\" (103mm)", internalDiameter: 102.3, internalArea: 8214, type: "metal_rigid" },

  // Metálico Flexível - Diâmetros internos
  { tradeSize: "1/2\" (16mm)", internalDiameter: 15.0, internalArea: 177, type: "metal_flex" },
  { tradeSize: "3/4\" (21mm)", internalDiameter: 20.0, internalArea: 314, type: "metal_flex" },
  { tradeSize: "1\" (27mm)", internalDiameter: 25.5, internalArea: 511, type: "metal_flex" },
  { tradeSize: "1.1/4\" (35mm)", internalDiameter: 33.5, internalArea: 881, type: "metal_flex" },
  { tradeSize: "1.1/2\" (41mm)", internalDiameter: 39.5, internalArea: 1225, type: "metal_flex" },
  { tradeSize: "2\" (53mm)", internalDiameter: 50.5, internalArea: 2003, type: "metal_flex" },
];

// Limites de ocupação NBR 5410 (Item 6.2.11) / NBR 14758
// 1 cabo: 53%, 2 cabos: 31%, 3+ cabos: 40%
export function getMaxFillPercentage(totalCables: number): number {
  if (totalCables === 1) return 53;
  if (totalCables === 2) return 31;
  return 40;
}

export function translateConduitType(type: string): string {
  const translations: Record<string, string> = {
    pvc_rigid: "PVC Rígido",
    pvc_flex: "PVC Flexível",
    metal_rigid: "Metálico Rígido (Aço Galv.)",
    metal_flex: "Metálico Flexível (Aço Galv.)",
  };
  return translations[type] || type;
}

export function calculateConduitFill(input: ConduitCalculationInput): ConduitCalculationOutput {
  const messages: string[] = [];
  const criteria: string[] = [];
  let status: "ok" | "warning" | "error" = "ok";

  const { cables, conduitType, installationType } = input;

  // 1. Calcular área total dos cabos
  let totalArea = 0;
  let totalCables = 0;

  cables.forEach((cable) => {
    const cableArea = Math.PI * Math.pow(cable.diameter / 2, 2);
    const cableTotalArea = cableArea * cable.quantity;
    totalArea += cableTotalArea;
    totalCables += cable.quantity;

    const cableTypeLabel = cable.type === "power" ? "Potência" : cable.type === "control" ? "Comando/Dados" : "Dados/Instrumentação";
    messages.push(`${cableTypeLabel}: ${cable.quantity}x Ø${cable.diameter}mm → ${cableTotalArea.toFixed(1)} mm²`);
  });

  const maxFillPercentage = getMaxFillPercentage(totalCables);

  criteria.push(
    `1. Área Total dos Cabos:`,
    `  Soma das áreas transversais: A = Σ (π × (d/2)² × qtd)`,
    `  Área total calculada: ${totalArea.toFixed(1)} mm²`,
    `  Total de cabos: ${totalCables}`,
    `  Limite de ocupação (NBR 5410 / NBR 14758): ${maxFillPercentage}% (${totalCables === 1 ? "1 cabo" : totalCables === 2 ? "2 cabos" : "3+ cabos"})`
  );

  const conduitTypeLabel = translateConduitType(conduitType);

  messages.push(`Tipo de eletroduto: ${conduitTypeLabel}`);
  messages.push(`Limite de ocupação: ${maxFillPercentage}%`);

  criteria.push(
    `2. Tipo de Eletroduto e Limite de Ocupação (NBR 5410 Item 6.2.11 / NBR 14758):`,
    `  Tipo: ${conduitTypeLabel}`,
    `  Instalação: ${installationType === "surface" ? "Superfície" : installationType === "embedded" ? "Embutido" : "Aérea"}`,
    `  Total de cabos: ${totalCables}`,
    `  Limite aplicável: ${maxFillPercentage}%`
  );

  // Filtrar eletrodutos do tipo selecionado
  const conduitsOfType = STANDARD_CONDUITS.filter((c) => c.type === conduitType);

  // Avaliar eletrodutos - ocupação física real
  const results = conduitsOfType.map((conduit) => {
    const physicalFillPercentage = conduit.internalArea > 0 ? (totalArea / conduit.internalArea) * 100 : 0;
    const suitable = physicalFillPercentage <= maxFillPercentage;
    return {
      ...conduit,
      fillPercentage: Math.round(physicalFillPercentage * 10) / 10,
      suitable,
    };
  });

  const suitableConduits = results.filter((c) => c.suitable);

  let recommendedConduit: typeof results[0] | null = null;

  if (suitableConduits.length > 0) {
    // Priorizar o menor que atende (mais econômico)
    recommendedConduit = [...suitableConduits].sort((a, b) => a.internalArea - b.internalArea)[0];
  }

  let message = "";
  let recommendedConduitStr = "";

  if (totalArea === 0) {
    status = "error";
    message = "Adicione pelo menos um cabo com diâmetro válido para calcular.";
  } else if (suitableConduits.length === 0) {
    status = "error";
    message = `Nenhum eletroduto padrão comporta os cabos (área: ${totalArea.toFixed(1)} mm², limite: ${maxFillPercentage}%). Considere eletrodutos maiores ou reduzir quantidade de cabos.`;
  } else if (recommendedConduit && recommendedConduit.fillPercentage > maxFillPercentage) {
    status = "error";
    message = `Eletroduto recomendado EXCEDE o limite (${recommendedConduit.fillPercentage}% > ${maxFillPercentage}%).`;
  } else if (recommendedConduit && recommendedConduit.fillPercentage > maxFillPercentage * 0.85) {
    status = "warning";
    message = `Eletroduto recomendado com ${recommendedConduit.fillPercentage}% de ocupação. Dentro do limite (${maxFillPercentage}%), mas acima de 85% do limite — considere eletroduto maior para margem.`;
  } else if (recommendedConduit) {
    status = "ok";
    message = `Eletroduto recomendado com ${recommendedConduit.fillPercentage}% de ocupação. Dentro do limite (${maxFillPercentage}%) com margem adequada.`;
  } else {
    status = "error";
    message = "Erro interno: nenhum eletroduto recomendado encontrado.";
  }

  if (recommendedConduit) {
    recommendedConduitStr = `${recommendedConduit.tradeSize} (${recommendedConduit.type.replace("_", " ")})`;
  }

  return {
    totalArea: Math.round(totalArea * 100) / 100,
    totalCables,
    maxFillPercentage,
    conduitTypeLabel,
    results,
    recommendedConduit,
    messages,
    criteria,
    status,
    message,
    maxAllowedPercentage: maxFillPercentage,
    recommendedConduitStr,
  };
}

// Export para uso em componentes
export const CONDUIT_DATABASE = STANDARD_CONDUITS;