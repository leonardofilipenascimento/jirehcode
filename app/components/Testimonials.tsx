const testimonials = [
  {
    name: "Carlos Henrique",
    role: "CEO – Escritório de Advocacia",
    rating: 5,
    text: "A JirehCode transformou nossa presença digital. O site ficou exatamente como imaginávamos — profissional, rápido e com muito mais leads chegando todo mês.",
  },
  {
    name: "Juliana Matos",
    role: "Empreendedora – Curso Online",
    rating: 5,
    text: "Minha landing page converteu 12% dos visitantes no lançamento. O resultado superou minhas expectativas. Atendimento impecável do início ao fim!",
  },
  {
    name: "Dr. Marcos Andrade",
    role: "Diretor – Clínica Médica",
    rating: 5,
    text: "O sistema de gestão que a JirehCode desenvolveu automatizou 80% dos nossos processos. Economizamos tempo e eliminamos erros manuais. Investimento que valeu muito.",
  },
  {
    name: "Ana Paula Ferreira",
    role: "Gerente de Marketing – Construtora",
    rating: 5,
    text: "Nosso tráfego orgânico cresceu 200% em 3 meses após o lançamento do site. A equipe é extremamente comprometida com prazo e qualidade.",
  },
  {
    name: "Roberto Neto",
    role: "Proprietário – Academia",
    rating: 5,
    text: "Antes eu não conseguia captar leads online. Hoje recebo mais de 80 novos contatos por mês só pela landing page. A JirehCode fez toda a diferença.",
  },
  {
    name: "Fernanda Costa",
    role: "Diretora – E-commerce",
    rating: 5,
    text: "O dashboard que desenvolveram é incrível. Tenho tudo que preciso em uma tela só: pedidos, estoque e relatórios. A equipe é muito competente e ágil.",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} de 5 estrelas`}>
      {[...Array(count)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="py-24 bg-[#080D1A] relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      {/* Gradient orbs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-widest">
            Depoimentos
          </span>
          <h2
            id="testimonials-heading"
            className="mt-3 text-3xl md:text-4xl font-extrabold text-white"
          >
            O que nossos{" "}
            <span className="gradient-text">clientes dizem</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            +47 clientes satisfeitos e projetos entregues com excelência.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="bg-[#0F1629] border border-white/5 hover:border-white/10 rounded-2xl p-6 transition-all hover:shadow-lg hover:shadow-blue-500/5"
              itemScope
              itemType="https://schema.org/Review"
            >
              <StarRating count={t.rating} />
              <p
                className="text-sm text-gray-400 leading-relaxed mt-4 mb-5"
                itemProp="reviewBody"
              >
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0" aria-hidden="true">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-white" itemProp="author">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
              <meta itemProp="reviewRating" content={String(t.rating)} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
