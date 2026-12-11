"use client";

import React from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { translateTrayType } from "@/lib/calculators/trayCalculator";
import { cn } from "@/lib/utils";
import { CalculationResult } from "@/lib/calculators/trayCalculator";

interface EletrocalhaResultsTableProps {
  result: CalculationResult;
}

export function EletrocalhaResultsTable({ result }: EletrocalhaResultsTableProps) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-white mb-4">Opções de Eletrocalhas / Leitos</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-3 font-medium text-muted-foreground">LxA (mm)</th>
              <th className="text-left py-2 px-3 font-medium text-muted-foreground">Tipo</th>
              <th className="text-left py-2 px-3 font-medium text-muted-foreground">Área Útil (mm²)</th>
              <th className="text-left py-2 px-3 font-medium text-muted-foreground">Ocupação</th>
              <th className="text-left py-2 px-3 font-medium text-muted-foreground">Adequada</th>
            </tr>
          </thead>
          <tbody>
            {result.trayOptions.map((tray, i) => {
              const isRecommended = result.recommendedTray.includes(`${tray.width}x${tray.height}`);
              const limit = result.maxAllowedPercentage;
              const idealThreshold = limit * 0.75;
              const isIdeal = tray.fillPercentage <= idealThreshold;
              const isWarning = tray.fillPercentage > idealThreshold && tray.fillPercentage <= limit;
              const isError = tray.fillPercentage > limit;
              return (
                <tr
                  key={i}
                  className={`border-b border-border/50 transition-colors ${isIdeal ? "bg-green-500/10" : result.trayOptions[i].fillPercentage > idealThreshold && result.trayOptions[i].fillPercentage <= limit ? "bg-amber-500/10" : "bg-red-500/10"} ${result.recommendedTray.includes(`${tray.width}x${tray.height}`) ? "bg-green-500/20" : ""}`}
                >
                  <td className="py-2 px-3 text-white font-medium flex items-center gap-2">
                    {result.recommendedTray.includes(`${tray.width}x${tray.height}`) && (
                      <span className="flex items-center gap-1 text-green-400">
                        <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                        <span className="text-xs font-semibold">Recomendada</span>
                      </span>
                    )}
                    {tray.width}x{tray.height}
                  </td>
                  <td className="py-2 px-3 text-white/80">{translateTrayType(tray.type)}</td>
                  <td className="py-2 px-3 text-white/80">{tray.area.toLocaleString()}</td>
                  <td className="py-2 px-3">
                    <span className={cn(
                      "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                      result.trayOptions[i].fillPercentage <= limit * 0.75 ? "bg-green-500 text-white" :
                      result.trayOptions[i].fillPercentage <= limit ? "bg-amber-500 text-white" :
                      "bg-red-500 text-white"
                    )}>
                      {result.trayOptions[i].fillPercentage}%
                    </span>
                  </td>
                  <td className="py-2 px-3">
                    <span className={cn(
                      "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                      result.trayOptions[i].fillPercentage <= limit * 0.75 ? "bg-green-500 text-white" :
                      result.trayOptions[i].fillPercentage <= limit ? "bg-amber-500 text-white" :
                      "bg-red-500 text-white"
                    )}>
                      {result.trayOptions[i].fillPercentage <= limit * 0.75 ? (
                        <>
                          <CheckCircle2 className="h-3 w-3" /> Ideal
                        </>
                      ) : result.trayOptions[i].fillPercentage <= limit ? (
                        <>
                          <AlertCircle className="h-3 w-3" /> Atenção
                        </>
                      ) : (
                        <>
                          <AlertCircle className="h-3 w-3" /> Não
                        </>
                      )}
                    </span>
                  </td>
                </tr>
              )}
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}