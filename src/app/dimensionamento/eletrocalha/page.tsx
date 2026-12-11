"use client";

import React, { useState } from "react";
import { Calculator, ArrowLeft, Download, CheckCircle2, AlertCircle, Info, Shield, Settings, Layers, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  calculateTrayFill,
  CABLE_TYPES,
  TRAY_TYPES,
  translateTrayType,
  translateCableType,
  type CableInput,
  type CalculationResult,
  type StandardCable,
  type StandardCableGroup,
} from "@/lib/calculators/trayCalculator";
import { QuickAddCables, standardCables } from "@/components/eletrocalha/QuickAddCables";
import { CableInputRows } from "@/components/eletrocalha/EletrocalhaCableInputs";
import { EletrocalhaResultsTable } from "@/components/eletrocalha/EletrocalhaResultsTable";

export default function EletrocalhaPage() {
  const [cables, setCables] = useState<CableInput[]>([
    { id: "1", quantity: 1, diameter: 0, area: 0, type: "power", tag: "" },
  ]);
  const [trayType, setTrayType] = useState<"perforated" | "wire_mesh" | "ladder" | "solid">("perforated");
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleCableChange = (index: number, field: keyof CableInput, value: string | number) => {
    const newCables = [...cables];
    if (field === "tag" || field === "area") {
      newCables[index] = { ...newCables[index], [field]: value as string | number };
    } else {
      newCables[index] = { ...newCables[index], [field]: Number(value) };
    }
    setCables(newCables);
  };

  const handleAddStandardCable = (type: string, cable: StandardCable, group: StandardCableGroup) => {
    const cableType = type as "power" | "control" | "data";
    const existing = cables.find((c) => c.type === cableType && c.diameter === cable.diametroExterno);
    const sourceInfo = `${group.label} (${group.fabricante} - ${group.pagina})`;
    if (existing) {
      setCables(cables.map((c) => c.type === cableType && c.diameter === cable.diametroExterno ? { ...c, quantity: c.quantity + 1, source: sourceInfo } : c));
    } else {
      setCables([...cables, { id: Date.now().toString(), quantity: 1, diameter: cable.diametroExterno, area: cable.areaConfig || cable.bitola, type: cableType, tag: "", source: sourceInfo }]);
    }
  };

  const handleCalculate = () => {
    const res = calculateTrayFill({
      cables: cables.map((c) => ({ quantity: c.quantity, diameter: c.diameter, type: c.type })),
      trayType,
    });
    setResult(res);
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-background dark">
      <div className="max-w-4xl mx-0 ml-4 sm:ml-6 lg:ml-8">
        <div className="mb-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={() => window.history.back()} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"><svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg><span className="text-white font-medium">Voltar</span></button>
            <a href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"><svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg><span className="text-white font-medium">Home</span></a>
          </div>
        </div>
        <div className="space-y-1">
          <div className="text-center mb-1"><h1 className="text-3xl sm:text-4xl font-bold text-white mb-0.5">Dimensionamento de Eletrocalha</h1><p className="text-white/70 max-w-2xl mx-auto text-justify">Cálculo de ocupação de eletrocalhas perfuradas, teladas, leitos e bandejas sólidas conforme NBR 5410. Limites: 50% potência, 40% comando/dados.</p></div>
          <div className="bg-[#1a2a4a]/90 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-border/50 pb-6"><h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2"><Layers className="h-5 w-5 text-purple-400" />Tipo de Eletrocalha / Leito</h2><div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{TRAY_TYPES.map((t) => (<label key={t.value} className={`flex flex-col items-center gap-2 p-4 rounded-xl cursor-pointer border-2 transition-colors ${trayType === t.value ? "border-dcs-accent bg-dcs-primary/20" : "border-border bg-[#1e2a4a]/50 hover:border-dcs-accent/50"}`}><input type="radio" name="trayType" value={t.value} checked={trayType === t.value} onChange={(e) => setTrayType(e.target.value as any)} className="sr-only" /><span className="font-medium text-white text-center">{t.label}</span><span className="text-xs text-white/60 text-center">{t.description}</span></label>))}</div></div>
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6"><h2 className="text-xl font-semibold text-white">Cabos Informados</h2><button onClick={() => setCables([...cables, { id: Date.now().toString(), quantity: 1, diameter: 0, area: 0, type: "power", tag: "" }])} className="inline-flex items-center gap-2 px-4 py-2 bg-dcs-primary hover:bg-dcs-primary-dark text-white text-sm font-medium rounded-lg transition-colors"><span className="h-5 w-5">+</span>Adicionar Cabo</button></div>
              <CableInputRows cables={cables} setCables={setCables} trayType={trayType} />
              <QuickAddCables cables={cables} onAddCable={handleAddStandardCable} />
            </div>
            <div className="pt-4"><div className="flex flex-col sm:flex-row items-center justify-center gap-3"><button onClick={handleCalculate} disabled={cables.length === 0 || cables.some(c => c.diameter <= 0)} className="w-full sm:w-auto px-8 py-4 bg-dcs-primary hover:bg-dcs-primary-dark text-white text-lg font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"><svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 012-2h2a2 2 0 012 2v10" /></svg>Calcular Eletrocalha</button><span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-500 text-white border-2 border-amber-400 shadow-lg shadow-amber-500/25"><span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" /><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" /></span>EM BREVE GERE SEU PDF</span></div></div>
          </div>
        </div>
        {showResults && result && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="bg-[#1a2a4a]/90 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between"><h2 className="text-2xl font-bold text-white">Resultado do Cálculo</h2><span className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium", result.status === "ok" && "bg-green-500/20 text-green-500", result.status === "warning" && "bg-amber-500/20 text-amber-500", result.status === "error" && "bg-red-500/20 text-red-500")}>{result.status === "ok" && (<><CheckCircle2 className="h-4 w-4" />OK</>)}{result.status === "warning" && (<><AlertCircle className="h-4 w-4" />Atenção</>)}{result.status === "error" && (<><AlertCircle className="h-4 w-4" />Erro</>)}</span></div>
              <div className="space-y-3">{result.messages.map((msg, i) => (<p key={i} className="text-white/80 text-base">{msg.startsWith("⚠") ? <span className="text-amber-400">{msg}</span> : msg.startsWith("✓") ? <span className="text-green-400">{msg}</span> : msg}</p>))}</div>
              {result.criteria && result.criteria.length > 0 && (<div className="bg-[#1e2a4a]/50 border border-border/50 rounded-xl p-4 space-y-2"><h3 className="text-lg font-semibold text-white flex items-center gap-2"><Shield className="h-5 w-5 text-blue-400" />Critérios de Cálculo e Normas Aplicadas (NBR 5410)</h3><div className="font-mono text-xs text-white/80 space-y-1 ml-2">{result.criteria.map((criterion, i) => (<div key={i} className={cn("whitespace-pre-wrap", criterion.startsWith("  ") ? "text-white/70" : "font-medium text-white", criterion.includes("✓") ? "text-green-400" : criterion.includes("✗") ? "text-red-400" : criterion.includes("⚠") ? "text-amber-400" : "")}>{criterion}</div>))}</div></div>)}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border"><div className="bg-[#1e2a4a] border border-border rounded-xl p-4"><p className="text-xs font-medium text-muted-foreground mb-1">Área Total dos Cabos</p><p className="text-2xl font-bold text-white">{result.totalArea} mm²</p></div><div className="bg-[#1e2a4a] border border-border rounded-xl p-4"><p className="text-xs font-medium text-muted-foreground mb-1">Ocupação da Eletrocalha</p><p className="text-2xl font-bold text-white">{result.fillPercentage}%</p><p className="text-xs text-muted-foreground mt-1">Limite: {result.maxAllowedPercentage}%</p></div><div className="bg-[#1e2a4a] border border-border rounded-xl p-4"><p className="text-xs font-medium text-muted-foreground mb-1">Eletrocalha Recomendada</p><p className="text-xl font-bold text-white">{result.recommendedTray}</p></div></div>
              <EletrocalhaResultsTable result={result} />
              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border"><button onClick={() => { setShowResults(false); setResult(null); }} className="flex-1 px-6 py-3 bg-[#1e2a4a] border border-border text-white font-medium rounded-xl hover:bg-[#223050] transition-colors">Nova Simulação</button><button className="flex-1 px-6 py-3 bg-dcs-primary hover:bg-dcs-primary-dark text-white font-semibold rounded-xl transition-colors"><Download className="h-4 w-4 mr-2" />Exportar PDF</button></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}