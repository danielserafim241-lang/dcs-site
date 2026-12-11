"use client";

import React from "react";
import { CableInput, CABLE_TYPES, CONDUIT_TYPES } from "@/lib/calculators/conduitCalculator";
import { cn } from "@/lib/utils";

interface EletrodutoCableInputsProps {
  cables: CableInput[];
  setCables: React.Dispatch<React.SetStateAction<CableInput[]>>;
  conduitType: string;
}

function CableRow({ index, cable, cables, setCables, conduitType }: { 
  index: number; 
  cable: CableInput;
  cables: CableInput[];
  setCables: React.Dispatch<React.SetStateAction<CableInput[]>>;
  conduitType: string;
}) {
  const cableType = CABLE_TYPES.find((t) => t.value === cable.type) || CABLE_TYPES[0];

  const handleChange = (field: keyof CableInput, value: string | number) => {
    const newCables = [...cables];
    if (field === "tag" || field === "area") {
      newCables[index] = { ...newCables[index], [field]: value as string | number };
    } else {
      newCables[index] = { ...newCables[index], [field]: Number(value) };
    }
    setCables(newCables);
  };

  const handleRemove = () => {
    if (cables.length <= 1) return;
    setCables(cables.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-[#1e2a4a]/50 border border-border/50 rounded-xl p-4 space-y-3">
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <label className="block text-xs font-medium text-white/70 mb-1">Identificação / Tag</label>
          <input
            type="text"
            value={cable.tag || ""}
            onChange={(e) => handleChange("tag", e.target.value)}
            placeholder="Ex: C1, FASE A, COMANDO..."
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent"
          />
        </div>
        <div className="w-20">
          <label className="block text-xs font-medium text-white/70 mb-1">Tipo</label>
          <select
            value={cable.type}
            onChange={(e) => handleChange("type", e.target.value)}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent"
          >
            {CABLE_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
        <button
          onClick={handleRemove}
          disabled={cables.length <= 1}
          className="mt-9 p-2 text-white/50 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          title="Remover cabo"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-white/70 mb-1">Quantidade</label>
          <input
            type="number"
            min="1"
            step="1"
            value={cable.quantity}
            onChange={(e) => handleChange("quantity", Number(e.target.value))}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/70 mb-1">Diâmetro Externo (mm)</label>
          <input
            type="number"
            min="0.1"
            step="0.1"
            value={cable.diameter}
            onChange={(e) => handleChange("diameter", Number(e.target.value))}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent"
            placeholder="Ex: 12.5"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/70 mb-1">Área / Bitola (mm²)</label>
          <input
            type="text"
            value={cable.area?.toString() || ""}
            onChange={(e) => handleChange("area", e.target.value)}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 focus:ring-2 focus:ring-dcs-accent focus:border-transparent"
            placeholder="Ex: 2.5, 4, 10"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 pt-2 border-t border-border/30">
        <span className={cn("px-2 py-1 text-xs font-medium rounded", cableType.color)}>
          {cableType.label} (limite: {cableType.maxFill}%)
        </span>
        {cable.source && (
          <span className="text-xs text-white/50 ml-auto">{cable.source}</span>
        )}
      </div>
    </div>
  );
}

export function EletrodutoCableInputs({ cables, setCables, conduitType }: EletrodutoCableInputsProps) {
  return (
    <div className="space-y-4">
      {cables.map((cable, index) => (
        <CableRow key={cable.id} index={index} cable={cable} cables={cables} setCables={setCables} conduitType={conduitType} />
      ))}
    </div>
  );
}