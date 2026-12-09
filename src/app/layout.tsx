import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { Cabecalho } from "@/components/cabecalho";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Lume Store", template: "%s | Lume Store" },
  description: "Loja de treino da LumeStack para praticar testes de software.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <div
          role="note"
          className="sticky top-0 z-30 bg-amber-100 px-4 py-1.5 text-center text-xs font-medium text-amber-900 sm:text-sm"
        >
          Loja de treino da LumeStack. Não use dados reais.
        </div>
        <Cabecalho />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">{children}</main>
        <footer className="border-t border-linha bg-white px-4 py-6 text-center text-sm text-suave">
          Lume Store é uma loja fictícia. Nenhum produto é vendido de verdade.{" "}
          <Link href="/api-docs" className="underline hover:text-marca-700">
            Documentação da API de frete
          </Link>
        </footer>
      </body>
    </html>
  );
}
