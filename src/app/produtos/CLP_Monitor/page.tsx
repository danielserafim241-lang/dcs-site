"use client";

import React from "react";
import Image from "next/image";
import { ArrowLeft, Home, Wrench, Cpu, Zap, Database, Wifi, Shield, CheckCircle, Download } from "lucide-react";

export default function AutomacaoPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={() => window.history.back()} className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              <span className="text-gray-700 font-medium">Voltar</span>
            </button>
            <a href="/" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors">
              <Home className="h-5 w-5" />
              <span className="text-gray-700 font-medium">Home</span>
            </a>
          </div>
        </div>

        <div className="space-y-6">
          {/* Hero Section */}
          <div className="text-center">
            <Image
              src="/images/produtos/CLP_monitor_app.jpg"
              alt="DCS CLP Monitor - Aplicativo Mobile para CLPs Siemens"
              width={896}
              height={504}
              className="w-full max-w-3xl mx-auto h-auto rounded-2xl mb-6 shadow-xl"
              priority
              sizes="(max-width: 768px) 100vw, 896px"
            />
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">DCS CLP Monitor</h1>
            <p className="text-gray-600 max-w-2xl mx-auto text-justify mb-6">
              Aplicativo para monitoramento de CLPs Siemens pelo celular, com acesso remoto via VPN para supervisão de variáveis e comandos básicos.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-green-100 border border-green-200 rounded-full text-xs text-green-800">Android</span>
              <span className="px-3 py-1 bg-blue-100 border border-blue-200 rounded-full text-xs text-blue-800">iOS</span>
              <span className="px-3 py-1 bg-purple-100 border border-purple-200 rounded-full text-xs text-purple-800">TIA Portal</span>
              <span className="px-3 py-1 bg-orange-100 border border-orange-200 rounded-full text-xs text-orange-800">VPN / 4G</span>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
            {/* Descrição Principal */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Cpu className="h-5 w-5 text-blue-600" />
                Sobre o Produto
              </h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  O <strong className="text-gray-900">DCS CLP Monitor</strong> é um aplicativo mobile (Android/iOS) desenvolvido para permitir que engenheiros, 
                  técnicos e operadores monitorem e comandem CLPs <strong className="text-gray-900">Siemens S7-1200, S7-300 e S7-1500</strong> 
                  diretamente do celular, seja na rede local ou remotamente via internet.
                </p>
                <p>
                  A comunicação ocorre via protocolo <strong className="text-gray-900">S7 (TCP porta 102)</strong> sobre rede local (LAN/Wi-Fi) 
                  ou através de <strong className="text-gray-900">VPN/4G</strong> usando modems comuns (com portas WAN/LAN) ou modems industriais, 
                  sem necessidade de infraestrutura complexa.
                </p>
                <p>
                  Desenvolvido para projetos programados no <strong className="text-gray-900">TIA Portal</strong>, o aplicativo lê diretamente 
                  as variáveis do PLC sem necessidade de programação adicional no CLP.
                </p>
              </div>
            </div>

            {/* Como Conectar */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Wifi className="h-5 w-5 text-cyan-600" />
                Modos de Conexão
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Wifi className="h-5 w-5 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">Rede Local (LAN/Wi-Fi)</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Celular e CLP na mesma rede</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Conexão direta TCP 102 (S7)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Sem necessidade de internet</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Latência mínima</li>
                  </ul>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
                      <Shield className="h-5 w-5 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">Remoto via VPN / 4G</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Modem comum (WAN/LAN) ou industrial</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />VPN segura (WireGuard/OpenVPN)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Acesso de qualquer lugar</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Funciona em 4G/5G</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Funcionalidades */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-amber-600" />
                Funcionalidades do App
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                      <Database className="h-5 w-5 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">Dashboard de Variáveis</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Oscilação em tempo real (gráficos)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Leitura de DBs, MWs, IWs, QWs</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Valores analógicos e contadores</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Atualização configurável (100ms+)</li>
                  </ul>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Zap className="h-5 w-5 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">I/Os Digitais</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Status ON/OFF de Entradas (I)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Status ON/OFF de Saídas (Q)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Memórias (M) e Marcadores</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Visualização por byte/word</li>
                  </ul>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-amber-100 flex items-center justify-center">
                      <Cpu className="h-5 w-5 text-amber-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">Comandos Booleanos</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Set/Reset de memórias (M)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Forçar entradas/saídas</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Comando de bits de controle</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Confirmação visual de execução</li>
                  </ul>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
                      <Shield className="h-5 w-5 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">Compatibilidade</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />S7-1200 (FW 4.0+)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />S7-300 (CP 343-1)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />S7-1500 (todas)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />TIA Portal V13+</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Requisitos */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Wrench className="h-5 w-5 text-orange-600" />
                Requisitos no CLP (TIA Portal)
              </h2>
              <div className="space-y-3">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">1</span>
                    Configurar PUT/GET (Acesso Remoto)
                  </h3>
                  <p className="text-gray-700 text-sm">
                    No hardware do CPU → Propriedades → Proteção → Habilitar "Permitir acesso com PUT/GET" 
                    (necessário para comunicação S7 via TCP 102).
                  </p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">2</span>
                    Configurar IP Fixo no CPU
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Definir endereço IP estático na interface PROFINET do CPU. 
                    Evitar DHCP para garantir conectividade estável.
                  </p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">3</span>
                    Bloco de Dados (DB) Otimizado
                  </h3>
                  <p className="text-gray-700 text-sm">
                    As variáveis a serem monitoradas devem estar em DBs com acesso otimizado desabilitado 
                    (acesso simbólico não suportado via S7 protocol).
                  </p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">4</span>
                    Firewall / Roteamento
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Liberar porta <strong className="text-gray-900">TCP 102</strong> no firewall do CP/CPU. 
                    Para VPN: configurar roteamento entre redes (LAN ↔ VPN).
                  </p>
                </div>
              </div>
            </div>

            {/* Hardware Suportado */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Cpu className="h-5 w-5 text-cyan-600" />
                Modems e Hardware Compatíveis
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Wifi className="h-5 w-5 text-blue-600" />
                    Modem Comum (WAN/LAN)
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Roteadores TP-Link, D-Link, MikroTik</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Porta WAN (internet) + LAN (CLP)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Configurar VPN no roteador (WireGuard/OpenVPN)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Custo baixo, ideal para testes/pilotos</li>
                  </ul>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-purple-600" />
                    Modem Industrial
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Moxa, HMS, Siemens Scalance M, Robustel</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />VPN embarcada (IPsec, OpenVPN, WireGuard)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />4G/5G dual SIM, failover automático</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Certificações industriais (EN 61000, IP30+)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* CTA Final */}
            <div className="pt-4">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-8 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-3">DCS CLP Monitor</h3>
                <p className="text-gray-600 mb-6 max-w-xl mx-auto">
                  Monitoramento de CLPs Siemens na palma da mão. Acesso local ou remoto via VPN/4G.
                  Compatível com S7-1200, S7-300, S7-1500. Android e iOS.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors">
                    <Download className="h-5 w-5 mr-2" />Baixar para Android
                  </button>
                  <button className="px-8 py-3 bg-gray-100 border border-gray-300 text-gray-900 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                    <Download className="h-5 w-5 mr-2" />Baixar para iOS
                  </button>
                </div>
                <p className="text-gray-500 text-sm mt-4">Em breve nas lojas • Cadastre-se para acesso antecipado</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}