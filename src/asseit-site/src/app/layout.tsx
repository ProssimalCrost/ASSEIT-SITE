import "./globals.css";
import type { Metadata } from "next";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

export const metadata: Metadata = {
  title: "ASSEIT - Associação das Empresas Industriais de Timóteo",
  description:
    "Associação que une empresas industriais para o desenvolvimento de Timóteo e região.",
  openGraph: {
    title: "ASSEIT - Associação das Empresas Industriais de Timóteo",
    description:
      "Associação que une empresas industriais para o desenvolvimento de Timóteo e região.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen flex-col bg-[#f5f8fc] font-sans text-slate-800 antialiased">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
