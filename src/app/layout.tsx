import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";

// Using system fonts (Arial) to avoid Google Fonts loading issues
const fontSans = {
  variable: "--font-sans",
  className: "font-sans",
};

const fontMono = {
  variable: "--font-mono",
  className: "font-mono",
};

export const metadata: Metadata = {
  title: {
    default: "DCS Soluções Industriais - Cálculos Elétricos Industriais",
    template: "%s | DCS Soluções Industriais",
  },
  description: "Plataforma SaaS para cálculos de engenharia elétrica industrial: dimensionamento de eletrocalhas, cabos de motor, queda de tensão, curto-circuito, aterramento e iluminação.",
  keywords: ["engenharia elétrica", "dimensionamento", "eletrocalha", "cabo motor", "queda de tensão", "curto-circuito", "aterramento", "iluminação industrial", "NR10", "NBR5410"],
  authors: [{ name: "DCS Soluções Industriais" }],
  creator: "DCS Soluções Industriais",
  publisher: "DCS Soluções Industriais",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://dcsindustrial.com.br",
    siteName: "DCS Soluções Industriais",
    title: "DCS Soluções Industriais - Cálculos Elétricos Industriais",
    description: "Plataforma SaaS para cálculos de engenharia elétrica industrial",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DCS Soluções Industriais",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DCS Soluções Industriais",
    description: "Plataforma SaaS para cálculos de engenharia elétrica industrial",
    images: ["/og-image.png"],
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: "#3F4C6B",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="h-full antialiased light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans antialiased" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}