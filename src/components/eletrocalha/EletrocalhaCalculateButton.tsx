"use client";

import React from "react";
import { Calculator } from "lucide-react";

interface EletrocalhaCalculateButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function EletrocalhaCalculateButton({ onClick, disabled }: EletrocalhaCalculateButtonProps) {
  return (
    <div className="pt-4">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={onClick}
          disabled={disabled}
          className="w-full sm:w-auto px-8 py-4 bg-dcs-primary hover:bg-dcs-primary-dark text-white text-lg font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v6a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 012-2h2a2 2 0 012 2v6a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 012-2h2a2 2 0 012 2v6a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 012-2h2a2 2 0 012 2v6a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 012-2h2" />
          </svg>
          Calcular Eletrocalha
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
  );
}