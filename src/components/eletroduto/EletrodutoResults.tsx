"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Shield, Download } from "lucide-react";
import { ConduitCalculationOutput } from "@/lib/calculators/conduitCalculator";
import { EletrodutoResultsTable } from "@/components/eletroduto/EletrodutoResultsTable";
import { cn } from "@/lib/utils";

interface EletrodutoResultsProps {
  result: ConduitCalculationOutput;
  onNewSimulation: () => void;
}

export function EletrodutoResults({ result, onNewSimulation }: EletrodutoResultsProps) {
  return (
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
            {result.status === "ok" && (<><CheckCircle2 className="h-4 w-4" />OK</>)}
            {result.status === "warning" && (<><AlertCircle className="h-4 w-4" />Atenção</>)}
            {result.status === "error" && (<><AlertCircle className="h-4 w-4" />Erro</>)}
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
              Critérios de Cálculo e Normas Aplicadas (NBR 5410 / NBR 14758)
            </h3>
            <div className="font-mono text-xs text-white/80 space-y-1 ml-2">
              {result.criteria.map((criterion, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "whitespace-pre-wrap",
                    criterion.startsWith("  ") ? "text-white/70" : "font-medium text-white",
                    criterion.includes("✓") ? "text-green-400" : 
                    criterion.includes("✗") ? "text-red-400" : 
                    criterion.includes("⚠") ? "text-amber-400" : ""
                  )}
                >
                  {criterion}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border">
          <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
            <p className="text-xs font-medium text-muted-foreground mb-1">Área Total dos Cabos</p>
            <p className="text-2xl font-bold text-white">{result.totalArea} mm²</p>
          </div>
          <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
            <p className="text-xs font-medium text-muted-foreground mb-1">Total de Cabos</p>
            <p className="text-2xl font-bold text-white">{result.totalCables}</p>
            <p className="text-xs text-muted-foreground mt-1">Limite: {result.maxAllowedPercentage}%</p>
          </div>
          <div className="bg-[#1e2a4a] border border-border rounded-xl p-4">
            <p className="text-xs font-medium text-muted-foreground mb-1">Eletroduto Recomendado</p>
            <p className="text-xl font-bold text-white">{result.recommendedConduitStr}</p>
          </div>
        </div>

        <EletrodutoResultsTable result={result} />

        <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border">
          <button 
            onClick={onNewSimulation} 
            className="flex-1 px-6 py-3 bg-[#1e2a4a] border border-border text-white font-medium rounded-xl hover:bg-[#223050] transition-colors"
          >
            Nova Simulação
          </button>
          <button className="flex-1 px-6 py-3 bg-dcs-primary hover:bg-dcs-primary-dark text-white font-semibold rounded-xl transition-colors">
            <Download className="h-4 w-4 mr-2" />Exportar PDF
          </button>
        </div>
      </div>
    </div>
  );
}