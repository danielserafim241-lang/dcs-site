"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  CheckCircle,
  Shield,
  Clock,
  Target,
  Leaf,
  Building2,
  Users,
  Award,
  Zap,
  ShieldCheck,
  ClockIcon,
  Heart,
  Phone,
  Mail,
  Globe,
  ArrowRight,
} from "lucide-react";

// CurrentYear component to avoid hydration mismatch with new Date()
function CurrentYear() {
  const [year, setYear] = React.useState(2026); // Static initial value for SSR
  React.useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return <span>{year}</span>;
}

const values = [
  {
    icon: ClockIcon,
    title: "Comprometimento com Prazos",
    description:
      "Planejamento técnico rigoroso e atuação ágil para garantir que cada etapa do projeto e comissionamento seja entregue dentro do cronograma acordado, respeitando o ritmo produtivo da sua planta.",
    color: "bg-green-500",
  },
  {
    icon: ShieldCheck,
    title: "Segurança em Primeiro Lugar",
    description:
      "Execução pautada pelo cumprimento estrito das normas técnicas e regulamentadoras (como NR-10 e NBR 5410), protegendo pessoas, ativos e a integridade operacional das instalações.",
    color: "bg-yellow-500",
  },
  {
    icon: Award,
    title: "Qualidade e Excelência Técnica",
    description:
      "Atenção aos detalhes em cada montagem, painel e linha de código, entregando soluções robustas, confiáveis e preparadas para operar com máxima disponibilidade.",
    color: "bg-purple-500",
  },
];

const missionItems = [
  {
    icon: Zap,
    title: "Eficiência dos Processos",
    description:
      "Desenvolver e integrar soluções inteligentes em automação e engenharia elétrica que impulsionem a eficiência dos processos produtivos.",
    color: "bg-blue-500",
  },
  {
    icon: Leaf,
    title: "Uso Consciente de Recursos",
    description:
      "Promover o uso consciente de recursos e o respeito ao meio ambiente em todas as soluções entregues.",
    color: "bg-green-500",
  },
  {
    icon: Shield,
    title: "Transição Energética Segura",
    description:
      "Viabilizar a transição para energias renováveis com segurança, confiabilidade e conformidade normativa.",
    color: "bg-purple-500",
  },
];

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#102139] border-b border-border">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2" aria-label="DCS Soluções Industriais - Home">
              <Image
                src="/logo-dcs.png"
                alt="DCS Soluções Industriais"
                width={120}
                height={40}
                className="h-9 w-auto sm:h-10"
                priority
              />
              <div className="hidden sm:block text-left">
                <p className="text-[0.65rem] font-medium text-muted-foreground leading-tight">Soluções Industriais</p>
                <p className="text-[0.65rem] font-medium text-muted-foreground leading-tight">Automação & Tecnologia</p>
                <p className="text-[0.65rem] font-medium text-muted-foreground leading-tight">Elétrica & Infraestrutura</p>
              </div>
            </Link>

            <nav className="hidden md:flex md:items-center md:gap-2" aria-label="Main navigation" suppressHydrationWarning>
              <Link href="/" className="nav-btn-active" aria-current="page">HOME</Link>
              <Link href="/sobre" className="nav-link text-white !text-white">SOBRE</Link>
              <Link href="/#solucoes" className="nav-btn-active">SOLUÇÕES</Link>
              <Link href="/#produtos" className="nav-btn-active">PRODUTOS</Link>
              <Link href="/#ferramentas" className="nav-btn-active">FERRAMENTAS</Link>
              <Link href="/#planos" className="nav-btn-active">PLANOS</Link>
            </nav>
          </div>
        </nav>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 sm:py-32 lg:py-40" aria-labelledby="sobre-hero-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center lg:text-left max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dcs-primary/10 text-dcs-primary text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-dcs-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-dcs-primary"></span>
                </span>
                Sobre a DCS
              </div>
              <h1 id="sobre-hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-3">
                Nossa História
                <br />
                <span className="text-dcs-primary">25+ Anos Dentro da Indústria</span>
              </h1>
              <p className="text-lg sm:text-xl text-black mb-2 max-w-2xl text-justify">
                Quase três décadas atuando na transformação da indústria brasileira com confiabilidade, comprometimento e entrega!
              </p>
            </div>
          </div>
        </section>

        {/* History Section */}
        <section className="pt-20 sm:pt-28 pb-0 bg-muted/30" aria-labelledby="historia-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <h2 id="historia-title" className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                  Nossa História
                </h2>
                <div className="space-y-6 text-lg text-black text-justify">
                  <p>
                    A DCS Soluções Industriais nasceu com o propósito de entregar engenharia de ponta,
                    confiabilidade e alta disponibilidade para o chão de fábrica. Formalizada em 2017 e
                    hoje em plena expansão consolida uma trajetória técnica iniciada há quase três décadas.
                  </p>
                  <p>
                    Nossa base é construída sobre a experiência prática de quem conhece a indústria por dentro:
                    desde 1998, quando o fundador deu seus primeiros passos como ajudante de eletricista,
                    passando pela evolução completa em montagens elétricas, infraestrutura industrial,
                    painéis, projetos, programação avançada de sistemas de automação, engenharia orçamentista e de desenvolvimento.
                  </p>
                  <p>
                    Ao longo dos anos, atuando de forma ágil e dedicada diretamente em diversos clientes
                    industriais, a DCS desenvolveu a capacidade de enxergar o processo de ponta a ponta —
                    da infraestrutura física (leitos, eletrocalhas, QGBTs e CCMs) até a inteligência operacional
                    (CLPs, IHMs, SCADA, redes industriais e soluções IIoT).
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-dcs-primary/10 via-background to-dcs-accent/10 rounded-2xl border border-border p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-dcs-primary mb-2">1998</div>
                    <div className="text-lg text-[#102139]">Início da Jornada</div>
                    <div className="text-4xl font-bold text-dcs-accent mt-8 mb-2">2017</div>
                    <div className="text-lg text-[#102139]">Formalização DCS</div>
                    <div className="text-4xl font-bold text-dcs-primary mt-8 mb-2">25+</div>
                    <div className="text-lg text-[#102139]">Anos de Experiência</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section id="valores" className="pt-20 sm:pt-28 pb-0" aria-labelledby="valores-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 id="valores-title" className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Nossos Valores
              </h2>
              <p className="text-lg text-[#102139] max-w-2xl mx-auto text-justify">
                Pilares que guiam cada decisão, projeto e relacionamento com nossos clientes e parceiros.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="h-full border-border bg-card hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${value.color} text-white mb-3`}>
                      <value.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg font-semibold">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-justify">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section id="missao" className="pt-20 sm:pt-28 pb-0 bg-muted/30" aria-labelledby="missao-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 id="missao-title" className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Nossa Missão
              </h2>
              <p className="text-lg text-[#102139] max-w-2xl mx-auto text-justify">
                Desenvolver e integrar soluções inteligentes em automação e engenharia elétrica que
                impulsionem a eficiência dos processos produtivos, promovendo o uso consciente de recursos,
                o respeito ao meio ambiente e a transição para energias renováveis com segurança e confiabilidade.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {missionItems.map((item, index) => (
                <Card key={index} className="h-full border-border bg-card hover:shadow-lg transition-shadow text-center">
                  <CardHeader>
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${item.color}/10 text-[${item.color.replace('bg-', '')}] mb-3 mx-auto`}>
                      <item.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg font-semibold">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-justify">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#102139] border-t border-border mt-8" role="contentinfo" suppressHydrationWarning>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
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