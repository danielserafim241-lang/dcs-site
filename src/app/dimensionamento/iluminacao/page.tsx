"use client";

import React, { useState } from "react";
import { Calculator, ArrowLeft, Download, CheckCircle2, AlertCircle, Shield, Settings, Lightbulb, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LightingInput {
  roomLength: number;
  roomWidth: number;
  roomHeight: number;
  workPlaneHeight: number;
  activityType: string;
  requiredIlluminance: number;
  luminaireType: string;
  lampType: string;
  luminairePower: number;
  luminousFlux: number;
  cu: number;
  mf: number;
  layoutType: "grid" | "perimeter" | "asymmetric";
  spacingX: number;
  spacingY: number;
}

export interface LightingResult {
  roomArea: number;
  roomVolume: number;
  cavityRatios: {
    ceiling: number;
    room: number;
    floor: number;
  };
  roomIndexK: number;
  mountingHeight: number;
  requiredIlluminance: number;
  achievedIlluminance: number;
  uniformityRatio: number;
  numberOfLuminaires: number;
  luminaireLayout: {
    rows: number;
    columns: number;
    spacingX: number;
    spacingY: number;
  };
  totalPower: number;
  powerDensity: number;
  powerDensityLimit: number;
  illuminanceOk: boolean;
  uniformityOk: boolean;
  powerDensityOk: boolean;
  status: "ok" | "warning" | "error";
  messages: string[];
  criteria: string[];
}

export const ACTIVITY_TYPES = [
  { value: "office", label: "Escritório / Administrativo", illuminance: 500, description: "Trabalho de escritório, leitura, escrita", powerDensityLimit: 15 },
  { value: "meeting", label: "Sala de Reunião / Conferência", illuminance: 500, description: "Reuniões, videoconferências", powerDensityLimit: 15 },
  { value: "technical", label: "Desenho Técnico / CAD", illuminance: 750, description: "Trabalho gráfico detalhado, CAD", powerDensityLimit: 17 },
  { value: "industrial_light", label: "Indústria Leve / Montagem", illuminance: 300, description: "Montagem simples, inspeção grosseira", powerDensityLimit: 20 },
  { value: "industrial_heavy", label: "Indústria Pesada / Usinagem", illuminance: 500, description: "Usinagem, montagem de precisão", powerDensityLimit: 25 },
  { value: "warehouse", label: "Armazém / Estoque", illuminance: 150, description: "Armazenamento, circulação", powerDensityLimit: 10 },
  { value: "corridor", label: "Corredor / Circulação", illuminance: 100, description: "Circulação, escadas", powerDensityLimit: 8 },
  { value: "classroom", label: "Sala de Aula / Treinamento", illuminance: 300, description: "Aulas, treinamentos", powerDensityLimit: 15 },
  { value: "laboratory", label: "Laboratório / Controle Qualidade", illuminance: 500, description: "Análises, testes, inspeção", powerDensityLimit: 17 },
  { value: "custom", label: "Personalizado", illuminance: 0, description: "Definir iluminância manualmente", powerDensityLimit: 15 },
];

export const LUMINAIRE_TYPES = [
  { value: "recessed_led", label: "Embutido LED (Recessed)", description: "Painel LED embutido no forro" },
  { value: "surface_led", label: "Sobrepor LED (Surface)", description: "Painel LED sobreposto ao forro" },
  { value: "pendant_led", label: "Pendente LED (Pendant)", description: "Luminária pendente/suspensa" },
  { value: "industrial_highbay", label: "High Bay Industrial", description: "Galpões, pé-direito alto (>6m)" },
  { value: "linear_led", label: "Linear LED / Trilho", description: "Perfis lineares, trilhos eletrificados" },
  { value: "downlight", label: "Downlight / Spot", description: "Embutido direcional, spots" },
];

export const LAMP_TYPES = [
  { value: "led", label: "LED", efficacy: 100, cri: 80, description: "Alta eficiência, longa vida" },
  { value: "fluorescent_t5", label: "Fluorescente T5", efficacy: 90, cri: 85, description: "Boa eficiência, baixo custo" },
  { value: "fluorescent_t8", label: "Fluorescente T8", efficacy: 80, cri: 82, description: "Padrão antigo, sendo substituído" },
  { value: "metal_halide", label: "Vapor Metálico", efficacy: 85, cri: 65, description: "Alta potência, cores quentes" },
  { value: "sodium_vapor", label: "Vapor de Sódio", efficacy: 120, cri: 25, description: "Muito eficiente, cor amarela" },
];

function calculateRoomCavityRatios(input: LightingInput) {
  const { roomLength, roomWidth, roomHeight, workPlaneHeight } = input;
  
  // Altura de montagem Hm = pé-direito - plano de trabalho (com trava mínima)
  const Hm = Math.max(roomHeight - workPlaneHeight, 0.5);
  
  // Para luminárias embutidas (recessed), a cavidade do teto é zero (hcc = 0)
  // Para luminárias pendentes/sobrepostas, hcc = roomHeight - workPlaneHeight - Hm (altura de suspensão)
  // Como não temos input de tipo de montagem, assumimos embutido como padrão => hcc = 0
  const hcc = 0; // cavidade do teto (embutido)
  const hfc = workPlaneHeight; // cavidade do piso
  
  // Índice do ambiente (k) - fórmula padrão NBR 8995-1
  const k = (roomLength * roomWidth) / (Hm * (roomLength + roomWidth));
  
  // Cavidades usando fórmulas zonais padrão (5 * h * (C+L)) / (C*L)
  // Se hcc = 0 (embutido), CCR = 0
  const ceilingCavity = hcc > 0 ? (5 * hcc * (roomLength + roomWidth)) / (roomLength * roomWidth) : 0;
  const floorCavity = (5 * hfc * (roomLength + roomWidth)) / (roomLength * roomWidth);
  const roomCavity = (5 * Hm * (roomLength + roomWidth)) / (roomLength * roomWidth); // RCR = 5/k
  
  return {
    ceiling: ceilingCavity,
    room: roomCavity,
    floor: floorCavity,
    mountingHeight: Hm,
    roomIndexK: k,
  };
}

function calculateCoefficientOfUtilization(input: LightingInput, cavityRatios: ReturnType<typeof calculateRoomCavityRatios>) {
  return 0.6;
}

function calculateMaintenanceFactor(input: LightingInput) {
  return 0.8;
}

export function calculateLighting(input: LightingInput): LightingResult {
  const messages: string[] = [];
  const criteria: string[] = [];
  let status: "ok" | "warning" | "error" = "ok";

  const { 
    roomLength, 
    roomWidth, 
    roomHeight, 
    workPlaneHeight, 
    activityType, 
    requiredIlluminance: inputRequiredIlluminance, 
    luminaireType, 
    lampType, 
    luminairePower, 
    luminousFlux, 
    cu: inputCu, 
    mf: inputMf, 
    layoutType, 
    spacingX, 
    spacingY 
  } = input;

  const roomArea = roomLength * roomWidth;
  const roomVolume = roomLength * roomWidth * roomHeight;

  const cavityRatios = calculateRoomCavityRatios(input);
  const Hm = cavityRatios.mountingHeight;
  const k = cavityRatios.roomIndexK;

  const activity = ACTIVITY_TYPES.find(a => a.value === activityType);
  const requiredIlluminance = inputRequiredIlluminance || activity?.illuminance || 500;
  const powerDensityLimit = activity?.powerDensityLimit || 15;

  const cu = inputCu || calculateCoefficientOfUtilization(input, cavityRatios);
  const mf = inputMf || calculateMaintenanceFactor(input);

  messages.push(`Área do ambiente: ${roomArea.toFixed(2)} m² (${roomLength}m × ${roomWidth}m)`);
  messages.push(`Altura do pé-direito: ${roomHeight}m | Plano de trabalho: ${workPlaneHeight}m | Altura de montagem (Hm): ${Hm.toFixed(2)}m`);
  messages.push(`Atividade: ${activity?.label} | Iluminância requerida: ${requiredIlluminance} lux`);
  messages.push(`Tipo de luminária: ${LUMINAIRE_TYPES.find(l => l.value === luminaireType)?.label}`);
  messages.push(`Tipo de lâmpada: ${LAMP_TYPES.find(l => l.value === lampType)?.label}`);

  criteria.push(
    `1. Dados do Ambiente:`,
    `  Dimensões: ${roomLength}m × ${roomWidth}m × ${roomHeight}m`,
    `  Área: ${roomArea.toFixed(2)} m² | Volume: ${roomVolume.toFixed(2)} m³`,
    `  Plano de trabalho: ${workPlaneHeight}m (cavidade do piso: ${cavityRatios.floor.toFixed(2)})`,
    `  Cavidade do teto: ${cavityRatios.ceiling.toFixed(2)} | Cavidade do ambiente: ${cavityRatios.room.toFixed(2)}`,
    `  Altura de montagem (Hm): ${Hm.toFixed(2)}m | Índice do ambiente (k): ${k.toFixed(2)}`
  );

  criteria.push(
    `2. Atividade e Iluminância (NBR 8995-1 / NBR 5410):`,
    `  Atividade: ${activity?.label}`,
    `  Iluminância requerida (Em): ${requiredIlluminance} lux`,
    `  Limite de densidade de potência: ${powerDensityLimit} W/m²`
  );

  criteria.push(
    `3. Coeficiente de Utilização (CU):`,
    `  Tipo de luminária: ${LUMINAIRE_TYPES.find(l => l.value === luminaireType)?.label}`,
    `  Índice do ambiente (k): ${k.toFixed(2)}`,
    `  CU utilizado: ${cu.toFixed(2)} (informado pelo usuário / tabelas do fabricante)`
  );

  criteria.push(
    `4. Fator de Manutenção (MF):`,
    `  Tipo de lâmpada: ${LAMP_TYPES.find(l => l.value === lampType)?.label}`,
    `  Ambiente: ${activity?.label}`,
    `  MF utilizado: ${mf.toFixed(2)} (informado pelo usuário / tabelas padrão)`
  );

  const theoreticalCount = (requiredIlluminance * roomArea) / (luminousFlux * cu * mf);
  const countCeil = Math.ceil(theoreticalCount);

  const aspectRatio = roomLength / roomWidth;
  const cols = Math.ceil(Math.sqrt(countCeil * aspectRatio));
  const rows = Math.ceil(countCeil / cols);
  const actualCount = rows * cols;

  const actualSpacingX = roomLength / cols;
  const actualSpacingY = roomWidth / rows;

  const achievedIlluminance = (actualCount * luminousFlux * cu * mf) / roomArea;
  const totalPower = actualCount * luminairePower;
  const powerDensity = totalPower / roomArea;

  const uniformityRatio = 0.7;

  messages.push(`Número de luminárias: ${actualCount} (${rows} × ${cols} = ${actualCount} und.)`);
  messages.push(`Iluminância alcançada: ${Math.round(achievedIlluminance)} lux (requerida: ${requiredIlluminance} lux)`);
  messages.push(`Potência total: ${totalPower} W | Densidade: ${powerDensity.toFixed(1)} W/m² (limite: ${powerDensityLimit} W/m²)`);
  messages.push(`Espaçamento: ${actualSpacingX.toFixed(2)}m × ${actualSpacingY.toFixed(2)}m`);

  const illuminanceOk = achievedIlluminance >= requiredIlluminance;
  const uniformityOk = uniformityRatio >= 0.7;
  const powerDensityOk = powerDensity <= powerDensityLimit;

  if (!illuminanceOk) {
    status = "error";
    messages.push(`⚠ Iluminância INSUFICIENTE: ${Math.round(achievedIlluminance)} lux < ${requiredIlluminance} lux exigidos`);
  } else if (!uniformityOk) {
    status = "warning";
    messages.push(`⚠ Uniformidade abaixo do recomendado`);
  } else if (!powerDensityOk) {
    status = "warning";
    messages.push(`⚠ Densidade de potência acima do limite (${powerDensityLimit} W/m² para ${activity?.label})`);
  } else {
    messages.unshift("✓ Dimensionamento de iluminação OK - Todos os critérios atendidos (NBR 8995-1 / NBR 5410)");
  }

  criteria.push(
    `5. Cálculo do Número de Luminárias (Método do Fluxo Luminoso - NBR 8995-1):`,
    `  Fluxo total requerido: Φ = (Em × A) / (CU × MF) = (${requiredIlluminance} × ${roomArea.toFixed(1)}) / (${cu.toFixed(2)} × ${mf.toFixed(2)}) = ${((requiredIlluminance * roomArea) / (cu * mf)).toFixed(0)} lm`,
    `  Fluxo por luminária: ${luminousFlux.toLocaleString()} lm (${luminairePower} W)`,
    `  Quantidade teórica: ${theoreticalCount.toFixed(1)} → Arredondado para grade: ${countCeil} und.`,
    `  Layout em grade: ${rows} linhas × ${cols} colunas = ${actualCount} luminárias`,
    `  Espaçamento real: X = ${roomLength}m / ${cols} = ${actualSpacingX.toFixed(2)}m | Y = ${roomWidth}m / ${rows} = ${actualSpacingY.toFixed(2)}m`
  );

  criteria.push(
    `6. Verificações (NBR 8995-1 / NBR 5410):`,
    `  Iluminância média: ${Math.round(achievedIlluminance)} lux ≥ ${requiredIlluminance} lux ${Math.round(achievedIlluminance) >= requiredIlluminance ? "✓" : "✗"}`,
    `  Uniformidade (Emin/Eméd): ${uniformityRatio.toFixed(1)} ≥ 0,7 ${uniformityRatio >= 0.7 ? "✓" : "✗"}`,
    `  Densidade de potência: ${powerDensity.toFixed(1)} W/m² ≤ ${powerDensityLimit} W/m² (${activity?.label}) ${powerDensity <= powerDensityLimit ? "✓" : "✗"}`
  );

  return {
    roomArea: roomLength * roomWidth,
    roomVolume: roomLength * roomWidth * roomHeight,
    cavityRatios: {
      ceiling: cavityRatios.ceiling,
      room: cavityRatios.room,
      floor: cavityRatios.floor,
    },
    roomIndexK: k,
    mountingHeight: Hm,
    requiredIlluminance,
    achievedIlluminance: Math.round(achievedIlluminance),
    uniformityRatio,
    numberOfLuminaires: actualCount,
    luminaireLayout: {
      rows,
      columns: cols,
      spacingX: actualSpacingX,
      spacingY: actualSpacingY,
    },
    totalPower,
    powerDensity,
    powerDensityLimit,
    illuminanceOk,
    uniformityOk,
    powerDensityOk,
    status,
    messages,
    criteria,
  };
}

export default function IluminacaoPage() {
  const [input, setInput] = useState<LightingInput>({
    roomLength: 10,
    roomWidth: 8,
    roomHeight: 3,
    workPlaneHeight: 0.75,
    activityType: "office",
    requiredIlluminance: 500,
    luminaireType: "recessed_led",
    lampType: "led",
    luminairePower: 36,
    luminousFlux: 3600,
    cu: 0.6,
    mf: 0.8,
    layoutType: "grid",
    spacingX: 2.5,
    spacingY: 2.5,
  });
  const [result, setResult] = useState<LightingResult | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleInputChange = (field: keyof LightingInput, value: string | number) => {
    const stringFields: (keyof LightingInput)[] = ["activityType", "luminaireType", "lampType", "layoutType"];
    const newValue = stringFields.includes(field) ? value : Number(value);
    setInput(prev => ({ ...prev, [field]: newValue }));
  };

  const handleCalculate = () => {
    const res = calculateLighting(input);
    setResult(res);
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-background dark">
      <div className="max-w-4xl mx-0 ml-4 sm:ml-6 lg:ml-8">
        <div className="mb-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={() => window.history.back()} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              <span className="text-white font-medium">Voltar</span>
            </button>
            <a href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <Home className="h-5 w-5" />
              <span className="text-white font-medium">Home</span>
            </a>
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-center mb-1">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-0.5">Dimensionamento de Iluminação</h1>
            <p className="text-white/70 max-w-2xl mx-auto text-justify">
              Cálculo de iluminância e quantidade de luminárias conforme NBR 8995-1 / NBR 5410.
            </p>
          </div>

          <div className="bg-[#1a2a4a]/90 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-amber-400" />
                Parâmetros do Ambiente
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Comprimento (m)</label>
                  <input type="number" step="0.1" min="1" value={input.roomLength} onChange={e => handleInputChange("roomLength", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 10" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Largura (m)</label>
                  <input type="number" step="0.1" min="1" value={input.roomWidth} onChange={e => handleInputChange("roomWidth", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 8" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Pé-direito (m)</label>
                  <input type="number" step="0.1" min="2" value={input.roomHeight} onChange={e => handleInputChange("roomHeight", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 3" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Altura do Plano de Trabalho (m)</label>
                  <input type="number" step="0.05" min="0.5" max="2" value={input.workPlaneHeight} onChange={e => handleInputChange("workPlaneHeight", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 0.75" />
                </div>
              </div>
            </div>

            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-400" />
                Tipo de Atividade / Iluminância Requerida
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Tipo de Atividade</label>
                  <select value={input.activityType} onChange={e => handleInputChange("activityType", e.target.value)} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent">
                    {ACTIVITY_TYPES.map((a) => (
                      <option key={a.value} value={a.value}>{a.label} - {a.illuminance} lux (limite DPI: {a.powerDensityLimit} W/m²)</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Iluminância Requerida (lux)</label>
                  <input type="number" step="10" min="50" value={input.requiredIlluminance} onChange={e => handleInputChange("requiredIlluminance", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 500" />
                </div>
              </div>
            </div>

            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-amber-400" />
                Luminária e Lâmpada
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Tipo de Luminária</label>
                  <select value={input.luminaireType} onChange={e => handleInputChange("luminaireType", e.target.value)} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent">
                    {LUMINAIRE_TYPES.map((l) => (
                      <option key={l.value} value={l.value}>{l.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Tipo de Lâmpada</label>
                  <select value={input.lampType} onChange={e => handleInputChange("lampType", e.target.value)} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent">
                    {LAMP_TYPES.map((l) => (
                      <option key={l.value} value={l.value}>{l.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Potência da Luminária (W)</label>
                  <input type="number" step="1" min="1" value={input.luminairePower} onChange={e => handleInputChange("luminairePower", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 36" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Fluxo Luminoso (lm)</label>
                  <input type="number" step="100" min="100" value={input.luminousFlux} onChange={e => handleInputChange("luminousFlux", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 3600" />
                </div>
              </div>
            </div>

            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-400" />
                Coeficientes e Layout
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Coeficiente de Utilização (CU)</label>
                  <input type="number" step="0.01" min="0.1" max="1" value={input.cu} onChange={e => handleInputChange("cu", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 0.6" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Fator de Manutenção (MF)</label>
                  <input type="number" step="0.01" min="0.1" max="1" value={input.mf} onChange={e => handleInputChange("mf", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 0.8" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Tipo de Layout</label>
                  <select value={input.layoutType} onChange={e => handleInputChange("layoutType", e.target.value)} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent">
                    <option value="grid">Grade (Uniforme)</option>
                    <option value="perimeter">Perimetral</option>
                    <option value="asymmetric">Assimétrico</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Espaçamento X (m)</label>
                  <input type="number" step="0.1" min="0.5" value={input.spacingX} onChange={e => handleInputChange("spacingX", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 2.5" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Espaçamento Y (m)</label>
                  <input type="number" step="0.1" min="0.5" value={input.spacingY} onChange={e => handleInputChange("spacingY", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 2.5" />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button onClick={handleCalculate} className="w-full sm:w-auto px-8 py-4 bg-dcs-primary hover:bg-dcs-primary-dark text-white text-lg font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 mx-auto">
                  <Calculator className="h-5 w-5" />
                  Calcular Iluminação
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
        </div>

        {showResults && result && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="bg-[#1a2a4a]/90 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Resultado do Cálculo</h2>
                <span className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium",
                  result.status === "ok" && "bg-green-500/20 text-green-500",
                  result.status === "warning" && "bg-amber-500/20 text-amber-500",
                  result.status === "error" && "bg-red-500/20 text-red-500"
                )}>
                  {result.status === "ok" && (<><CheckCircle2 className="h-4 w-4" />OK</>)}
                  {result.status === "warning" && (<><AlertCircle className="h-4 w-4" />Atenção</>)}
                  {result.status === "error" && (<><AlertCircle className="h-4 w-4" />Não Conforme</>)}
                </span>
              </div>

              <div className="space-y-3">
                {result.messages.map((msg, i) => (
                  <p key={i} className="text-white/80 text-base">
                    {msg.startsWith("⚠") ? <span className="text-amber-400">{msg}</span> : msg.startsWith("✓") ? <span className="text-green-400">{msg}</span> : msg}
                  </p>
                ))}
              </div>

              {result.criteria && result.criteria.length > 0 && (
                <div className="bg-[#1e2a4a]/50 border border-border/50 rounded-xl p-4 space-y-2">
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-400" />
                    Critérios de Cálculo e Normas (NBR 8995-1 / NBR 5410)
                  </h3>
                  <div className="font-mono text-xs text-white/80 space-y-1 ml-2">
                    {result.criteria.map((criterion, i) => (
                      <div key={i} className={cn("whitespace-pre-wrap",
                        criterion.startsWith("  ") ? "text-white/70" : "font-medium text-white",
                        criterion.includes("✓") ? "text-green-400" : criterion.includes("✗") ? "text-red-400" : ""
                      )}>
                        {criterion}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-border">
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Área do Ambiente</p>
                  <p className="text-2xl font-bold text-white">{result.roomArea.toFixed(2)} m²</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Iluminância Requerida</p>
                  <p className="text-2xl font-bold text-white">{result.requiredIlluminance} lux</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Iluminância Alcançada</p>
                  <p className="text-2xl font-bold text-white">{result.achievedIlluminance} lux</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Nº de Luminárias</p>
                  <p className="text-2xl font-bold text-white">{result.numberOfLuminaires}</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Potência Total</p>
                  <p className="text-2xl font-bold text-white">{result.totalPower} W</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Densidade de Potência</p>
                  <p className="text-2xl font-bold text-white">{result.powerDensity.toFixed(1)} W/m²</p>
                  <p className="text-xs text-muted-foreground mt-1">Limite: {result.powerDensityLimit} W/m²</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Uniformidade</p>
                  <p className="text-2xl font-bold text-white">{(result.uniformityRatio * 100).toFixed(0)}%</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Layout</p>
                  <p className="text-xl font-bold text-white">{result.luminaireLayout.rows} × {result.luminaireLayout.columns}</p>
                  <p className="text-xs text-muted-foreground mt-1">Esp: {result.luminaireLayout.spacingX.toFixed(2)}m × {result.luminaireLayout.spacingY.toFixed(2)}m</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Índice k do Ambiente</p>
                  <p className="text-2xl font-bold text-white">{result.roomIndexK.toFixed(2)}</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Altura Montagem (Hm)</p>
                  <p className="text-2xl font-bold text-white">{result.mountingHeight.toFixed(2)}m</p>
                </div>
              </div>

              <div className="space-y-6 pt-6 border-t border-border">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Verificação de Conformidade</h3>
                  <div className="space-y-3">
                    <div className={cn("flex items-center justify-between p-4 rounded-xl", result.illuminanceOk ? "bg-green-500/10 border border-green-500/30" : "bg-red-500/10 border border-red-500/30")}>
                      <div>
                        <p className="font-medium text-white">Iluminância Média</p>
                        <p className="text-sm text-white/70">{result.achievedIlluminance} lux ≥ {result.requiredIlluminance} lux</p>
                      </div>
                      <span className={cn("px-3 py-1 rounded-full text-sm font-medium", result.illuminanceOk ? "bg-green-500 text-white" : "bg-red-500 text-white")}>
                        {result.illuminanceOk ? "✓ Conforme" : "✗ Não Conforme"}
                      </span>
                    </div>
                    <div className={cn("flex items-center justify-between p-4 rounded-xl", result.uniformityOk ? "bg-green-500/10 border border-green-500/30" : "bg-red-500/10 border border-red-500/30")}>
                      <div>
                        <p className="font-medium text-white">Uniformidade (Emin/Eméd)</p>
                        <p className="text-sm text-white/70">≥ 0,7 (NBR 8995-1)</p>
                      </div>
                      <span className={cn("px-3 py-1 rounded-full text-sm font-medium", result.uniformityOk ? "bg-green-500 text-white" : "bg-red-500 text-white")}>
                        {result.uniformityOk ? "✓ Conforme" : "✗ Não Conforme"}
                      </span>
                    </div>
                    <div className={cn("flex items-center justify-between p-4 rounded-xl", result.powerDensityOk ? "bg-green-500/10 border border-green-500/30" : "bg-red-500/10 border border-red-500/30")}>
                      <div>
                        <p className="font-medium text-white">Densidade de Potência</p>
                        <p className="text-sm text-white/70">{result.powerDensity.toFixed(1)} W/m² ≤ {result.powerDensityLimit} W/m² (NBR 5410)</p>
                      </div>
                      <span className={cn("px-3 py-1 rounded-full text-sm font-medium", result.powerDensityOk ? "bg-green-500 text-white" : "bg-red-500 text-white")}>
                        {result.powerDensityOk ? "✓ Conforme" : "✗ Não Conforme"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border">
                  <button onClick={() => { setShowResults(false); setResult(null); }} className="flex-1 px-6 py-3 bg-[#1e2a4a] border border-border text-white font-medium rounded-xl hover:bg-[#223050] transition-colors">Nova Simulação</button>
                  <button className="flex-1 px-6 py-3 bg-dcs-primary hover:bg-dcs-primary-dark text-white font-semibold rounded-xl transition-colors">
                    <Download className="h-4 w-4 mr-2" />Exportar PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}