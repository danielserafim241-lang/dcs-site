"use client";

import React, { useState } from "react";
import { Calculator, ArrowLeft, Download, CheckCircle2, AlertCircle, Shield, Settings, Zap, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  calculateGrounding,
  ELECTRODE_TYPES,
  ELECTRODE_MATERIALS,
  type GroundingInput,
  type GroundingResult,
} from "@/lib/calculators/groundingCalculator";

export default function AterramentoPage() {
  const [input, setInput] = useState<GroundingInput>({
    soilResistivity: 100,
    electrodeType: "rod",
    electrodeMaterial: "copper_steel",
    rodLength: 3,
    rodDiameter: 16,
    rodCount: 1,
    rodSpacing: 3,
    faultCurrent: 1000,
    faultDuration: 0.5,
    systemVoltage: 13800,
    bodyWeight: 70,
    surfaceLayerResistivity: 3000,
    surfaceLayerThickness: 0.1,
  });
  
  const [result, setResult] = useState<GroundingResult | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleInputChange = (field: keyof GroundingInput, value: string | number) => {
    setInput(prev => ({ ...prev, [field]: typeof value === "string" ? value : Number(value) }));
  };

  const handleCalculate = () => {
    const res = calculateGrounding(input);
    setResult(res);
    setShowResults(true);
  };

  const getElectrodeFields = () => {
    switch (input.electrodeType) {
      case "rod":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Comprimento da Haste (m)</label>
              <input type="number" step="0.1" min="0.5" value={input.rodLength} onChange={e => handleInputChange("rodLength", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Diâmetro (mm)</label>
              <input type="number" step="1" min="10" value={input.rodDiameter} onChange={e => handleInputChange("rodDiameter", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Quantidade</label>
              <input type="number" min="1" value={input.rodCount} onChange={e => handleInputChange("rodCount", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Espaçamento (m)</label>
              <input type="number" step="0.1" min="1" value={input.rodSpacing} onChange={e => handleInputChange("rodSpacing", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
          </div>
        );
      case "grid":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Comprimento (m)</label>
              <input type="number" step="1" min="5" value={input.gridLength} onChange={e => handleInputChange("gridLength", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Largura (m)</label>
              <input type="number" step="1" min="5" value={input.gridWidth} onChange={e => handleInputChange("gridWidth", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Ø Condutor (mm)</label>
              <input type="number" step="1" min="8" value={input.conductorDiameter} onChange={e => handleInputChange("conductorDiameter", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Profundidade (m)</label>
              <input type="number" step="0.1" min="0.3" value={input.gridDepth} onChange={e => handleInputChange("gridDepth", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Tamanho da Malha (m)</label>
              <input type="number" step="0.5" min="1" value={input.meshSize} onChange={e => handleInputChange("meshSize", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
          </div>
        );
      case "ring":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Raio do Anel (m)</label>
              <input type="number" step="0.5" min="2" value={input.ringRadius} onChange={e => handleInputChange("ringRadius", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Ø Condutor (mm)</label>
              <input type="number" step="1" min="8" value={input.ringConductorDiameter} onChange={e => handleInputChange("ringConductorDiameter", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Profundidade (m)</label>
              <input type="number" step="0.1" min="0.3" value={input.ringDepth} onChange={e => handleInputChange("ringDepth", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
          </div>
        );
      case "bare_conductor":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Comprimento Total (m)</label>
              <input type="number" step="1" min="10" value={input.conductorLength} onChange={e => handleInputChange("conductorLength", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Ø Condutor (mm)</label>
              <input type="number" step="1" min="8" value={input.bareConductorDiameter} onChange={e => handleInputChange("bareConductorDiameter", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Profundidade (m)</label>
              <input type="number" step="0.1" min="0.3" value={input.conductorDepth} onChange={e => handleInputChange("conductorDepth", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
          </div>
        );
      case "plate":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Área (m²)</label>
              <input type="number" step="0.1" min="0.25" value={input.plateArea} onChange={e => handleInputChange("plateArea", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Espessura (mm)</label>
              <input type="number" step="1" min="1.5" value={input.plateThickness} onChange={e => handleInputChange("plateThickness", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Profundidade (m)</label>
              <input type="number" step="0.1" min="0.3" value={input.plateDepth} onChange={e => handleInputChange("plateDepth", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" />
            </div>
          </div>
        );
      default:
        return null;
    }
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
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-0.5">Dimensionamento de Aterramento</h1>
            <p className="text-white/70 max-w-2xl mx-auto text-justify">
              Cálculo de resistência de aterramento, tensões de toque/passo e dimensionamento de condutores conforme NBR 5410 e IEEE 80.
            </p>
          </div>
          
          <div className="bg-[#1a2a4a]/90 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 space-y-6">
            {/* Soil Parameters */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-400" />
                Parâmetros do Solo
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Resistividade do Solo ρ (Ω·m)</label>
                  <input type="number" step="1" min="10" value={input.soilResistivity} onChange={e => handleInputChange("soilResistivity", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 100" />
                  <p className="text-xs text-white/50 mt-1">Typical: 50-500 Ω·m (argila), 500-3000 (areia), &gt;3000 (rocha)</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Camada de Superfície ρs (Ω·m)</label>
                  <input type="number" step="10" min="100" value={input.surfaceLayerResistivity} onChange={e => handleInputChange("surfaceLayerResistivity", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 3000" />
                  <p className="text-xs text-white/50 mt-1">Brita: 2000-5000, Concreto: 500-1000, Solo nu: = ρ</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Espessura Camada hs (m)</label>
                  <input type="number" step="0.01" min="0" max="0.3" value={input.surfaceLayerThickness} onChange={e => handleInputChange("surfaceLayerThickness", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 0.1" />
                  <p className="text-xs text-white/50 mt-1">Typical: 0.08-0.15m (brita)</p>
                </div>
              </div>
            </div>

            {/* Electrode Type */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-400" />
                Tipo de Eletrodo de Aterramento
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {ELECTRODE_TYPES.map((t) => (
                  <label key={t.value} className={`flex flex-col items-center gap-2 p-4 rounded-xl cursor-pointer border-2 transition-colors ${input.electrodeType === t.value ? "border-dcs-accent bg-dcs-primary/20" : "border-border bg-[#1e2a4a]/50 hover:border-dcs-accent/50"}`}>
                    <input type="radio" name="electrodeType" value={t.value} checked={input.electrodeType === t.value} onChange={(e) => handleInputChange("electrodeType", e.target.value)} className="sr-only" />
                    <span className="font-medium text-white text-center">{t.label}</span>
                    <span className="text-xs text-white/60 text-center">{t.description}</span>
                  </label>
                ))}
              </div>
              
              {/* Electrode Material */}
              <h3 className="text-lg font-medium text-white mt-6 mb-3">Material do Eletrodo</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ELECTRODE_MATERIALS.map((m) => (
                  <label key={m.value} className={`flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer border-2 transition-colors ${input.electrodeMaterial === m.value ? "border-dcs-accent bg-dcs-primary/20" : "border-border bg-[#1e2a4a]/50 hover:border-dcs-accent/50"}`}>
                    <input type="radio" name="electrodeMaterial" value={m.value} checked={input.electrodeMaterial === m.value} onChange={(e) => handleInputChange("electrodeMaterial", e.target.value)} className="sr-only" />
                    <span className="font-medium text-white">{m.label}</span>
                    <span className="text-xs text-white/60">ρ = {m.resistivity.toExponential(1)} Ω·m</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Electrode Dimensions */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-purple-400" />
                Dimensões do Eletrodo
              </h2>
              {getElectrodeFields()}
            </div>

            {/* Electrical Parameters */}
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-red-400" />
                Parâmetros Elétricos
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Corrente de Falta If (A)</label>
                  <input type="number" step="10" min="100" value={input.faultCurrent} onChange={e => handleInputChange("faultCurrent", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 1000" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Duração tf (s)</label>
                  <input type="number" step="0.01" min="0.05" max="3" value={input.faultDuration} onChange={e => handleInputChange("faultDuration", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 0.5" />
                  <p className="text-xs text-white/50 mt-1">Typical: 0.1-1s (proteção rápida), 1-3s (backup)</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Tensão Sistema (V)</label>
                  <input type="number" step="100" min="220" value={input.systemVoltage} onChange={e => handleInputChange("systemVoltage", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 13800" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Peso Pessoa (kg)</label>
                  <input type="number" step="1" min="40" max="100" value={input.bodyWeight} onChange={e => handleInputChange("bodyWeight", Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent" placeholder="Ex: 70" />
                  <p className="text-xs text-white/50 mt-1">50kg (conservativo) ou 70kg (padrão IEEE 80)</p>
                </div>
              </div>
            </div>

            {/* Calculate Button */}
            <div className="pt-4">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button onClick={handleCalculate} className="w-full sm:w-auto px-8 py-4 bg-dcs-primary hover:bg-dcs-primary-dark text-white text-lg font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 mx-auto">
                  <Calculator className="h-5 w-5" />
                  Calcular Aterramento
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

        {/* Results */}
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
                    {msg.includes("✓") ? <span className="text-green-400">{msg}</span> : msg.includes("✗") ? <span className="text-red-400">{msg}</span> : msg}
                  </p>
                ))}
              </div>

              {result.criteria && result.criteria.length > 0 && (
                <div className="bg-[#1e2a4a]/50 border border-border/50 rounded-xl p-4 space-y-2">
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-400" />
                    Critérios de Cálculo e Normas (NBR 5410 / IEEE 80)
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

              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-4 border-t border-border">
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Resistência de Aterramento</p>
                  <p className="text-2xl font-bold text-white">{result.groundResistance.toFixed(3)} Ω</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">GPR (Elevação Potencial)</p>
                  <p className="text-2xl font-bold text-white">{result.gpr.toFixed(0)} V</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Tensão de Toque</p>
                  <p className="text-2xl font-bold text-white">{result.touchVoltage.toFixed(1)} V</p>
                  <p className="text-xs text-muted-foreground mt-1">Máx: {result.maxAllowedTouchVoltage.toFixed(1)} V</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Tensão de Passo</p>
                  <p className="text-2xl font-bold text-white">{result.stepVoltage.toFixed(1)} V</p>
                  <p className="text-xs text-muted-foreground mt-1">Máx: {result.maxAllowedStepVoltage.toFixed(1)} V</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Área Térmica</p>
                  <p className="text-2xl font-bold text-white">{result.minConductorArea.toFixed(1)} mm²</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Mín. Mecânico (NBR 5410)</p>
                  <p className="text-2xl font-bold text-white">{result.minConductorAreaMechanical} mm²</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Seção Final Adotada</p>
                  <p className="text-2xl font-bold text-green-400">{result.minConductorAreaFinal.toFixed(1)} mm²</p>
                </div>
                <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Densidade Linear</p>
                  <p className="text-2xl font-bold text-white">{result.currentDensity.toFixed(1)} A/m</p>
                  <p className="text-xs text-muted-foreground mt-1">Máx: {result.maxCurrentDensity} A/m</p>
                </div>
              </div>

              {/* Detailed Results */}
              <div className="space-y-6 pt-6 border-t border-border">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Resistência de Aterramento - Detalhamento</h3>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4 font-mono text-xs text-white/80 whitespace-pre-wrap">
                    {result.groundResistanceFormula}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Dimensionamento do Condutor (Adiabático)</h3>
                  <div className="bg-[#1e2a4a] border border-border rounded-xl p-4 font-mono text-xs text-white/80 whitespace-pre-wrap">
                    {result.minConductorAreaFormula}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Verificação de Segurança</h3>
                  <div className="space-y-3">
                    <div className={cn("flex items-center justify-between p-4 rounded-xl", result.touchVoltageOk ? "bg-green-500/10 border border-green-500/30" : "bg-red-500/10 border border-red-500/30")}>
                      <div>
                        <p className="font-medium text-white">Tensão de Toque</p>
                        <p className="text-sm text-white/70">{result.touchVoltage.toFixed(1)} V ≤ {result.maxAllowedTouchVoltage.toFixed(1)} V</p>
                      </div>
                      <span className={cn("px-3 py-1 rounded-full text-sm font-medium", result.touchVoltageOk ? "bg-green-500 text-white" : "bg-red-500 text-white")}>
                        {result.touchVoltageOk ? "✓ Conforme" : "✗ Não Conforme"}
                      </span>
                    </div>
                    <div className={cn("flex items-center justify-between p-4 rounded-xl", result.stepVoltageOk ? "bg-green-500/10 border border-green-500/30" : "bg-red-500/10 border border-red-500/30")}>
                      <div>
                        <p className="font-medium text-white">Tensão de Passo</p>
                        <p className="text-sm text-white/70">{result.stepVoltage.toFixed(1)} V ≤ {result.maxAllowedStepVoltage.toFixed(1)} V</p>
                      </div>
                      <span className={cn("px-3 py-1 rounded-full text-sm font-medium", result.stepVoltageOk ? "bg-green-500 text-white" : "bg-red-500 text-white")}>
                        {result.stepVoltageOk ? "✓ Conforme" : "✗ Não Conforme"}
                      </span>
                    </div>
                    <div className={cn("flex items-center justify-between p-4 rounded-xl", result.currentDensityOk ? "bg-green-500/10 border border-green-500/30" : "bg-amber-500/10 border border-amber-500/30")}>
                      <div>
                        <p className="font-medium text-white">Densidade de Corrente</p>
                        <p className="text-sm text-white/70">{result.currentDensity.toFixed(1)} A/m ≤ {result.maxCurrentDensity} A/m</p>
                      </div>
                      <span className={cn("px-3 py-1 rounded-full text-sm font-medium", result.currentDensityOk ? "bg-green-500 text-white" : "bg-amber-500 text-white")}>
                        {result.currentDensityOk ? "✓ OK" : "⚠ Atenção"}
                      </span>
                    </div>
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
        )}
      </div>
    </div>
  );
}