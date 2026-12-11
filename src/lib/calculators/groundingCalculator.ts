"use client";

export interface GroundingInput {
  // Soil parameters
  soilResistivity: number; // ρ - Resistividade do solo (Ω·m)
  
  // Electrode parameters
  electrodeType: "rod" | "grid" | "ring" | "bare_conductor" | "plate";
  electrodeMaterial: "copper" | "steel" | "copper_steel";
  
  // For rods
  rodLength?: number; // L - Comprimento da haste (m)
  rodDiameter?: number; // d - Diâmetro da haste (mm)
  rodCount?: number; // n - Número de hastes
  rodSpacing?: number; // s - Espaçamento entre hastes (m)
  
  // For grid
  gridLength?: number; // L - Comprimento da malha (m)
  gridWidth?: number; // W - Largura da malha (m)
  conductorDiameter?: number; // d - Diâmetro do condutor (mm)
  gridDepth?: number; // h - Profundidade de enterramento (m)
  meshSize?: number; // Tamanho da malha (m)
  
  // For ring
  ringRadius?: number; // R - Raio do anel (m)
  ringConductorDiameter?: number; // d - Diâmetro do condutor (mm)
  ringDepth?: number; // h - Profundidade (m)
  
  // For bare conductor
  conductorLength?: number; // L - Comprimento total (m)
  bareConductorDiameter?: number; // d - Diâmetro (mm)
  conductorDepth?: number; // h - Profundidade (m)
  
  // For plate
  plateArea?: number; // A - Área da placa (m²)
  plateThickness?: number; // t - Espessura (mm)
  plateDepth?: number; // h - Profundidade (m)
  
  // Electrical parameters
  faultCurrent: number; // If - Corrente de falta (A)
  faultDuration: number; // tf - Duração da falta (s)
  systemVoltage: number; // Tensão do sistema (V)
  maxTouchVoltage?: number; // Tensão de toque máxima permitida (V)
  maxStepVoltage?: number; // Tensão de passo máxima permitida (V)
  
  // Safety parameters
  bodyWeight?: number; // Peso da pessoa (kg) - default 70kg
  surfaceLayerResistivity?: number; // ρs - Resistividade da camada de superfície (Ω·m)
  surfaceLayerThickness?: number; // hs - Espessura da camada de superfície (m)
}

export interface GroundingResult {
  // Resistance calculations
  groundResistance: number; // R - Resistência de aterramento (Ω)
  groundResistanceFormula: string;
  
  // Touch and Step Voltage
  touchVoltage: number; // Et - Tensão de toque (V)
  stepVoltage: number; // Es - Tensão de passo (V)
  maxAllowedTouchVoltage: number; // Et_max (V)
  maxAllowedStepVoltage: number; // Es_max (V)
  touchVoltageOk: boolean;
  stepVoltageOk: boolean;
  
  // Ground Potential Rise
  gpr: number; // GPR - Elevação de Potencial de Terra (V)
  
  // Current density
  currentDensity: number; // J - Densidade de corrente linear (A/m)
  maxCurrentDensity: number; // J_max (A/m)
  currentDensityOk: boolean;
  
  // Conductor sizing (adiabatic)
  minConductorArea: number; // mm² (térmico)
  minConductorAreaMechanical: number; // mm² (mínimo mecânico NBR 5410)
  minConductorAreaFinal: number; // mm² (maior entre térmico e mecânico)
  minConductorAreaFormula: string;
  
  // Results summary
  status: "ok" | "warning" | "error";
  messages: string[];
  criteria: string[];
  
  // Electrode details
  electrodeDetails: {
    type: string;
    configuration: string;
    dimensions: string;
  };
}

export const ELECTRODE_TYPES = [
  { value: "rod", label: "Haste(s) de Aterramento", description: "Haste(s) vertical(is) cravada(s) no solo" },
  { value: "grid", label: "Malha de Aterramento", description: "Rede de condutores enterrados em malha" },
  { value: "ring", label: "Anel de Aterramento", description: "Condutor em forma de anel ao redor da estrutura" },
  { value: "bare_conductor", label: "Condutor Nu Enterrado", description: "Condutor único enterrado horizontalmente" },
  { value: "plate", label: "Placa de Aterramento", description: "Placa metálica enterrada" },
];

