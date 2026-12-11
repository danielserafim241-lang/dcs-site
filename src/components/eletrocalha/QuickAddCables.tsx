"use client";

import React from "react";
import { StandardCable, StandardCableGroup, CableInput } from "@/lib/calculators/trayCalculator";
import { standardCables } from "@/lib/calculators/standardCables";

interface QuickAddCablesProps {
  cables: CableInput[];
  onAddCable: (type: string, cable: StandardCable, group: StandardCableGroup) => void;
}

function CableButton({ type, cable, group, onAddCable }: { type: string; cable: StandardCable; group: StandardCableGroup; onAddCable: (type: string, cable: StandardCable, group: StandardCableGroup) => void }) {
  const title = `Config: ${cable.config} | Bitola: ${cable.bitola} mm² | Ø ext: ${cable.diametroExterno} mm | ${group.fabricante}`;
  return (
    <button
      key={`${type}-${group.label}-${cable.config}-${cable.bitola}`}
      onClick={() => onAddCable(type, cable, group)}
      className="px-3 py-1.5 text-sm bg-[#1e2a4a] border border-border rounded-lg text-white/80 hover:bg-dcs-primary/20 hover:text-white hover:border-dcs-accent transition-all"
      title={title}
    >
      {cable.config} {cable.nome}
    </button>
  );
}

function CableGroup({ type, group, onAddCable }: { type: string; group: StandardCableGroup; onAddCable: (type: string, cable: StandardCable, group: StandardCableGroup) => void }) {
  return (
    <div key={group.label} className="mb-4">
      <label className="block text-sm font-medium text-white/80 mb-2">
        {group.label} <span className="text-xs text-white/50 ml-2">({group.fabricante} - {group.pagina})</span>
      </label>
      <div className="flex flex-wrap gap-2">
        {group.cables.map((cable: StandardCable) => (
          <CableButton type={type} cable={cable} group={group} onAddCable={onAddCable} />
        ))}
      </div>
    </div>
  );
}

function CableTypeSection({ type, groups, onAddCable }: { type: string; groups: StandardCableGroup[]; onAddCable: (type: string, cable: StandardCable, group: StandardCableGroup) => void }) {
  return (
    <div key={type} className="mb-4">
      {groups.map((group) => (
        <CableGroup type={type} group={group} onAddCable={onAddCable} />
      ))}
    </div>
  );
}

export function QuickAddCables({ cables, onAddCable }: QuickAddCablesProps) {
  const entries = Object.entries(standardCables) as [string, StandardCableGroup[]][];

  return (
    <div className="pt-4 border-t border-border">
      <h4 className="font-medium text-white mb-2">Adição Rápida (Catálogos Prysmian / Cobrecom / Belden)</h4>
      <p className="text-xs text-amber-400 mb-4">Valores apenas para referência. Para informações técnicas completas, consulte o catálogo dos fabricantes.</p>
      <div className="space-y-4">
        {entries.map(([type, groups]) => (
          <CableTypeSection type={type} groups={groups} onAddCable={onAddCable} />
        ))}
      </div>
    </div>
  );
}

export { standardCables };