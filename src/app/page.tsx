"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calculator, Cable, Minus, Flame, Shield, Lightbulb, ArrowRight, CheckCircle, ExternalLink, Users, Award, Layers, Cpu, Building2, Phone, Mail, Globe, Zap, Settings, Minus as MinusIcon, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BannerCarousel } from "@/components/carousel/BannerCarousel";
import { BackgroundParticles } from "@/components/ui/BackgroundParticles";
import { heroBanners } from "@/config/banners";
import { Button } from "@/components/ui/button";

const tools = [
  {
    id: "eletrocalha",
    href: "/dimensionamento/eletrocalha",
    name: "Eletrocalhas e Leitos",
    description: "Ocupação de eletrocalhas perfuradas, teladas e leitos (cable ladder) conforme NBR 5410",
    icon: Calculator,
    color: "bg-blue-500",
    status: "ready" as const,
    buttonText: "DIMENSIONAR ELETROCALHA",
    disabled: false,
  },
  {
    id: "cabo-motor",
    href: "/dimensionamento/cabo-motor",
    name: "Cabos para Motores",
    description: "Dimensionamento de cabos para motores trifásicos e monofásicos com proteção e queda de tensão",
    icon: Cable,
    color: "bg-green-500",
    status: "ready" as const,
    buttonText: "DIMENSIONAR CABO PARA MOTOR",
    disabled: false,
  },
  {
    id: "queda-tensao",
    href: "/dimensionamento/queda-tensao",
    name: "Queda de Tensão",
    description: "Cálculo de queda de tensão em circuitos CA e CC conforme NBR 5410 (Item 6.2.7)",
    icon: MinusIcon,
    color: "bg-orange-500",
    status: "ready" as const,
    buttonText: "CALCULAR QUEDA DE TENSÃO",
    disabled: false,
  },
  {
    id: "curto-circuito",
    href: "/dimensionamento/curto-circuito",
    name: "Curto-Circuito",
    description: "Cálculo de correntes de curto-circuito trifásico, bifásico e fase-terra com verificação térmica (IEC 60909 / NBR 5410)",
    icon: Flame,
    color: "bg-red-500",
    status: "ready" as const,
    buttonText: "CALCULAR CURTO-CIRCUITO",
    disabled: false,
  },
  {
    id: "aterramento",
    href: "/dimensionamento/aterramento",
    name: "Aterramento",
    description: "Dimensionamento de sistemas de aterramento e malha de terra conforme IEEE 80 / NBR 5410",
    icon: Shield,
    color: "bg-purple-500",
    status: "ready" as const,
    buttonText: "DIMENSIONAR ATERRAMENTO",
    disabled: false,
  },
  {
    id: "iluminacao",
    href: "/dimensionamento/iluminacao",
    name: "Iluminação",
    description: "Cálculo de iluminância e quantidade de luminárias conforme NBR 8995-1 / NBR 5410",
    icon: Lightbulb,
    color: "bg-amber-500",
    status: "ready" as const,
    buttonText: "CÁLCULO LUMINOTÉCNICO",
    disabled: false,
  },
  {
    id: "eletroduto",
    href: "/dimensionamento/eletroduto",
    name: "Eletrodutos",
    description: "Ocupação de eletrodutos PVC e Metálicos (rígidos/flexíveis) conforme NBR 5410 / NBR 14758",
    icon: GitBranch,
    color: "bg-orange-600",
    status: "ready" as const,
    buttonText: "DIMENSIONAR ELETRODUTO",
    disabled: false,
  },
] as const;

type ToolStatus = "ready" | "coming";

interface Tool {
  id: string;
  href: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  status: ToolStatus;
  buttonText: string;
  disabled?: boolean;
}