export const ELECTRODE_MATERIALS = [
  { value: "copper", label: "Cobre", resistivity: 1.72e-8, tempCoeff: 0.00393 },
  { value: "steel", label: "Aço", resistivity: 1.38e-7, tempCoeff: 0.0065 },
  { value: "copper_steel", label: "Cobre-Aço (Copperweld)", resistivity: 5.0e-8, tempCoeff: 0.004 },
];

// IEEE 80 / NBR 5410 Official K Constants (A·s¹/²/mm²) - Table 1 IEEE 80 / Table 59 NBR 5410
// For bolted connections (250°C for copper, 350°C for steel, 300°C for copper-steel 40%)
export const ADIABATIC_K_CONSTANTS = {
  copper: 197.4,        // Cobre, conexão aparafusada (250°C)
  copper_exothermic: 226.5, // Cobre, solda exotérmica (450°C)
  steel: 78.0,          // Aço galvanizado, conexão aparafusada (350°C)
  copper_steel: 121.0,  // Cobre-Aço 40% (Copperweld), aparafusado (300°C)
  copper_steel_exothermic: 158.0, // Cobre-Aço 40%, solda exotérmica
};

// Mechanical minimum cross-sections per NBR 5410 Table 52
export const MECHANICAL_MIN_AREA = {
  copper: 25,           // Cobre nu enterrado: mín. 25 mm² (protegido contra corrosão) ou 50 mm²
  steel: 50,            // Aço galvanizado: mín. 50 mm² (fita/cabo) ou Ø16mm haste
  copper_steel: 25,     // Copperweld: similar ao cobre
};

// IEEE 80 / NBR 5410 Constants
export const GROUNDING_CONSTANTS = {
  // Body resistance (IEEE 80)
  BODY_RESISTANCE: 1000, // Ω
  
  // Time constants for shock duration
  TIME_CONSTANT_50KG: 0.116, // s
  TIME_CONSTANT_70KG: 0.157, // s
  
  // Initial and final temperatures for reference
  T_INITIAL: 40, // °C
  T_MAX_COPPER: 250, // °C (aparafusado)
  T_MAX_STEEL: 350, // °C
  T_MAX_COPPER_STEEL: 300, // °C
};

function calculateRodResistance(input: GroundingInput): { resistance: number; formula: string } {
  const { soilResistivity, rodLength = 3, rodDiameter = 16, rodCount = 1, rodSpacing = 3 } = input;
  const L = rodLength;
  const d = rodDiameter / 1000; // mm to m
  const n = rodCount;
  const s = rodSpacing;
  
  // Single rod resistance (Dwight formula)
  // R = (ρ / (2πL)) * ln(4L/d)
  const singleRodR = (soilResistivity / (2 * Math.PI * L)) * Math.log(4 * L / d);
  
  // Mutual resistance factor for multiple rods
  let totalR: number;
  let formula: string;
  
  if (n === 1) {
    totalR = singleRodR;
    formula = `R = (ρ / 2πL) × ln(4L/d) = (${soilResistivity} / (2π × ${L})) × ln(4 × ${L} / ${d.toFixed(3)}) = ${totalR.toFixed(3)} Ω`;
  } else {
    // Parallel rods with spacing factor
    // Approximate: R_total = R_single * (1 + (n-1)*α) / n
    // where α is mutual coupling factor
    // For spacing s > 2L, α ≈ 0; for s = L, α ≈ 0.5
    const alpha = Math.min(0.5, L / s);
    totalR = singleRodR * (1 + (n - 1) * alpha) / n;
    formula = `${n} hastes em paralelo:\nR_single = ${singleRodR.toFixed(3)} Ω\nFator mútuo α = ${alpha.toFixed(3)}\nR_total = R_single × (1 + (n-1)×α) / n = ${totalR.toFixed(3)} Ω`;
  }
  
  return { resistance: totalR, formula };
}

