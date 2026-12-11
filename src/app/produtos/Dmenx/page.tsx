"use client";

import React from "react";
import Image from "next/image";
import { ArrowLeft, Home, Wrench, Zap, Database, CheckCircle, FileText, BarChart3, Monitor, Save, Shield, Printer, HelpCircle } from "lucide-react";

export default function DmenxPage() {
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
              src="/images/produtos/Apresenta_Dmenx.png"
              alt="Dmenx - Orçamento e Dimensionamento de Obras"
              width={896}
              height={504}
              className="w-full max-w-3xl mx-auto h-auto rounded-2xl mb-6 shadow-xl"
              priority
              sizes="(max-width: 768px) 100vw, 896px"
            />
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Dmenx — Orçamento e Dimensionamento de Obras</h1>
            <p className="text-gray-600 max-w-2xl mx-auto text-justify mb-6">
              Do escopo ao valor de venda: planeje, custeie, acompanhe e apresente seus projetos em um único software.
            </p>
            <p className="text-gray-600 max-w-2xl mx-auto text-justify mb-6">
              O Dmenx é um aplicativo Windows para engenheiros, projetistas e empreiteiros que precisam transformar escopo, prazo e recursos em um orçamento confiável — com cálculos transparentes, visuais claros e relatórios prontos para o cliente.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-blue-100 border border-blue-200 rounded-full text-xs text-blue-800">Windows</span>
              <span className="px-3 py-1 bg-green-100 border border-green-200 rounded-full text-xs text-green-800">SQLite Local</span>
              <span className="px-3 py-1 bg-purple-100 border border-purple-200 rounded-full text-xs text-purple-800">PDF/Word/Excel</span>
              <span className="px-3 py-1 bg-amber-100 border border-amber-200 rounded-full text-xs text-amber-800">Gantt/Histograma</span>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
            {/* Um fluxo completo */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Wrench className="h-5 w-5 text-blue-600" />
                Um fluxo completo, do início ao fechamento
              </h2>
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">Etapa 1</span>
                    Inicialização
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Abra, crie ou retome um orçamento; navegue pelas etapas concluídas a qualquer momento.
                  </p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">Etapa 2</span>
                    Dados da Obra
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Origem, local, cliente, TAG, projeto/obra, distância (km ida e volta) e upload do logotipo da empresa.
                  </p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">Etapa 3</span>
                    Prazos
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Data de início e fim, com apuração automática de dias corridos, dias úteis e fins de semana — sem feriados.
                  </p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">Etapa 4</span>
                    Montar Planta
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Setores e atividades com disciplina, equipe, mão de obra, equipamentos, alimentação, trabalho em fim de semana e percentuais de hora extra. 
                    Atividades em rascunho podem ser clicadas e corrigidas; setores salvos podem ser editados, recriados ou excluídos.
                  </p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">Etapa 5</span>
                    Logística
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Visitas avulsas e periódicas, passagens, deslocamento obra-moradia e fretes, com veículo, combustível e pedágio definidos por item.
                  </p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">Etapa 6</span>
                    Moradia
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Casa (aluguel mensal) e quartos (valor por dia) a partir da média de pessoas/dia da obra, com alertas quando a capacidade não atende.
                  </p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    Fechamento
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Consolidação por rubrica, despesas indiretas, lucro, impostos, ISS/INSS retidos, valor de venda, margem bruta e mark-up — e geração do relatório final.
                  </p>
                </div>
              </div>
            </div>

            {/* Cadastros sob seu controle */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Database className="h-5 w-5 text-purple-600" />
                Cadastros sob seu controle
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    Custos e Itens
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Categorias e itens de custo editáveis</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Catálogo de veículos com capacidade, km/litro e custo por km</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Disciplinas, combustíveis e pedágios por tipo</li>
                  </ul>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-amber-600" />
                    Parâmetros Ajustáveis
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Horas por diária</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Percentual de extras semanais e de fim de semana</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Validade da proposta e encargos</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Visualização que explica o número */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-amber-600" />
                Visualização que explica o número
              </h2>
              <div className="space-y-4">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-amber-600" />
                    Histograma de Mão de Obra
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Por setor e semana, com datas, totais e linhas de alimentação e hospedagem — paginado de 27 em 27 semanas para manter a leitura nítida.
                  </p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Monitor className="h-5 w-5 text-blue-600" />
                    Gráficos no PREVIEW (janelas independentes)
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Barras de pessoas e equipamentos</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Curva de pessoas</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Pizza da composição do valor</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Avanço físico e financeiro</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Cronograma Gantt</li>
                  </ul>
                  <p className="text-gray-600 text-sm mt-2">
                    Cada visual abre em janela própria, com minimizar, maximizar, redimensionar, barras de rolagem e suporte à roda do mouse.
                  </p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-purple-600" />
                    Painel Lateral Sempre Visível
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Navegação de etapas</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Etapas finalizadas</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Resumo financeiro</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Relatórios e apresentação */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-green-600" />
                Relatórios e apresentação
              </h2>
              <div className="space-y-4">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    Exportação Múltipla
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />PDF via Microsoft Office</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Word (.docx) via Microsoft Office</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Excel (.xlsx) via Microsoft Office</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Fallback automático em HTML quando Office não disponível</li>
                  </ul>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-purple-600" />
                    Personalização da Marca
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Gráficos incorporados no relatório</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Capa personalizada com logotipo da empresa contratante</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Selo "by DCS" na capa</li>
                  </ul>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Printer className="h-5 w-5 text-cyan-600" />
                    Impressão Nativa Windows
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Impressão direta dos gráficos e histograma</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Caixa de diálogo nativa (Microsoft Print to PDF)</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />A4 paisagem, com moldura, rodapé e dados do projeto</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Continuidade e segurança */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Save className="h-5 w-5 text-orange-600" />
                Continuidade e segurança
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Database className="h-5 w-5 text-blue-600" />
                    Banco SQLite Local
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Salve e retome orçamentos a qualquer momento</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Mesmo antes de concluir as seis etapas</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Etapas concluídas salvas no snapshot</li>
                  </ul>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-red-600" />
                    Segurança e UX
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Avisos de confirmação ao abrir outro projeto, fechar ou sair</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Abertura centralizada na área útil do monitor principal</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Suporte a DPI e múltiplos monitores</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Sua marca, seu orçamento */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Monitor className="h-5 w-5 text-purple-600" />
                Sua marca, seu orçamento
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-green-600" />
                    Identidade Visual
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Logotipo carregado na Etapa 2</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Aparece no rodapé das impressões</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Aparece na capa do relatório</li>
                  </ul>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <HelpCircle className="h-5 w-5 text-blue-600" />
                    Cabeçalho e Ajuda
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Cabeçalho das telas com nome do projeto e data de salvamento</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Manual de instruções integrado</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" />Tela "Sobre" no menu HELP</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* CTA Final */}
            <div className="pt-4">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-8 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Dmenx — Orçamento e Dimensionamento de Obras</h3>
                <p className="text-gray-600 mb-6 max-w-xl mx-auto">
                  Cálculo consistente, visualização clara e um relatório com a cara da sua empresa.
                  Do escopo ao valor de venda em um único software Windows.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors">
                    Solicitar Orçamento
                  </button>
                  <button className="px-8 py-3 bg-gray-100 border border-gray-300 text-gray-900 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                    Catálogo Técnico
                  </button>
                </div>
                <p className="text-gray-500 text-sm mt-4">Aplicativo Windows • Banco SQLite Local • PDF/Word/Excel • Gráficos Avançados</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}