"use client";

const portfolio = [
  {
    tag: "Site Institucional",
    tagColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    title: "Potencial Entulho",
    description:
      "Site institucional para empresa de locação de caçambas em Salvador e Região Metropolitana. Presença digital profissional que aumentou a autoridade e referência da marca no mercado.",
    techs: ["WordPress", "Elementor"],
    metrics: [{ label: "Autoridade de marca", value: "↑ Referência" }],
    url: "https://potencialentulho.com",
    displayUrl: "potencialentulho.com",
    heroGradient: "from-orange-600/40 to-amber-700/30",
    accentFrom: "from-orange-500",
    accentTo: "to-amber-500",
    glowColor: "rgba(234,88,12,0.15)",
    skeletonColor: "bg-orange-500/20",
    skeletonAccent: "bg-orange-400/40",
  },
  {
    tag: "Site Institucional",
    tagColor: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    title: "Leia Sousa",
    description:
      "Site institucional profissional com identidade visual marcante, foco em presença digital e captação de novos clientes.",
    techs: ["WordPress", "Elementor"],
    metrics: [{ label: "Presença digital", value: "↑ Online" }],
    url: "https://leiasousa.com.br",
    displayUrl: "leiasousa.com.br",
    heroGradient: "from-pink-600/40 to-rose-700/30",
    accentFrom: "from-pink-500",
    accentTo: "to-rose-500",
    glowColor: "rgba(236,72,153,0.15)",
    skeletonColor: "bg-pink-500/20",
    skeletonAccent: "bg-pink-400/40",
  },
  {
    tag: "Site Institucional",
    tagColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    title: "JirehCode",
    description:
      "Site institucional da própria JirehCode — desenvolvido com Next.js, Tailwind CSS e foco em performance, SEO e conversão de leads.",
    techs: ["Next.js", "Tailwind CSS", "SEO"],
    metrics: [{ label: "Performance Lighthouse", value: "100" }],
    url: "https://jirehcode.com.br",
    displayUrl: "jirehcode.com.br",
    heroGradient: "from-blue-600/40 to-violet-700/30",
    accentFrom: "from-blue-500",
    accentTo: "to-violet-500",
    glowColor: "rgba(59,130,246,0.15)",
    skeletonColor: "bg-blue-500/20",
    skeletonAccent: "bg-blue-400/40",
  },
];

function BrowserMockup({ project }: { project: typeof portfolio[0] }) {
  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-white/8 group/mock">
      {/* Browser chrome */}
      <div className="bg-[#1a2035] px-3 py-2.5 flex items-center gap-2 border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
        </div>
        {/* URL bar */}
        <div className="flex-1 bg-[#0d1325] rounded-md px-3 py-1 flex items-center gap-2">
          <svg className="w-3 h-3 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <span className="text-[10px] text-gray-400 truncate">{project.displayUrl}</span>
        </div>
      </div>

      {/* Page body */}
      <div
        className="relative h-44 bg-[#080D1A] overflow-hidden"
        style={{ boxShadow: `inset 0 0 60px ${project.glowColor}` }}
      >
        {/* Hero area */}
        <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-br ${project.heroGradient} opacity-60`} />

        {/* Skeleton content */}
        <div className="relative p-4 flex flex-col gap-2.5">
          {/* Nav */}
          <div className="flex items-center justify-between mb-1">
            <div className={`h-2 w-12 rounded-full ${project.skeletonAccent}`} />
            <div className="flex gap-2">
              {[16, 12, 14, 18].map((w, i) => (
                <div key={i} className={`h-1.5 rounded-full ${project.skeletonColor}`} style={{ width: `${w * 3}px` }} />
              ))}
            </div>
          </div>
          {/* Hero text skeletons */}
          <div className={`h-3 w-3/4 rounded-full ${project.skeletonAccent} mt-1`} />
          <div className={`h-2.5 w-1/2 rounded-full ${project.skeletonColor}`} />
          <div className={`h-2.5 w-2/3 rounded-full ${project.skeletonColor}`} />
          {/* CTA button skeleton */}
          <div className={`h-6 w-24 rounded-lg bg-gradient-to-r ${project.accentFrom} ${project.accentTo} opacity-50 mt-1`} />
          {/* Cards row */}
          <div className="flex gap-2 mt-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`flex-1 h-8 rounded-lg ${project.skeletonColor} border border-white/5`} />
            ))}
          </div>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#080D1A]/80 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover/mock:opacity-100 transition-all duration-300">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`inline-flex items-center gap-2 bg-gradient-to-r ${project.accentFrom} ${project.accentTo} text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-lg transition-transform hover:scale-105`}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Visitar site
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <section
      id="portfolio"
      className="py-24 bg-[#080D1A]"
      aria-labelledby="portfolio-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-widest">
            Nosso trabalho
          </span>
          <h2
            id="portfolio-heading"
            className="mt-3 text-3xl md:text-4xl font-extrabold text-white"
          >
            Projetos que{" "}
            <span className="gradient-text">falam por si</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Conheça alguns dos projetos que desenvolvemos e os resultados
            que geramos para nossos clientes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {portfolio.map((project) => (
            <article
              key={project.title}
              className="group bg-[#0F1629] rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col border border-blue-500/30 hover:border-blue-500/60 hover:shadow-blue-500/10"
            >
              {/* Browser mockup */}
              <div className="mb-5">
                <BrowserMockup project={project} />
              </div>

              <div className="flex items-center gap-2 mb-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${project.tagColor}`}>
                  {project.tag}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full border bg-green-500/10 text-green-400 border-green-500/20">
                  Projeto real
                </span>
              </div>

              <h3 className="font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.techs.map((t) => (
                  <span key={t} className="text-xs text-gray-500 bg-white/3 px-2.5 py-1 rounded-lg">
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
                <div className="flex-1">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{m.label}</span>
                      <span className="text-sm font-extrabold gradient-text">{m.value}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 font-semibold transition-colors"
                  aria-label={`Visitar site ${project.title}`}
                >
                  Ver site
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contato"
            className="inline-flex items-center gap-2 border border-white/10 hover:border-blue-500/40 text-gray-300 hover:text-white font-semibold px-6 py-3 rounded-xl transition-all"
          >
            Quero um projeto assim
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