function calculateGridResistance(input: GroundingInput): { resistance: number; formula: string } {
  const { soilResistivity, gridLength = 20, gridWidth = 15, conductorDiameter = 16, gridDepth = 0.5, meshSize = 5 } = input;
  const L = gridLength;
  const W = gridWidth;
  const d = conductorDiameter / 1000;
  const h = gridDepth;
  const D = meshSize;
  
  // Schwarz formula for grid resistance (IEEE 80 Eq. 52)
  // R = ρ * (1/L_T + 1/√(20*A) * (1 + h/√(A)))
  const A = L * W;
  const L_T = 2 * (L + W) + (L * W) / D; // Total conductor length
  
  const term1 = 1 / L_T;
  const term2 = 1 / Math.sqrt(20 * A);
  const term3 = 1 + h / Math.sqrt(A);
  
  const resistance = soilResistivity * (term1 + term2 * term3);
  
  const formula = `Malha ${L}m × ${W}m, malha ${D}m, profundidade ${h}m:\nA = ${A} m²\nL_T = ${L_T.toFixed(1)} m (condutor total)\nR = ρ × (1/L_T + 1/√(20A) × (1 + h/√A)) [IEEE 80 Eq. 52]\nR = ${soilResistivity} × (${term1.toFixed(6)} + ${term2.toFixed(6)} × ${term3.toFixed(3)}) = ${resistance.toFixed(3)} Ω`;
  
  return { resistance, formula };
}

function calculateRingResistance(input: GroundingInput): { resistance: number; formula: string } {
  const { soilResistivity, ringRadius = 10, ringConductorDiameter = 16, ringDepth = 0.5 } = input;
  const R = ringRadius;
  const d = ringConductorDiameter / 1000;
  const h = ringDepth;
  
  // Ring electrode resistance (Sunde/Dwight formula)
  // R = (ρ / (2π²R)) * (ln(8R/d) + ln(4R/h) - 2)
  const resistance = (soilResistivity / (2 * Math.PI * Math.PI * R)) * (Math.log(8 * R / d) + Math.log(4 * R / h) - 2);
  
  const formula = `Anel R=${R}m, condutor Ø${d*1000}mm, profundidade ${h}m:\nR = (ρ / 2π²R) × (ln(8R/d) + ln(4R/h) - 2) [Sunde/Dwight]\nR = (${soilResistivity} / (2π² × ${R})) × (ln(8×${R}/${d.toFixed(3)}) + ln(4×${R}/${h.toFixed(3)}) - 2) = ${resistance.toFixed(3)} Ω`;
  
  return { resistance, formula };
}

function calculateBareConductorResistance(input: GroundingInput): { resistance: number; formula: string } {
  const { soilResistivity, conductorLength = 50, bareConductorDiameter = 16, conductorDepth = 0.5 } = input;
  const L = conductorLength;
  const d = bareConductorDiameter / 1000;
  const h = conductorDepth;
  
  // Horizontal conductor resistance (Dwight formula for horizontal wire)
  // R = (ρ / (πL)) * (ln(2L/√(d·h)) - 1)
  const resistance = (soilResistivity / (Math.PI * L)) * (Math.log((2 * L) / Math.sqrt(d * h)) - 1);
  
  const formula = `Condutor nu horizontal L=${L}m, Ø${d*1000}mm, profundidade ${h}m:\nR = (ρ / πL) × (ln(2L/√(d·h)) - 1) [Dwight horizontal]\nR = (${soilResistivity} / (π × ${L})) × (ln(2×${L}/√(${d.toFixed(3)}×${h.toFixed(3)})) - 1) = ${resistance.toFixed(3)} Ω`;
  
  return { resistance, formula };
}

