import { Banner as BannerType } from "@/components/carousel/BannerCarousel";

// ===========================================
// CONFIGURAÇÃO DE BANNERS DO CARROSSEL
// ===========================================
//
// PASTA DOS BANNERS: Coloque suas imagens em /public/banners/
// Formatos suportados: SVG, PNG, JPG, WebP (1920x700 recomendado)
//
// COMO USAR:
// 1. Coloque seus 5 banners em: C:\dcs-site\public\banners\
//    Nomes: banner-1.svg, banner-2.svg, banner-3.svg, banner-4.svg, banner-5.svg
//
// 2. Edite os textos abaixo (title, subtitle, description, cta)
//    Os caminhos das imagens já apontam para /banners/banner-1.svg, etc.
//
// 3. Para mudar a pasta, altere a constante BANNERS_FOLDER abaixo
// ===========================================

const BANNERS_FOLDER = "/banners"; // Não altere a menos que mude a pasta física

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  ctaText?: string;
  ctaHref?: string;
  ctaVariant?: "default" | "outline" | "ghost";
  overlayPosition?: "left" | "center" | "right";
  overlayBg?: "dark" | "light" | "gradient";
}

export const heroBanners: BannerType[] = [
  {
    id: "banner-1",
    title: "",
    subtitle: "",
    description: "",
    image: `${BANNERS_FOLDER}/banner-1.jpg`,
    ctaText: "",
    ctaHref: "",
    ctaVariant: "default",
    overlayPosition: "left",
    overlayBg: "dark",
  },
  {
    id: "banner-2",
    title: "",
    subtitle: "",
    description: "",
    image: `${BANNERS_FOLDER}/banner-2.jpg`,
    ctaText: "",
    ctaHref: "",
    ctaVariant: "default",
    overlayPosition: "center",
    overlayBg: "gradient",
  },
  {
    id: "banner-3",
    title: "",
    subtitle: "",
    description: "",
    image: `${BANNERS_FOLDER}/banner-3.jpg`,
    ctaText: "",
    ctaHref: "",
    ctaVariant: "outline",
    overlayPosition: "center",
    overlayBg: "gradient",
  },
  {
    id: "banner-4",
    title: "",
    subtitle: "",
    description: "",
    image: `${BANNERS_FOLDER}/banner-4.jpg`,
    ctaText: "",
    ctaHref: "",
    ctaVariant: "ghost",
    overlayPosition: "left",
    overlayBg: "dark",
  },
  {
    id: "banner-5",
    title: "",
    subtitle: "",
    description: "",
    image: `${BANNERS_FOLDER}/banner-5.jpg`,
    ctaText: "",
    ctaHref: "",
    ctaVariant: "default",
    overlayPosition: "right",
    overlayBg: "gradient",
  },
];

/*
===========================================
INSTRUÇÕES PARA PERSONALIZAR SEUS BANNERS
===========================================

1. PASTA DOS ARQUIVOS:
   Coloque seus 5 banners em: C:\dcs-site\public\banners\
   Nomes obrigatórios: banner-1.svg, banner-2.svg, banner-3.svg, banner-4.svg, banner-5.svg
   (Pode usar .png, .jpg, .webp também - só mude a extensão no image:)

2. EDITAR TEXTOS:
   Edite cada objeto acima:
   - title: Título principal (grande)
   - subtitle: Etiqueta pequena (ex: "NOVO", "Destaque")
   - description: Texto descritivo (médio)
   - ctaText: Texto do botão
   - ctaHref: Link do botão
   - ctaVariant: "default" (preenchido) | "outline" (contorno) | "ghost" (transparente)
   - overlayPosition: "left" | "center" | "right" (onde fica o texto)
   - overlayBg: "dark" (escuro) | "light" (claro) | "gradient" (degradê)

3. DIMENSÕES RECOMENDADAS:
   - 1920x700 pixels (proporção 1920:700 ≈ 2.74:1)
   - SVG preferido (escala infinita, leve)
   - PNG/JPG/WebP também funcionam

4. PARA TESTAR:
   Rode: npm run dev
   Acesse: http://localhost:3000
   O carrossel atualiza automaticamente ao salvar este arquivo!
*/