// Styled Link component that looks like a button
const StyledLink = ({ href, children, className = "", ...props }: { href: string; children: React.ReactNode; className?: string }) => (
  <Link href={href} className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${className}`} {...props}>
    {children}
  </Link>
);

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

const features = [
  {
    icon: Shield,
    title: "Software Sob Medida",
    description: "Desenvolvemos soluções personalizadas: automação industrial, sistemas SCADA, IIoT, gestão de energia e softwares de engenharia sob demanda para sua planta.",
  },
  {
    icon: Calculator,
    title: "Cálculos Precisos",
    description: "Desenvolvemos seu projeto ou solução baseados nas normas brasileiras (NBR 5410, NBR 14039, NBR 5419, NR-10, NBR 13570, NBR 16149) e internacionais (IEC 60364, IEC 61439, IEEE 1584, IEC 61850, IEC 62305, NFPA 70/NEC).",
  },
  {
    icon: Users,
    title: "Multi-projeto",
    description: "Gerencie múltiplos projetos, versões de cálculo e histórico completo por cliente.",
  },
  {
    icon: Award,
    title: "Relatórios Profissionais",
    description: "Gere PDFs com sua logomarca, assinatura digital e formatação pronta para entrega ao cliente.",
  },
];

const plans = [
  {
    name: "Gratuito",
    price: "R$ 0",
    period: "/mês",
    description: "",
    features: [
      "3 cálculos por mês",
      "Acesso a todas as calculadoras",
      "Visualização do resultado na tela",
      "Histórico de 7 dias",
      "Suporte via documentação",
    ],
    cta: "EM BREVE",
    variant: "outline" as const,
    popular: false,
    href: "/auth/register",
    disabled: true,
  },
  {
    name: "Profissional",
    price: "Em breve",
    period: "",
    description: "Para engenheiros e empresas ativas",
    features: [
      "Cálculos ilimitados",
      "Relatórios sem marca d'água",
      "Projetos ilimitados",
      "Histórico completo",
      "Exportação PDF/Excel",
      "Suporte prioritário por e-mail",
      "API de integração (básico)",
    ],
    cta: "EM BREVE",
    variant: "default" as const,
    popular: false,
    href: "/checkout/pro",
    disabled: true,
  },
  {
    name: "Enterprise",
    price: "Sob consulta",
    period: "",
    description: "Para grandes projetos",
    features: [
      "Banco de dados com seus projetos",
      "Usuários ilimitados",
      "SSO (SAML/OIDC)",
      "API completa + Webhooks",
      "SLA 99,9%",
      "Treinamento da equipe",
      "Engenharia dedicada ao seu projeto",
      "Customizações sob demanda",
    ],
    cta: "EM BREVE",
    variant: "outline" as const,
    popular: false,
    href: "/contato",
    disabled: true,
  },
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-white font-sans antialiased">
      {/* Header/Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#102139] backdrop-blur-sm border-b border-border h-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex h-16 items-center justify-between" aria-label="Main navigation">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2" aria-label="DCS Soluções Industriais - Home">
              <Image
                src="/logo-dcs.png"
                alt="DCS Soluções Industriais"
                width={120}
                height={40}
                className="h-9 w-auto sm:h-10 object-contain"
                priority
              />
              <div className="hidden sm:block text-left">
                <p className="text-[0.65rem] font-medium text-muted-foreground leading-tight">Soluções Industriais</p>
                <p className="text-[0.65rem] font-medium text-muted-foreground leading-tight">Automação & Tecnologia</p>
                <p className="text-[0.65rem] font-medium text-muted-foreground leading-tight">Elétrica & Infraestrutura</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex md:items-center md:gap-2" aria-label="Main navigation" suppressHydrationWarning>
              <Link href="/" className="nav-btn-active" aria-current="page">HOME</Link>
              <Link href="/sobre" className="nav-btn-active">SOBRE</Link>
              <Link href="#solucoes" className="nav-btn-active">SOLUÇÕES</Link>
              <Link href="#produtos" className="nav-btn-active">PRODUTOS</Link>
              <Link href="#ferramentas" className="nav-btn-active">FERRAMENTAS</Link>
              <Link href="#planos" className="nav-btn-active">PLANOS</Link>
            </nav>


          </nav>
        </div>
      </header>

      <main className="pt-16">
        {/* Hero Section - Full Viewport Carousel */}
        <section className="relative overflow-hidden" aria-labelledby="hero-title" suppressHydrationWarning>
          <BannerCarousel
            banners={heroBanners}
            autoPlay={true}
            autoPlayInterval={6000}
            showArrows={true}
            showDots={true}
            className="w-full rounded-none overflow-hidden"
          />
        </section>

        {/* Soluções Section */}
        <section id="solucoes" className="relative pt-20 sm:pt-28 pb-0 overflow-hidden" aria-labelledby="solucoes-title" suppressHydrationWarning>
          {/* Background Effect - Dark gradient with animated particles */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-dcs-primary/20 via-background to-dcs-accent/20" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--dcs-primary)_0%,_transparent_70%)] opacity-30" />
            <BackgroundParticles />
          </div>
          <div className="relative z-10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16 relative">
              <h2 id="solucoes-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                NOSSAS SOLUÇÕES
              </h2>
              <p className="text-lg text-[#102139] max-w-2xl mx-auto">
                Soluções completas em engenharia elétrica e automação industrial,
                da infraestrutura à inteligência operacional.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto">
              {/* Automação Industrial - Azul */}
              <Link href="/solucoes/automacao" className="group relative h-full">
                <Card className="h-full border-border bg-[#102139] backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardHeader className="flex items-start gap-4">
                    <div className="inline-flex h-24 w-24 items-center justify-center rounded-xl bg-blue-500 text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Cpu className="h-12 w-12" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-semibold text-foreground">Automação Industrial</CardTitle>
                      <CardDescription className="text-muted-foreground text-sm leading-relaxed text-justify">
                        Programação de CLPs, IHMs, Sistemas SCADA e Redes Industriais. Desenvolvemos arquiteturas de controle e supervisão de alta confiabilidade para garantir estabilidade e continuidade operacional. Através da integração precisa entre máquinas e redes industriais, otimizamos o controle de processos, reduzimos o Lead Time produtivo e elevamos os KPIs de disponibilidade e eficiência (OEE), preparando sua planta para operar com máxima performance e menor custo de manutenção.
                      </CardDescription>
                    </div>
                  </CardHeader>
                  </Card>
              </Link>

              {/* Tecnologia - Roxo */}
              <Link href="/solucoes/tecnologia" className="group relative h-full">
                <Card className="h-full border-border bg-[#102139] backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardHeader className="flex items-start gap-4">
                    <div className="inline-flex h-24 w-24 items-center justify-center rounded-xl bg-purple-500 text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Zap className="h-12 w-12" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-semibold text-foreground">Tecnologia</CardTitle>
                      <CardDescription className="text-muted-foreground text-sm leading-relaxed text-justify">
                        Conectividade IIoT, Indústria 4.0, Softwares Sob Medida e Gestão de Energia. Tenha o chão de fábrica na palma da mão com soluções digitais que conectam a operação diretamente à tomada de decisão. Integramos dispositivos IIoT e softwares personalizados às camadas MES, MIS e MOS para monitoramento de produção em tempo real. Com nossos sistemas de gerenciamento de energia e análise de KPIs, sua empresa identifica gargalos, reduz desperdícios e diminui significativamente o Opex operacional.
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </Link>

              {/* Engenharia Elétrica - Verde */}
              <Link href="/solucoes/eletrica" className="group relative h-full">
                <Card className="h-full border-border bg-[#102139] backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardHeader className="flex items-start gap-4">
                    <div className="inline-flex h-24 w-24 items-center justify-center rounded-xl bg-green-500 text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Zap className="h-12 w-12" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-semibold text-foreground">Engenharia Elétrica</CardTitle>
                      <CardDescription className="text-muted-foreground text-sm leading-relaxed text-justify">
                        Projetos Elétricos, Painéis CCMs, QGBTs, Aterramento e SPDA. Elaboramos projetos elétricos completos em estrita conformidade com as normas técnicas vigentes (NBR 5410, NBR 14039 e NBR 5419). Dimensionamos painéis CCMs, QGBTs, sistemas de aterramento e SPDA com foco na segurança patrimonial e operacional, otimizando o Capex por meio de especificações assertivas que evitam retrabalhos e garantem longevidade às instalações.
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </Link>

              {/* Consultoria - Rosa */}
              <Link href="/solucoes/consultoria" className="group relative h-full">
                <Card className="h-full border-border bg-[#102139] backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardHeader className="flex items-start gap-4">
                    <div className="inline-flex h-24 w-24 items-center justify-center rounded-xl bg-pink-500 text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Users className="h-12 w-12" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-semibold text-foreground">Consultoria</CardTitle>
                      <CardDescription className="text-muted-foreground text-sm leading-relaxed text-justify">
                        Desenvolvimento de Soluções Específicas e Transformação Digital. Apoiamos sua indústria na jornada de modernização com diagnósticos técnicos e planos diretores sob medida. Estruturamos a integração entre o chão de fábrica e a gestão corporativa (MES, MIS e MOS), definindo arquiteturas escaláveis que equilibram o retorno sobre investimento com a redução contínua de custos operacionais e a melhoria real dos KPIs estratégicos do negócio.
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </Link>

              {/* Infraestrutura - Laranja */}
              <Link href="/solucoes/infraestrutura" className="group relative h-full">
                <Card className="h-full border-border bg-[#102139] backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardHeader className="flex items-start gap-4">
                    <div className="inline-flex h-24 w-24 items-center justify-center rounded-xl bg-orange-500 text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Building2 className="h-12 w-12" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-semibold text-foreground">Infraestrutura</CardTitle>
                      <CardDescription className="text-muted-foreground text-sm leading-relaxed text-justify">
                        Integração Completa: Montagens Elétricas, Painéis, Infraestrutura e Comissionamento. Atuamos como integradora completa para viabilizar sua planta do início ao fim. Executamos desde a montagem de infraestrutura elétrica industrial (leitos, eletrocalhas, eletrodutos e lançamentos de cabos de potência e rede) até a montagem e interligação de painéis CCMs, QGBTs e remotas, finalizando com testes, comissionamento e startup. Essa gestão unificada reduz o Lead Time de implantação, evita conflitos entre fornecedores, protege o orçamento da obra e garante máxima confiabilidade operacional.
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            </div>
          </div>
        </div>
        </section>

        {/* Produtos Section */}
        <section id="produtos" className="pt-20 sm:pt-28 pb-0" aria-labelledby="produtos-title" suppressHydrationWarning>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 id="produtos-title" className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                NOSSOS PRODUTOS
              </h2>
              <p className="text-lg text-[#102139] max-w-2xl mx-auto">
                Produtos de software e hardware para automação, elétrica e instrumentação industrial.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto">
              {/* CLP Monitor - Banner */}
              <Link href="/produtos/CLP_Monitor" className="group relative block">
                <div className="relative overflow-hidden rounded-2xl bg-[#102139] border border-border hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                  <Image
                    src="/images/produtos/CLP_monitor_app.jpg"
                    alt="DCS CLP Monitor - Aplicativo Mobile para CLPs Siemens"
                    width={896}
                    height={504}
                    className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                    priority
                    sizes="(max-width: 768px) 100vw, 896px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102139]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold text-white mb-1">DCS CLP Monitor</h3>
                    <p className="text-white/80 text-sm leading-relaxed">
                      Aplicativo mobile para monitoramento e comando de CLPs Siemens S7-1200/300/1500 via celular.
                    </p>
                  </div>
                </div>
              </Link>

              {/* Dmenx - Banner */}
              <Link href="/produtos/Dmenx" className="group relative block">
                <div className="relative overflow-hidden rounded-2xl bg-[#102139] border border-border hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                  <Image
                    src="/images/produtos/Dmenx.jpg"
                    alt="Dmenx - Instrumentação e Sensores Industriais"
                    width={896}
                    height={504}
                    className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 896px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102139]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold text-white mb-1">Dmenx</h3>
                    <p className="text-white/80 text-sm leading-relaxed">
                      Instrumentação e Sensores: pressão, nível, vazão, temperatura. HART, Modbus, Profibus, IO-Link, Ex.
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Tools Section */}
        <section id="ferramentas" className="pt-20 sm:pt-28 pb-0 bg-muted/30" aria-labelledby="tools-title" suppressHydrationWarning>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <h2 id="tools-title" className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-center">
                Ferramentas de Dimensionamento
              </h2>
              <div className="flex items-start gap-4 max-w-4xl mx-auto">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-blue-500 text-white flex-shrink-0">
                  <Calculator className="h-8 w-8" />
                </div>
                <p className="text-lg text-[#102139] leading-relaxed text-justify pt-1">
                  Calculadoras especializadas para apoiar as principais demandas de projetos elétricos industriais. Realize o dimensionamento de cabos elétricos, proteção de circuitos e motores, queda de tensão, eletrocalhas, leitos, eletrodutos e muito mais.
                </p>
                <p className="text-lg text-[#102139] leading-relaxed text-justify pt-2">
                  Cada ferramenta exibe o passo a passo técnico e o memorial de cálculo diretamente na tela (em breve, também estará disponível a exportação completa de relatórios técnicos).
                </p>
                <p className="text-sm text-amber-400 leading-relaxed text-justify pt-2">
                  <strong>Nota de Responsabilidade:</strong> Estas ferramentas têm caráter estritamente orientativo e de apoio técnico. Os resultados apresentados não substituem a análise, validação e emissão de Anotação de Responsabilidade Técnica (ART) por um profissional legalmente habilitado, não cabendo à empresa responsabilidade sobre a execução ou aplicação final dos projetos.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools.map((tool) => {
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className={cn(
                      "group relative h-full flex flex-col",
                      tool.disabled && "opacity-60 cursor-not-allowed"
                    )}
                  >
                    <Card className="h-full flex flex-col border-border bg-[#102139] backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                      <CardHeader className="pb-3">
                        <div className={`inline-flex h-24 w-24 items-center justify-center rounded-xl ${tool.color} text-white mb-3 group-hover:scale-110 transition-transform`}>
                          <tool.icon className="h-12 w-12" />
                        </div>
                        <CardTitle className="text-xl font-semibold text-white">{tool.name}</CardTitle>
                        <CardDescription className="text-muted-foreground">{tool.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col justify-between pt-0">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-dcs-accent" />
                          <span>NBR 5410</span>
                          <Separator orientation="vertical" className="h-4" />
                          <CheckCircle className="h-4 w-4 text-dcs-accent" />
                          <span>PDF</span>
                        </div>
                        {!tool.disabled && (
                          <div className="mt-4 pt-4 border-t border-border">
                            <div className="w-full justify-between bg-dcs-primary hover:bg-dcs-primary-dark text-white inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-colors">
                              <span>{tool.buttonText}</span>
                              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </div>
                          </div>
                        )}
                        {tool.disabled && (
                          <div className="mt-4 pt-4 border-t border-border">
                            <div className="w-full justify-between bg-muted text-muted-foreground inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-medium" style={{ cursor: "not-allowed" }}>
                              <span>Em desenvolvimento</span>
                              <span className="text-xs bg-background px-2 py-0.5 rounded">Breve</span>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="recursos" className="pt-20 sm:pt-28 pb-0" aria-labelledby="features-title" suppressHydrationWarning>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Image
                src="/images/por-que-escolher-dcs.jpg"
                alt="Por que escolher a DCS - Engenharia Elétrica Industrial"
                width={1120}
                height={350}
                className="w-full max-w-4xl h-auto rounded-2xl shadow-lg mx-auto"
                priority
                sizes="(max-width: 768px) 100vw, 896px"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="h-full border-border bg-[#102139] backdrop-blur-sm hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className={`inline-flex h-24 w-24 items-center justify-center rounded-xl mb-3 ${
                      index === 0 
                        ? "bg-gradient-to-br from-yellow-500 to-yellow-700 text-white shadow-lg shadow-yellow-500/30" 
                        : index === 1
                        ? "bg-gradient-to-br from-pink-500 to-pink-700 text-white shadow-lg shadow-pink-500/30"
                        : index === 2
                        ? "bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-500/30"
                        : index === 3
                        ? "bg-gradient-to-br from-purple-500 to-purple-700 text-white shadow-lg shadow-purple-500/30"
                        : "bg-dcs-primary/10 text-dcs-primary"
                    }`}>
                      <feature.icon className="h-12 w-12" />
                    </div>
                    <CardTitle className="text-lg font-semibold">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-justify">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="planos" className="pt-20 sm:pt-28 pb-0 bg-muted/30" aria-labelledby="pricing-title" suppressHydrationWarning>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 id="pricing-title" className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Planos de assinatura
              </h2>
              <p className="text-lg text-[#102139] max-w-2xl mx-auto leading-relaxed">
                Em breve, novos planos para você gerar relatórios técnicos com facilidade.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {plans.map((plan, index) => (
                <Card
                  key={index}
                  className={`relative h-full flex flex-col ${plan.popular ? "border-dcs-accent shadow-lg shadow-dcs-accent/10" : "border-border"}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-dcs-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                        Mais Popular
                      </span>
                    </div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-white text-xl font-semibold">{plan.name}</CardTitle>
                    <CardDescription className="text-white">{plan.description}</CardDescription>
                    <div className="mt-4">
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-white text-4xl font-bold">{plan.price}</span>
                        <span className="text-white">{plan.period}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <ul className="space-y-3 mb-6 flex-1">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm">
                          <CheckCircle className="h-5 w-5 text-dcs-accent flex-shrink-0 mt-0.5" />
                          <span className="text-white">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {plan.disabled ? (
                      <button
                        className={`w-full ${String(plan.variant) === "default" ? "btn-teal-pill" : "btn-teal-pill-outline"} opacity-50 cursor-not-allowed`}
                        disabled
                      >
                        {plan.cta}
                      </button>
                    ) : (
                      <Link
                        href={plan.href}
                        className={`w-full ${String(plan.variant) === "default" ? "btn-teal-pill" : "btn-teal-pill-outline"}`}
                      >
                        {plan.cta}
                      </Link>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <p className="text-center text-sm text-[#1A1A2E] mt-8">
              Todos os planos incluem acesso a todas as calculadoras. Cancele quando quiser.
              <br />
              <Link href="/termos" className="text-dcs-primary hover:underline ml-1">Termos de uso</Link>
              {" • "}
              <Link href="/privacidade" className="text-dcs-primary hover:underline">Política de privacidade</Link>
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1A1A2E] border-t border-border" role="contentinfo" suppressHydrationWarning>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <Link href="/" className="flex items-start gap-3 mb-4" aria-label="DCS Soluções Industriais - Home">
                <Image
                  src="/logo-dcs.png"
                  alt="DCS Soluções Industriais"
                  width={140}
                  height={46}
                  className="h-10 w-auto object-contain"
                  priority
                />
                <div className="pt-1 whitespace-nowrap">
                  <p className="text-[0.65rem] font-medium text-muted-foreground leading-tight">Soluções Industriais</p>
                  <p className="text-[0.65rem] font-medium text-muted-foreground leading-tight">Automação & Tecnologia</p>
                  <p className="text-[0.65rem] font-medium text-muted-foreground leading-tight">Elétrica & Infraestrutura</p>
                </div>
              </Link>
              <p className="text-muted-foreground text-sm max-w-xs mb-6">
                A plataforma completa para o desenvolvimento da solução ideal para sua indústria!
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="text-muted-foreground hover:text-dcs-accent transition-colors" aria-label="LinkedIn">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227.792 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="#" className="text-muted-foreground hover:text-dcs-accent transition-colors" aria-label="GitHub">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                </a>
                <a href="#" className="text-muted-foreground hover:text-dcs-accent transition-colors" aria-label="YouTube">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
              </div>
            </div>

            <div className="ml-6 lg:ml-10">
              <h3 className="font-semibold text-white mb-4">Ferramentas</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/dimensionamento/eletrocalha" className="hover:text-dcs-accent transition-colors">Eletrocalha</Link></li>
                <li><Link href="/dimensionamento/eletroduto" className="hover:text-dcs-accent transition-colors">Eletrodutos</Link></li>
                <li><Link href="/dimensionamento/cabo-motor" className="hover:text-dcs-accent transition-colors">Cabo de Motor</Link></li>
                <li><Link href="/dimensionamento/queda-tensao" className="hover:text-dcs-accent transition-colors">Queda de Tensão</Link></li>
                <li><Link href="/dimensionamento/curto-circuito" className="hover:text-dcs-accent transition-colors">Curto-Circuito</Link></li>
                <li><Link href="/dimensionamento/aterramento" className="hover:text-dcs-accent transition-colors">Aterramento</Link></li>
                <li><Link href="/dimensionamento/iluminacao" className="hover:text-dcs-accent transition-colors">Iluminação</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Empresa</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#top" className="hover:text-dcs-accent transition-colors cursor-pointer">Home</a></li>
                <li><Link href="/sobre" className="hover:text-dcs-accent transition-colors">Sobre Nós</Link></li>
                <li><Link href="#solucoes" className="hover:text-dcs-accent transition-colors">Soluções</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Contato</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-dcs-accent flex-shrink-0" />
                  <a href="https://wa.me/5519998441617" target="_blank" rel="noopener noreferrer" className="hover:text-dcs-accent transition-colors">
                    +55 (19) 99844-1617
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-dcs-accent flex-shrink-0" />
                  <a href="mailto:contato@dcsautomacaoeeletrica.com.br" className="hover:text-dcs-accent transition-colors">
                    contato@dcsautomacaoeeletrica.com.br
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-dcs-accent flex-shrink-0" />
                  <a href="https://www.dcssolucoesindustriais.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-dcs-accent transition-colors">
                    www.dcssolucoesindustriais.com.br
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © <CurrentYear /> DCS Soluções Industriais. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Feito com Next.js 15, Tailwind CSS v4 e shadcn/ui</span>
              <span className="text-dcs-accent">♥</span>
              <span>por engenheiros</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// CurrentYear component to avoid hydration mismatch with new Date()
function CurrentYear() {
  const [year, setYear] = React.useState(2026); // Static initial value for SSR
  React.useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return <span>{year}</span>;
}