function calculatePlateResistance(input: GroundingInput): { resistance: number; formula: string } {
  const { soilResistivity, plateArea = 1, plateThickness = 3, plateDepth = 0.5 } = input;
  const A = plateArea;
  const t = plateThickness / 1000;
  const h = plateDepth;
  
  // Plate electrode resistance (approximate)
  // R = (ρ / (4√(A/π))) * (1 + h/√(A/π))
  const r_eq = Math.sqrt(A / Math.PI);
  const resistance = (soilResistivity / (4 * r_eq)) * (1 + h / r_eq);
  
  const formula = `Placa A=${A}m², espessura ${t*1000}mm, profundidade ${h}m:\nR_eq = √(A/π) = ${r_eq.toFixed(3)} m\nR = (ρ / 4R_eq) × (1 + h/R_eq)\nR = (${soilResistivity} / (4 × ${r_eq.toFixed(3)})) × (1 + ${h}/${r_eq.toFixed(3)}) = ${resistance.toFixed(3)} Ω`;
  
  return { resistance, formula };
}

function calculateTouchStepVoltage(
  input: GroundingInput, 
  groundResistance: number
): { touchVoltage: number; stepVoltage: number; maxTouch: number; maxStep: number; touchOk: boolean; stepOk: boolean; gpr: number } {
  const { 
    faultCurrent, 
    faultDuration, 
    bodyWeight = 70, 
    surfaceLayerResistivity = 3000, 
    surfaceLayerThickness = 0.1,
    electrodeType,
    gridLength = 20,
    gridWidth = 15,
    gridDepth = 0.5,
    meshSize = 5
  } = input;
  
  // GPR = If × Rg
  const gpr = faultCurrent * groundResistance;
  
  // Surface layer derating factor Cs (IEEE 80 Eq. 25)
  const rho = input.soilResistivity;
  const rho_s = surfaceLayerResistivity;
  const h_s = surfaceLayerThickness;
  const Cs = 1 - (0.09 * (1 - rho / rho_s) / (2 * h_s + 0.09));
  
  // Body current limit (IEEE 80 Eq. 16/17)
  // Ib = 0.116 / √tf for 50kg, 0.157 / √tf for 70kg
  const k_body = bodyWeight <= 50 ? 0.116 : 0.157;
  const Ib = k_body / Math.sqrt(faultDuration);
  
  // Maximum touch voltage: Et_max = Ib × (R_body + 1.5 × Cs × ρs)
  // Simplified: Et_max = Ib × (1000 + 1.5 × Cs × ρs)
  const maxTouchVoltage = Ib * (1000 + 1.5 * Cs * rho_s);
  
  // Maximum step voltage: Es_max = Ib × (1000 + 6 × Cs × ρs)
  const maxStepVoltage = Ib * (1000 + 6 * Cs * rho_s);
  
  // Actual touch voltage (IEEE 80)
  let touchVoltage: number;
  let stepVoltage: number;
  
  if (electrodeType === "grid") {
    // Mesh voltage calculation (IEEE 80 simplified)
    const Ki = 0.644 + 0.148 * Math.log(gridLength / gridWidth); // Corrective factor
    const Km = 1 / (1 + Math.sqrt(1 + (meshSize / gridDepth) ** 2)); // Mesh factor
    const Em = Ki * Km * (faultCurrent / (gridLength + gridWidth)) * input.soilResistivity;
    touchVoltage = Cs * Em;
    stepVoltage = Cs * Em * 1.2; // Approximate
  } else {
    // For rods/rings/conductors - simplified approach
    touchVoltage = 0.65 * gpr;
    stepVoltage = 0.5 * gpr;
  }
  
  return {
    touchVoltage,
    stepVoltage,
    maxTouch: maxTouchVoltage,
    maxStep: maxStepVoltage,
    touchOk: touchVoltage <= maxTouchVoltage,
    stepOk: stepVoltage <= maxStepVoltage,
    gpr,
  };
}

