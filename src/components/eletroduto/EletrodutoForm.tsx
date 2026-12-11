"use client";

import React from "react";
import { Settings, GitBranch } from "lucide-react";
import { CONDUIT_TYPES } from "@/lib/calculators/conduitCalculator";
import { EletrodutoCableInputs } from "@/components/eletroduto/EletrodutoCableInputs";
import { QuickAddCables, standardCables } from "@/components/eletrocalha/QuickAddCables";
import { cn } from "@/lib/utils";

interface EletrodutoFormProps {
  cables: any[];
  setCables: React.Dispatch<React.SetStateAction<any[]>>;
  conduitType: "pvc_rigid" | "pvc_flex" | "metal_rigid" | "metal_flex";
  setConduitType: React.Dispatch<React.SetStateAction<"pvc_rigid" | "pvc_flex" | "metal_rigid" | "metal_flex">>;
  installationType: "surface" | "embedded" | "aerial";
  setInstallationType: React.Dispatch<React.SetStateAction<"surface" | "embedded" | "aerial">>;
  onAddStandardCable: (type: string, cable: any, group: any) => void;
  onCalculate: () => void;
  disabled: boolean;
}

export function EletrodutoForm({ 
  cables, 
  setCables, 
  conduitType, 
  setConduitType, 
  installationType, 
  setInstallationType,
  onAddStandardCable,
  onCalculate,
  disabled
}: EletrodutoFormProps) {
  return (
    <div className="bg-[#1a2a4a]/90 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="border-b border-border/50 pb-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <GitBranch className="h-5 w-5 text-orange-400" />
          Tipo de Eletroduto
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CONDUIT_TYPES.map((t) => (
            <label 
              key={t.value} 
              className={cn(
                "flex flex-col items-center gap-2 p-4 rounded-xl cursor-pointer border-2 transition-colors",
                conduitType === t.value 
                  ? "border-dcs-accent bg-dcs-primary/20" 
                  : "border-border bg-[#1e2a4a]/50 hover:border-dcs-accent/50"
              )}
            >
              <input 
                type="radio" 
                name="conduitType" 
                value={t.value} 
                checked={conduitType === t.value} 
                onChange={(e) => setConduitType(e.target.value as "pvc_rigid" | "pvc_flex" | "metal_rigid" | "metal_flex")} 
                className="sr-only" 
              />
              <span className="font-medium text-white text-center">{t.label}</span>
              <span className="text-xs text-white/60 text-center">{t.description}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-b border-border/50 pb-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Settings className="h-5 w-5 text-blue-400" />
          Tipo de Instalação
        </h2>
        <div className="grid grid-cols-3 gap-3">
          <label className={cn(
            "flex flex-col items-center gap-2 p-4 rounded-xl cursor-pointer border-2 transition-colors",
            installationType === "surface" ? "border-dcs-accent bg-dcs-primary/20" : "border-border bg-[#1e2a4a]/50 hover:border-dcs-accent/50"
          )}>
            <input type="radio" name="installationType" value="surface" checked={installationType === "surface"} onChange={() => setInstallationType("surface")} className="sr-only" />
            <span className="font-medium text-white text-center">Superfície</span>
            <span className="text-xs text-white/60 text-center">Parede, teto, bandejas</span>
          </label>
          <label className={cn(
            "flex flex-col items-center gap-2 p-4 rounded-xl cursor-pointer border-2 transition-colors",
            installationType === "embedded" ? "border-dcs-accent bg-dcs-primary/20" : "border-border bg-[#1e2a4a]/50 hover:border-dcs-accent/50"
          )}>
            <input type="radio" name="installationType" value="embedded" checked={installationType === "embedded"} onChange={() => setInstallationType("embedded")} className="sr-only" />
            <span className="font-medium text-white text-center">Embutido</span>
            <span className="text-xs text-white/60 text-center">Concreto, alvenaria</span>
          </label>
          <label className={cn(
            "flex flex-col items-center gap-2 p-4 rounded-xl cursor-pointer border-2 transition-colors",
            installationType === "aerial" ? "border-dcs-accent bg-dcs-primary/20" : "border-border bg-[#1e2a4a]/50 hover:border-dcs-accent/50"
          )}>
            <input type="radio" name="installationType" value="aerial" checked={installationType === "aerial"} onChange={() => setInstallationType("aerial")} className="sr-only" />
            <span className="font-medium text-white text-center">Aérea</span>
            <span className="text-xs text-white/60 text-center">Pórticos, perfis</span>
          </label>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Cabos Informados</h2>
          <button 
            onClick={() => setCables([...cables, { id: Date.now().toString(), quantity: 1, diameter: 0, area: 0, type: "power", tag: "" }])}
            className="inline-flex items-center gap-2 px-4 py-2 bg-dcs-primary hover:bg-dcs-primary-dark text-white text-sm font-medium rounded-lg transition-colors"
          >
            <span className="h-5 w-5">+</span>Adicionar Cabo
          </button>
        </div>
        <EletrodutoCableInputs cables={cables} setCables={setCables} conduitType={conduitType} />
        <QuickAddCables cables={cables} onAddCable={onAddStandardCable} />
      </div>

      <div className="pt-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button 
            onClick={onCalculate} 
            disabled={disabled}
            className="w-full sm:w-auto px-8 py-4 bg-dcs-primary hover:bg-dcs-primary-dark text-white text-lg font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
          >
            <GitBranch className="h-5 w-5" />Calcular Eletroduto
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
  );
}