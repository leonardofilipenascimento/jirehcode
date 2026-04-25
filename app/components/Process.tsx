const steps = [
  {
    number: "01",
    title: "Briefing",
    description:
      "Conversamos sobre seu projeto, objetivos, público-alvo e referências. Quanto mais entendemos, melhor o resultado final.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Design & Aprovação",
    description:
      "Criamos o layout completo e apresentamos para você aprovar. Nenhuma linha de código é escrita antes da aprovação visual.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description:
      "Codificamos com as melhores tecnologias do mercado. Você acompanha o progresso em tempo real com atualizações frequentes.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Entrega & Suporte",
    description:
      "Lançamos o projeto, configuramos hospedagem e garantimos suporte pós-entrega. Você não fica sozinho após o go-live.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
];

export default function Process() {
  return (
    <section
      id="processo"
      className="py-24 bg-[#080D1A] relative"
      aria-labelledby="process-heading"
    >
      {/* Vertical line connector */}
      <div className="absolute left-1/2 top-40 bottom-40 w-px bg-gradient-to-b from-blue-500/0 via-blue-500/20 to-blue-500/0 hidden lg:block" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-widest">
            Como trabalhamos
          </span>
          <h2
            id="process-heading"
            className="mt-3 text-3xl md:text-4xl font-extrabold text-white"
          >
            Do briefing à{" "}
            <span className="gradient-text">entrega</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-xl mx-auto">
            Um processo claro e transparente para garantir que seu projeto
            seja entregue com qualidade e no prazo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <article
              key={step.number}
              className="relative bg-[#0F1629] border border-white/5 rounded-2xl p-6 hover:border-blue-500/20 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Step number glow */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white">
                  {step.icon}
                </div>
                <span className="text-3xl font-extrabold text-white/5">{step.number}</span>
              </div>

              <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>

              {/* Connector arrow */}
              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#080D1A] items-center justify-center z-10" aria-hidden="true">
                  <svg className="w-4 h-4 text-blue-500/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#0F1629] border border-white/5 rounded-2xl px-8 py-6">
          <div>
            <p className="text-white font-bold text-lg">Pronto para começar?</p>
            <p className="text-gray-400 text-sm">Solicite um orçamento hoje e receba resposta em até 1 hora.</p>
          </div>
          <a
            href="#contato"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-bold px-6 py-3 rounded-xl transition-all"
          >
            Solicitar orçamento
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