function calculateConductorSizing(input: GroundingInput): { minArea: number; minAreaMechanical: number; minAreaFinal: number; formula: string } {
  const { faultCurrent, faultDuration, electrodeMaterial = "copper" } = input;
  
  const material = ELECTRODE_MATERIALS.find(m => m.value === electrodeMaterial)!;
  
  // Use official IEEE 80 / NBR 5410 K constants (A·s¹/²/mm²)
  // For bolted connections (standard)
  const K = ADIABATIC_K_CONSTANTS[electrodeMaterial as keyof typeof ADIABATIC_K_CONSTANTS] || 197.4;
  
  // Adiabatic formula: A = If × √tf / K
  const minAreaThermal = (faultCurrent * Math.sqrt(faultDuration)) / K;
  
  // Mechanical minimum per NBR 5410 Table 52
  const minAreaMechanical = MECHANICAL_MIN_AREA[electrodeMaterial as keyof typeof MECHANICAL_MIN_AREA] || 25;
  
  // Final area is the maximum of thermal and mechanical
  const minAreaFinal = Math.max(minAreaThermal, minAreaMechanical);
  
  const K_exothermic = ADIABATIC_K_CONSTANTS[`${electrodeMaterial}_exothermic` as keyof typeof ADIABATIC_K_CONSTANTS] || K;
  
  const formula = `Dimensionamento adiabático (IEEE 80 Tab. 1 / NBR 5410 Tab. 59):\nMaterial: ${material.label}\nIf = ${faultCurrent} A, tf = ${faultDuration} s\nConexão aparafusada: K = ${K} A·s¹/²/mm²\nA_térmica = If × √tf / K = ${faultCurrent} × √${faultDuration} / ${K} = ${minAreaThermal.toFixed(1)} mm²\n\nMínimo mecânico (NBR 5410 Tab. 52): ${minAreaMechanical} mm²\n\nSeção final adotada = max(A_térmica, A_mecânica) = ${minAreaFinal.toFixed(1)} mm²\n\nNota: Para solda exotérmica, K = ${K_exothermic} → A_térmica = ${(faultCurrent * Math.sqrt(faultDuration) / K_exothermic).toFixed(1)} mm²`;
  
  return { minArea: minAreaThermal, minAreaMechanical, minAreaFinal, formula };
}

function calculateCurrentDensity(input: GroundingInput): { currentDensity: number; maxDensity: number; ok: boolean; totalLength: number } {
  const { faultCurrent, electrodeType, gridLength = 20, gridWidth = 15, meshSize = 5, rodCount = 1, rodLength = 3, ringRadius = 10, conductorLength = 50 } = input;
  
  // Linear current density J = If / L_total (A/m)
  // Per IEEE 80: max ~200 A/m for grid, ~150 A/m for rods
  let totalLength: number;
  
  switch (electrodeType) {
    case "grid":
      // Total conductor length in grid
      totalLength = 2 * (gridLength + gridWidth) + (gridLength * gridWidth) / meshSize;
      break;
    case "rod":
      totalLength = rodCount * rodLength;
      break;
    case "ring":
      totalLength = 2 * Math.PI * ringRadius;
      break;
    case "bare_conductor":
      totalLength = conductorLength;
      break;
    case "plate":
      totalLength = 1; // Not applicable for plates
      break;
    default:
      totalLength = 1;
  }
  
  const currentDensity = totalLength > 0 ? faultCurrent / totalLength : 0;
  
  // Max linear current density per IEEE 80
  const maxDensity = electrodeType === "grid" ? 200 : 150;
  
  return {
    currentDensity,
    maxDensity,
    ok: currentDensity <= maxDensity,
    totalLength,
  };
}

