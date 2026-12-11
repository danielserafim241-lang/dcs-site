"use client";

import React from "react";
import { CableInput, translateCableType } from "@/lib/calculators/trayCalculator";
import { CABLE_TYPES } from "@/lib/calculators/trayCalculator";

interface CableInputRowsProps {
  cables: CableInput[];
  setCables: React.Dispatch<React.SetStateAction<CableInput[]>>;
  trayType: string;
}

export function CableInputRows({ cables, setCables, trayType }: CableInputRowsProps) {
  const handleCableChange = (index: number, field: keyof CableInput, value: string | number) => {
    const newCables = [...cables];
    if (field === "tag" || field === "area") {
      newCables[index] = { ...newCables[index], [field]: value as string | number };
    } else {
      newCables[index] = { ...newCables[index], [field]: Number(value) };
    }
    setCables(newCables);
  };

  const removeCable = (index: number) => {
    if (cables.length <= 1) return;
    const newCables = cables.filter((_, i) => i !== index);
    setCables(newCables);
  };

  return (
    <div className="space-y-4">
      {cables.map((cable, index) => (
        <div key={cable.id} className="bg-[#1e2a4a]/90 border border-border rounded-xl p-4 space-y-4 transition-all">
          <div className="flex items-center justify-between">
            <span className="font-medium text-white">{cable.source ? cable.source : `Cabo #${index + 1}`}</span>
            {cables.length > 1 && (
              <button onClick={() => { const newCables = cables.filter((_, i) => i !== index); setCables(newCables); }} className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors" aria-label="Remover cabo">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Tipo</label>
              <select value={cables[index].type} onChange={(e) => { const newCables = [...cables]; newCables[index] = { ...cables[index], type: e.target.value as any }; setCables(newCables); }} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-muted-foreground focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors">
                {CABLE_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label} ({t.maxFill}%)</option>)}
              </select>
              <p className="text-xs text-white/50 mt-1">Limite: {CABLE_TYPES.find(t => t.value === cables[index].type)?.maxFill}%</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Tag do Cabo</label>
              <input type="text" value={cables[index].tag || ""} onChange={(e) => { const newCables = [...cables]; newCables[index] = { ...cables[index], tag: e.target.value }; setCables(newCables); }} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-muted-foreground focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors" placeholder="Ex: C-001, F1, M-10" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Quantidade</label>
              <input type="number" min="1" value={cables[index].quantity} onChange={(e) => { const newCables = [...cables]; newCables[index] = { ...cables[index], quantity: Number(e.target.value) }; setCables(newCables); }} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-muted-foreground focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Diâmetro Externo (mm)</label>
              <input type="number" step="0.1" min="0.1" value={cables[index].diameter} onChange={(e) => { const newCables = [...cables]; newCables[index] = { ...cables[index], diameter: Number(e.target.value) }; setCables(newCables); }} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-muted-foreground focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors" placeholder="Ex: 12.5" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Área - Bitola (mm²)</label>
              <input type={typeof cables[index].area === 'string' ? "text" : "number"} step={typeof cables[index].area === 'string' ? undefined : "0.01"} min={typeof cables[index].area === 'string' ? undefined : "0"} value={cables[index].area} onChange={(e) => { const newCables = [...cables]; newCables[index] = { ...cables[index], area: e.target.value }; setCables(newCables); }} className="w-full px-3 py-2 bg-white border border-border rounded-lg text-gray-900 placeholder:text-muted-foreground focus:ring-2 focus:ring-dcs-accent focus:border-transparent transition-colors" placeholder={typeof cables[index].area === 'string' ? "Preenchido automaticamente" : "Opcional (mm²)"} readOnly={typeof cables[index].area === 'string'} />
              <p className="text-xs text-amber-400 mt-1">{typeof cables[index].area === 'string' ? "Preenchido automaticamente (configuração multipolar)" : "Área - Bitola não obrigatório informar!"}</p>
            </div>
          </div>

          {cables.length > 1 && <button onClick={() => { const newCables = cables.filter((_, i) => i !== index); setCables(newCables); }} className="text-sm text-dcs-accent hover:text-dcs-accent/80 font-medium">Remover este cabo</button>}
        </div>
      ))}
    </div>
  );
}