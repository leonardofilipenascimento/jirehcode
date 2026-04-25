const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: "Sites Institucionais",
    description:
      "Presença digital profissional para sua empresa. Sites elegantes, rápidos e otimizados para transmitir credibilidade e converter visitantes em clientes.",
    features: ["Design responsivo", "SEO otimizado", "Alta performance", "CMS integrado"],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Landing Pages",
    description:
      "Páginas focadas em conversão para campanhas, produtos e serviços. Desenvolvidas para transformar visitas em leads e vendas com máxima eficiência.",
    features: ["Alta conversão", "Carregamento rápido", "A/B testing", "Integração CRM"],
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
    title: "Sistemas Web",
    description:
      "Soluções sob medida para automatizar e digitalizar processos do seu negócio. Painéis administrativos, CRMs, ERPs e plataformas personalizadas.",
    features: ["Painel admin", "API REST", "Banco de dados", "Autenticação"],
    gradient: "from-orange-500 to-pink-500",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    title: "Manutenção & Suporte",
    description:
      "Seu site sempre no ar, atualizado e seguro. Suporte contínuo, atualizações de conteúdo, correções e melhorias para garantir o melhor desempenho.",
    features: ["Suporte mensal", "Backups", "Atualizações", "Monitoramento"],
    gradient: "from-emerald-500 to-teal-500",
  },
];

const techs = [
  "React", "Next.js", "TypeScript", "PHP", "Wordpress" , "Laravel",
  "MySQL", "Tailwind CSS", "Docker", "Vercel",
];

export default function Services() {
  return (
    <section
      id="servicos"
      className="py-24 bg-[#080D1A] relative overflow-hidden"
      aria-labelledby="services-heading"
    >
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-blue-500/50 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-widest">
            O que fazemos
          </span>
          <h2
            id="services-heading"
            className="mt-3 text-3xl md:text-4xl font-extrabold text-white"
          >
            Serviços que{" "}
            <span className="gradient-text">transformam negócios</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Do design ao código, entregamos soluções completas com tecnologia
            de ponta e atenção aos detalhes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {services.map((service) => (
            <article
              key={service.title}
              className="group bg-[#0F1629] border border-white/5 hover:border-white/10 rounded-2xl p-7 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} p-0.5 mb-5`}>
                <div className="w-full h-full bg-[#0F1629] rounded-[10px] flex items-center justify-center text-white">
                  {service.icon}
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-2 group-hover:gradient-text transition-all">
                {service.title}
              </h3>
              <p className="text-sm text-gray-400 mb-5 leading-relaxed">
                {service.description}
              </p>
              <ul className="flex flex-wrap gap-2">
                {service.features.map((f) => (
                  <li
                    key={f}
                    className="text-xs font-medium text-gray-400 bg-white/5 border border-white/5 px-3 py-1 rounded-full"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Tech stack */}
        <div className="border border-white/5 rounded-2xl p-8 bg-[#0F1629]">
          <p className="text-center text-sm font-semibold text-gray-500 mb-6 uppercase tracking-widest">
            Tecnologias que utilizamos
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {techs.map((tech) => (
              <span
                key={tech}
                className="bg-white/5 border border-white/5 text-gray-300 text-sm font-medium px-4 py-2 rounded-xl hover:border-blue-500/30 hover:text-blue-300 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
