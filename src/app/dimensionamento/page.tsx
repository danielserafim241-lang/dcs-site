"use client";

import React from "react";
import Link from "next/link";
import { Calculator, Cable, Minus, Flame, Shield, Lightbulb, ArrowRight, CheckCircle, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const tools = [
  {
    href: "/dimensionamento/eletrocalha",
    label: "Eletrocalhas e Leitos",
    description: "Ocupação de eletrocalhas perfuradas, teladas e leitos (cable ladder) conforme NBR 5410",
    icon: Calculator,
    color: "bg-blue-500",
    status: "ready" as const,
    buttonText: "DIMENSIONAR ELETROCALHA",
  },
  {
    href: "/dimensionamento/cabo-motor",
    label: "Cabos para Motores",
    description: "Dimensionamento de cabos para motores trifásicos e monofásicos com proteção e queda de tensão",
    icon: Cable,
    color: "bg-green-500",
    status: "ready" as const,
    buttonText: "DIMENSIONAR CABO PARA MOTOR",
  },
  {
    href: "/dimensionamento/queda-tensao",
    label: "Queda de Tensão",
    description: "Cálculo de queda de tensão em circuitos CA e CC conforme NBR 5410 (Item 6.2.7)",
    icon: Minus,
    color: "bg-orange-500",
    status: "ready" as const,
    buttonText: "CALCULAR QUEDA DE TENSÃO",
  },
  {
    href: "/dimensionamento/curto-circuito",
    label: "Curto-Circuito",
    description: "Cálculo de correntes de curto-circuito trifásico, bifásico e fase-terra com verificação térmica (IEC 60909 / NBR 5410)",
    icon: Flame,
    color: "bg-red-500",
    status: "ready" as const,
    buttonText: "CALCULAR CURTO-CIRCUITO",
  },
  {
    href: "/dimensionamento/aterramento",
    label: "Aterramento",
    description: "Dimensionamento de sistemas de aterramento e malha de terra conforme IEEE 80 / NBR 5410",
    icon: Shield,
    color: "bg-purple-500",
    status: "ready" as const,
    buttonText: "DIMENSIONAR ATERRAMENTO",
  },
  {
    href: "/dimensionamento/iluminacao",
    label: "Iluminação",
    description: "Cálculo de iluminância e quantidade de luminárias para ambientes industriais",
    icon: Lightbulb,
    color: "bg-amber-500",
    status: "coming" as const,
    buttonText: "DIMENSIONAMENTO DE ILUMINAÇÃO",
  },
] as const;

type ToolStatus = "ready" | "coming";

function StatusBadge({ status }: { status: ToolStatus }) {
  if (status === "ready") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-500">
        <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
        Disponível
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/20 text-amber-500">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
      Em breve
    </span>
  );
}

export default function DimensionamentoPage() {
  return (
    <div className="min-h-screen bg-background dark font-sans antialiased">
      {/* Header with Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#102139] border-b border-border h-16">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo + Title */}
            <div className="flex items-center gap-4">
              <Link href="/dimensionamento" className="flex items-center gap-2" aria-label="Dimensionamento - Home">
                <Calculator className="h-8 w-8 text-white" />
                <div className="hidden sm:block text-left">
                  <p className="text-white font-semibold text-sm leading-tight">Dimensionamento</p>
                  <p className="text-white/60 text-[0.65rem] leading-tight">Ferramentas de Cálculo</p>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex lg:items-center lg:gap-2" aria-label="Ferramentas de dimensionamento">
              <Link
                href="/dimensionamento/eletrocalha"
                className="nav-btn-active"
              >
                Eletrocalha
              </Link>
              <Link
                href="/dimensionamento/cabo-motor"
                className="nav-btn-active"
              >
                Cabo de Motor
              </Link>
              <Link
                href="/dimensionamento/queda-tensao"
                className="nav-btn-active"
              >
                Queda de Tensão
              </Link>
              <Link
                href="/dimensionamento/curto-circuito"
                className="nav-btn-active"
              >
                Curto-Circuito
              </Link>
              <Link
                href="/dimensionamento/aterramento"
                className="nav-btn-active"
              >
                Aterramento
              </Link>
              <Link
                href="/dimensionamento/iluminacao"
                className="nav-btn-active"
              >
                Iluminação
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="pt-16">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dcs-primary/10 text-dcs-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-dcs-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-dcs-primary" />
              </span>
              Módulo de Dimensionamento
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Ferramentas de Dimensionamento
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-justify">
              Seis calculadoras especializadas para atender todas as necessidades de projetos elétricos industriais.
              Cada ferramenta gera relatórios técnicos completos com memorial de cálculo.
            </p>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => {
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className={cn(
                    "group relative h-full flex flex-col",
                    tool.status === "coming" && "opacity-60 cursor-not-allowed"
                  )}
                >
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-card to-card/50 border border-border">
                    <div className="absolute inset-0 bg-gradient-to-br from-dcs-primary/5 via-transparent to-dcs-accent/5" />
                    <div className="relative h-full flex flex-col">
                      <div className="absolute top-4 left-4 z-10">
                        <StatusBadge status={tool.status} />
                      </div>
                      <div className="relative z-10 p-6 flex flex-col h-full">
                        <div className={`inline-flex h-20 w-20 items-center justify-center rounded-xl ${tool.color} mb-4`}>
                          <tool.icon className="h-10 w-10 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">{tool.label}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed flex-1">{tool.description}</p>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-card/90 to-transparent p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground">
                            {tool.status === "ready" ? "Acessar ferramenta" : "Em desenvolvimento"}
                          </span>
                          <div className={cn(
                            "inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                            "bg-white/10 text-white hover:bg-white/20"
                          )}>
                            {tool.buttonText}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Mais ferramentas em desenvolvimento. Todas baseadas nas normas NBR 5410, NR-10 e normas internacionais.
            </p>
            <Link
              href="/dimensionamento/eletrocalha"
              className="inline-flex items-center gap-2 bg-dcs-primary hover:bg-dcs-primary-dark text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Começar com Eletrocalhas e Leitos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}