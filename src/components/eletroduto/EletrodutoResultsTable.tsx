"use client";

import React from "react";
import { ConduitCalculationOutput } from "@/lib/calculators/conduitCalculator";
import { cn } from "@/lib/utils";

interface EletrodutoResultsTableProps {
  result: ConduitCalculationOutput;
}

export function EletrodutoResultsTable({ result }: EletrodutoResultsTableProps) {
  const { results, recommendedConduit } = result;

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#1e2a4a]/50 border-b border-border text-white/70">
            <th className="px-4 py-3 text-left font-medium">Eletroduto</th>
            <th className="px-4 py-3 text-right font-medium">Ø Int. (mm)</th>
            <th className="px-4 py-3 text-right font-medium">Área Int. (mm²)</th>
            <th className="px-4 py-3 text-right font-medium">Ocupação (%)</th>
            <th className="px-4 py-3 text-center font-medium">Status</th>
            <th className="px-4 py-3 text-center font-medium">{recommendedConduit ? "Recomendado" : ""}</th>
          </tr>
        </thead>
        <tbody>
          {results.map((conduit, i) => (
            <tr
              key={`${conduit.tradeSize}-${conduit.type}-${i}`}
              className={cn(
                "border-b border-border/30 hover:bg-[#1e2a4a]/30 transition-colors",
                recommendedConduit && conduit.internalDiameter === recommendedConduit.internalDiameter && conduit.type === recommendedConduit.type && "bg-dcs-primary/10"
              )}
            >
              <td className="px-4 py-3">
                <div className="font-medium text-white">{conduit.tradeSize}</div>
                <div className="text-xs text-white/50 capitalize">{conduit.type.replace("_", " ")}</div>
              </td>
              <td className="px-4 py-3 text-right text-white/80">{conduit.internalDiameter.toFixed(1)}</td>
              <td className="px-4 py-3 text-right text-white/80">{conduit.internalArea.toLocaleString()}</td>
              <td className="px-4 py-3 text-right">
                <span className={cn(
                  "font-medium",
                  conduit.fillPercentage > result.maxAllowedPercentage ? "text-red-400" :
                  conduit.fillPercentage > result.maxAllowedPercentage * 0.85 ? "text-amber-400" :
                  "text-green-400"
                )}>
                  {conduit.fillPercentage.toFixed(1)}%
                </span>
                <div className="w-full h-1.5 bg-[#2a3a5a] rounded-full mt-1 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      conduit.fillPercentage > result.maxAllowedPercentage ? "bg-red-500" :
                      conduit.fillPercentage > result.maxAllowedPercentage * 0.85 ? "bg-amber-500" :
                      "bg-green-500"
                    )}
                    style={{ width: `${Math.min(conduit.fillPercentage, 100)}%` }}
                  />
                </div>
              </td>
              <td className="px-4 py-3 text-center">
                <span className={cn(
                  "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                  conduit.suitable ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                )}>
                  {conduit.suitable ? (
                    <>
                      <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      OK
                    </>
                  ) : (
                    <>
                      <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                      Excede
                    </>
                  )}
                </span>
              </td>
              <td className="px-4 py-3 text-center">
                {recommendedConduit && conduit.internalDiameter === recommendedConduit.internalDiameter && conduit.type === recommendedConduit.type && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-dcs-primary/20 text-dcs-accent rounded-full text-xs font-bold">
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    ★
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {result.recommendedConduit && (
        <div className="p-4 bg-dcs-primary/10 border-t border-dcs-primary/30">
          <div className="flex items-center gap-3">
            <svg className="h-5 w-5 text-dcs-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            <div>
              <p className="font-medium text-white">Eletroduto Recomendado: <span className="text-dcs-accent">{result.recommendedConduitStr}</span></p>
              <p className="text-xs text-white/70">Ø Interno: {result.recommendedConduit.internalDiameter.toFixed(1)}mm | Área: {result.recommendedConduit.internalArea.toLocaleString()} mm² | Ocupação: {result.recommendedConduit.fillPercentage.toFixed(1)}%</p>
            </div>
          </div>
        </div>
      )}

      <div className="p-4 bg-[#1e2a4a]/30 border-t border-border text-center text-xs text-white/60">
        Limite NBR 5410 / NBR 14758: {result.maxAllowedPercentage}% ({result.totalCables === 1 ? "1 cabo" : result.totalCables === 2 ? "2 cabos" : "3+ cabos"})
      </div>
    </div>
  );
}