export function calculateGrounding(input: GroundingInput): GroundingResult {
  const messages: string[] = [];
  const criteria: string[] = [];
  
  // Calculate ground resistance based on electrode type
  let resistanceResult: { resistance: number; formula: string };
  
  switch (input.electrodeType) {
    case "rod":
      resistanceResult = calculateRodResistance(input);
      break;
    case "grid":
      resistanceResult = calculateGridResistance(input);
      break;
    case "ring":
      resistanceResult = calculateRingResistance(input);
      break;
    case "bare_conductor":
      resistanceResult = calculateBareConductorResistance(input);
      break;
    case "plate":
      resistanceResult = calculatePlateResistance(input);
      break;
    default:
      resistanceResult = { resistance: 0, formula: "Tipo não reconhecido" };
  }
  
  const groundResistance = resistanceResult.resistance;
  
  // Calculate touch and step voltages
  const voltageResult = calculateTouchStepVoltage(input, groundResistance);
  
  // Calculate conductor sizing
  const conductorResult = calculateConductorSizing(input);
  
  // Calculate current density
  const densityResult = calculateCurrentDensity(input);
  
  // Build messages
  messages.push(`Resistência de aterramento: ${groundResistance.toFixed(3)} Ω`);
  messages.push(`Elevação de Potencial de Terra (GPR): ${voltageResult.gpr.toFixed(1)} V`);
  messages.push(`Tensão de toque: ${voltageResult.touchVoltage.toFixed(1)} V (máx: ${voltageResult.maxTouch.toFixed(1)} V) ${voltageResult.touchOk ? "✓" : "✗"}`);
  messages.push(`Tensão de passo: ${voltageResult.stepVoltage.toFixed(1)} V (máx: ${voltageResult.maxStep.toFixed(1)} V) ${voltageResult.stepOk ? "✓" : "✗"}`);
  messages.push(`Área mínima do condutor (térmica): ${conductorResult.minArea.toFixed(1)} mm²`);
  messages.push(`Mínimo mecânico (NBR 5410 Tab. 52): ${conductorResult.minAreaMechanical} mm²`);
  messages.push(`Seção final adotada: ${conductorResult.minAreaFinal.toFixed(1)} mm²`);
  messages.push(`Densidade de corrente linear: ${densityResult.currentDensity.toFixed(1)} A/m (L_total = ${densityResult.totalLength.toFixed(1)} m, máx: ${densityResult.maxDensity} A/m) ${densityResult.ok ? "✓" : "✗"}`);
  
  // Build criteria
  criteria.push(`1. Resistividade do solo: ${input.soilResistivity} Ω·m`);
  criteria.push(`2. Tipo de eletrodo: ${ELECTRODE_TYPES.find(e => e.value === input.electrodeType)?.label}`);
  criteria.push(`3. Material: ${ELECTRODE_MATERIALS.find(m => m.value === input.electrodeMaterial)?.label}`);
  criteria.push(`4. Corrente de falta: ${input.faultCurrent} A por ${input.faultDuration} s`);
  criteria.push(`5. Cálculo da resistência: ${resistanceResult.formula}`);
  criteria.push(`6. GPR = If × Rg = ${input.faultCurrent} × ${groundResistance.toFixed(3)} = ${voltageResult.gpr.toFixed(1)} V`);
  criteria.push(`7. Tensões de toque/passo calculadas conforme IEEE 80 / NBR 5410`);
  criteria.push(`8. Dimensionamento condutor: ${conductorResult.formula}`);
  criteria.push(`9. Densidade linear: J = If / L_total = ${input.faultCurrent} / ${densityResult.totalLength.toFixed(1)} = ${densityResult.currentDensity.toFixed(1)} A/m (máx ${densityResult.maxDensity} A/m)`);
  
  // Determine status
  let status: "ok" | "warning" | "error" = "ok";
  if (!voltageResult.touchOk || !voltageResult.stepOk) {
    status = "error";
  } else if (!densityResult.ok || groundResistance > 10) {
    status = "warning";
  }
  
  return {
    groundResistance,
    groundResistanceFormula: resistanceResult.formula,
    touchVoltage: voltageResult.touchVoltage,
    stepVoltage: voltageResult.stepVoltage,
    maxAllowedTouchVoltage: voltageResult.maxTouch,
    maxAllowedStepVoltage: voltageResult.maxStep,
    touchVoltageOk: voltageResult.touchOk,
    stepVoltageOk: voltageResult.stepOk,
    gpr: voltageResult.gpr,
    currentDensity: densityResult.currentDensity,
    maxCurrentDensity: densityResult.maxDensity,
    currentDensityOk: densityResult.ok,
    minConductorArea: conductorResult.minArea,
    minConductorAreaMechanical: conductorResult.minAreaMechanical,
    minConductorAreaFinal: conductorResult.minAreaFinal,
    minConductorAreaFormula: conductorResult.formula,
    status,
    messages,
    criteria,
    electrodeDetails: {
      type: ELECTRODE_TYPES.find(e => e.value === input.electrodeType)?.label || input.electrodeType,
      configuration: resistanceResult.formula.split('\n')[0],
      dimensions: "",
    },
  };
}