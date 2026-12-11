"use client";

import React, { useState } from "react";
import { Calculator, ArrowLeft, Home, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  calculateConduitFill,
  CABLE_TYPES,
  CONDUIT_TYPES,
  type CableInput,
  type ConduitCalculationOutput,
  type StandardCable,
  type StandardCableGroup,
} from "@/lib/calculators/conduitCalculator";
import { QuickAddCables, standardCables } from "@/components/eletrocalha/QuickAddCables";
import { EletrodutoForm } from "@/components/eletroduto/EletrodutoForm";
import { EletrodutoResults } from "@/components/eletroduto/EletrodutoResults";

export default function EletrodutoPage() {
  const [cables, setCables] = useState<CableInput[]>([
    { id: "1", quantity: 1, diameter: 0, area: 0, type: "power", tag: "" },
  ]);
  const [conduitType, setConduitType] = useState<"pvc_rigid" | "pvc_flex" | "metal_rigid" | "metal_flex">("pvc_rigid");
  const [installationType, setInstallationType] = useState<"surface" | "embedded" | "aerial">("surface");
  const [result, setResult] = useState<ConduitCalculationOutput | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleCableChange = (index: number, field: keyof CableInput, value: string | number) => {
    const newCables = [...cables];
    if (field === "tag" || field === "area") {
      newCables[index] = { ...newCables[index], [field]: value as string | number };
    } else {
      newCables[index] = { ...newCables[index], [field]: Number(value) };
    }
    setCables(newCables);
  };

  const handleAddStandardCable = (type: string, cable: StandardCable, group: StandardCableGroup) => {
    const cableType = type as "power" | "control" | "data";
    const existing = cables.find((c) => c.type === cableType && c.diameter === cable.diametroExterno);
    const sourceInfo = `${group.label} (${group.fabricante} - ${group.pagina})`;
    if (existing) {
      setCables(cables.map((c) => c.type === cableType && c.diameter === cable.diametroExterno ? { ...c, quantity: c.quantity + 1, source: sourceInfo } : c));
    } else {
      setCables([...cables, { id: Date.now().toString(), quantity: 1, diameter: cable.diametroExterno, area: cable.areaConfig || cable.bitola, type: cableType, tag: "", source: sourceInfo }]);
    }
  };

  const handleCalculate = () => {
    const res = calculateConduitFill({
      cables: cables.map((c) => ({ quantity: c.quantity, diameter: c.diameter, type: c.type })),
      conduitType,
      installationType,
    });
    setResult(res);
    setShowResults(true);
  };

  const handleNewSimulation = () => {
    setShowResults(false);
    setResult(null);
  };

  const isCalculateDisabled = cables.length === 0 || cables.some(c => c.diameter <= 0);

  return (
    <div className="min-h-screen bg-background dark">
      <div className="max-w-4xl mx-0 ml-4 sm:ml-6 lg:ml-8">
        <div className="mb-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={() => window.history.back()} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              <span className="text-white font-medium">Voltar</span>
            </button>
            <a href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <Home className="h-5 w-5" />
              <span className="text-white font-medium">Home</span>
            </a>
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-center mb-1">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-0.5">Dimensionamento de Eletrodutos</h1>
            <p className="text-white/70 max-w-2xl mx-auto text-justify">
              Cálculo de ocupação de eletrodutos PVC e Metálicos (rígidos/flexíveis) conforme NBR 5410 / NBR 14758. Limites: 1 cabo 53%, 2 cabos 31%, 3+ cabos 40%.
            </p>
          </div>

          <EletrodutoForm
            cables={cables}
            setCables={setCables}
            conduitType={conduitType}
            setConduitType={setConduitType}
            installationType={installationType}
            setInstallationType={setInstallationType}
            onAddStandardCable={handleAddStandardCable}
            onCalculate={handleCalculate}
            disabled={isCalculateDisabled}
          />

          {showResults && result && (
            <EletrodutoResults result={result} onNewSimulation={handleNewSimulation} />
          )}
        </div>
      </div>
    </div>
  );
}