import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Fale Conosco",
  description:
    "Fale com a JirehCode pelo WhatsApp e receba uma proposta personalizada para o seu projeto em até 1 hora no horário comercial.",
  alternates: { canonical: "https://jirehcode.com.br/fale-conosco" },
};

const WHATSAPP_HREF =
  "https://wa.me/5571983017541?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20para%20meu%20projeto";

export default function FaleConoscoPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen flex items-center justify-center bg-[#080D1A] relative overflow-hidden px-4 pt-32 pb-24">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
          <div className="absolute top-0 left-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-lg w-full text-center">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-widest">
            Fale conosco
          </span>
          <h1 className="mt-3 text-3xl md:text-4xl font-extrabold text-white">
            Vamos conversar sobre o seu{" "}
            <span className="gradient-text">projeto</span>
          </h1>
          <p className="mt-4 text-lg text-gray-400">
            Fale diretamente com a gente pelo WhatsApp e receba uma proposta
            personalizada em até 1 hora no horário comercial.
          </p>

          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
            aria-label="Falar com a JirehCode pelo WhatsApp"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.558 4.14 1.535 5.874L.057 23.428a.75.75 0 00.914.914l5.638-1.476A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.726 9.726 0 01-4.964-1.361l-.356-.212-3.688.967.984-3.6-.232-.37A9.726 9.726 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
            </svg>
            Falar no WhatsApp
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
