"use client";
import { useState } from "react";

const faqs = [
  {
    question: "Quanto tempo leva para criar um site?",
    answer:
      "Depende do projeto. Uma landing page leva em média 5 a 10 dias úteis. Sites institucionais de 15 a 30 dias. Sistemas web são estimados após o levantamento de requisitos. Cumprimos os prazos acordados.",
  },
  {
    question: "Vocês desenvolvem sistemas web personalizados?",
    answer:
      "Sim! Desenvolvemos sistemas sob medida: painéis administrativos, CRMs, ERPs, plataformas de agendamento, controle de estoque, e-commerces e qualquer solução que seu negócio precisar.",
  },
  {
    question: "O site será responsivo para celular?",
    answer:
      "Sim, todos os projetos são desenvolvidos mobile-first, com design responsivo que garante uma experiência perfeita em celulares, tablets e desktops.",
  },
  {
    question: "Vocês fazem hospedagem e domínio?",
    answer:
      "Orientamos na contratação e configuramos hospedagem e domínio. Trabalhamos com Vercel, AWS, VPS e outros provedores. Ficamos com você em todo o processo.",
  },
  {
    question: "Como funciona o processo de desenvolvimento?",
    answer:
      "Seguimos 4 etapas: (1) Briefing e planejamento, (2) Design e aprovação do layout, (3) Desenvolvimento e testes, (4) Entrega e suporte. Você é acompanha tudo de perto em cada fase.",
  },
  {
    question: "Oferecem suporte após a entrega?",
    answer:
      "Sim! Oferecemos planos de manutenção mensal que incluem atualizações de conteúdo, correções, backups e monitoramento. Você nunca fica sozinho.",
  },
  {
    question: "Qual o investimento para um site?",
    answer:
      "Os valores variam conforme a complexidade. Uma landing page começa a partir de R$ 800. Sites institucionais a partir de R$ 1.500. Sistemas sob consulta. Entre em contato para um orçamento personalizado e sem compromisso.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-24 bg-[#0A1020]"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-widest">
            Dúvidas frequentes
          </span>
          <h2
            id="faq-heading"
            className="mt-3 text-3xl md:text-4xl font-extrabold text-white"
          >
            Perguntas{" "}
            <span className="gradient-text">Frequentes</span>
          </h2>
          <p className="mt-4 text-gray-400">
            Tudo que você precisa saber antes de começar seu projeto.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-xl overflow-hidden border transition-colors duration-200 ${
                open === i
                  ? "border-blue-500/30 bg-[#0F1629]"
                  : "border-white/5 bg-[#0F1629] hover:border-white/10"
              }`}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-4 text-left"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
              >
                <span className="font-semibold text-white text-sm pr-4">
                  {faq.question}
                </span>
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                    open === i
                      ? "bg-gradient-to-br from-blue-600 to-violet-600"
                      : "bg-white/5"
                  }`}
                  aria-hidden="true"
                >
                  <svg
                    className={`w-4 h-4 text-white transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {open === i && (
                <div
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-question-${i}`}
                  className="px-6 pb-5"
                >
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm mb-4">
            Não encontrou sua resposta?
          </p>
          <a
            href="https://wa.me/5511969545737?text=Olá,%20tenho%20uma%20dúvida%20sobre%20desenvolvimento%20web"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-bold px-6 py-3 rounded-xl transition-all"
          >
            Fale pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
