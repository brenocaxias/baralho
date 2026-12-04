import type { Metadata, Viewport } from "next"; // Importação de Viewport adicionada
import { Cinzel, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

// 1. Metadata: Contém apenas informações de SEO e PWA
export const metadata: Metadata = {
  title: "Oráculo de Ester",
  description: "Consultoria mística e baralho cigano",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Oráculo de Ester",
  },
};

// 2. Viewport: Nova forma de configurar cores e comportamento de tela
export const viewport: Viewport = {
  themeColor: "#2f384b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className={`${cinzel.variable} ${cormorant.variable}`}>
      <body className="antialiased font-body">
        {children}
      </body>
    </html>
  );
}