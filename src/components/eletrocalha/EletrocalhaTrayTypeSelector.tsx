"use client";

import React from "react";
import { Layers } from "lucide-react";
import { TRAY_TYPES } from "@/lib/calculators/trayCalculator";

interface EletrocalhaTrayTypeSelectorProps {
  trayType: "perforated" | "wire_mesh" | "ladder" | "solid";
  onChange: (value: "perforated" | "wire_mesh" | "ladder" | "solid") => void;
}

export function EletrocalhaTrayTypeSelector({ trayType, onChange }: EletrocalhaTrayTypeSelectorProps) {
  return (
    <div className="border-b border-border/50 pb-6">
      <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
        <Layers className="h-5 w-5 text-purple-400" />
        Tipo de Eletrocalha / Leito
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {TRAY_TYPES.map((t) => (
          <label
            key={t.value}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl cursor-pointer border-2 transition-colors ${
              trayType === t.value ? "border-dcs-accent bg-dcs-primary/20" : "border-border bg-[#1e2a4a]/50 hover:border-dcs-accent/50"
            }`}
          >
            <input
              type="radio"
              name="trayType"
              value={t.value}
              checked={trayType === t.value}
              onChange={(e) => onChange(e.target.value as any)}
              className="sr-only"
            />
            <span className="font-medium text-white text-center">{t.label}</span>
            <span className="text-xs text-white/60 text-center">{t.description}</span>
          </label>
        ))}
      </div>
    </div>
  );
}