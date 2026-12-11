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
} from "@/lib/calculators/trayCalculator";

export default function TestEletrocalhaPage() {
  return (
    <div className="min-h-screen bg-background dark">
      <div className="max-w-4xl mx-0 ml-4 sm:ml-6 lg:ml-8">
        <div className="mb-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={() => window.history.back()} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-white font-medium">Voltar</span>
            </button>
          </div>
        </div>
        <div className="space-y-1">
          <div className="text-center mb-1">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-0.5">
              Dimensionamento de Eletrocalha
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-justify">
              Cálculo de ocupação de eletrocalhas perfuradas, teladas, leitos e bandejas sólidas conforme NBR 5410.
            </p>
          </div>
          <div className="bg-[#1a2a4a]/90 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-border/50 pb-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-400" />
                Tipo de Eletrocalha / Leito
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TRAY_TYPES.map((t) => (
                  <label key={t.value} className={`flex flex-col items-center gap-2 p-4 rounded-xl cursor-pointer border-2 transition-colors ${t.value === "perforated" ? "border-dcs-accent bg-dcs-primary/20" : "border-border bg-[#1e2a4a]/50 hover:border-dcs-accent/50"}`}>
                    <input
                      type="radio"
                      name="trayType"
                      value={t.value}
                      checked={true}
                      onChange={() => {}}
                      className="sr-only"
                    />
                    <span className="font-medium text-white text-center">{t.label}</span>
                    <span className="text-xs text-white/60 text-center">{t.description}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}