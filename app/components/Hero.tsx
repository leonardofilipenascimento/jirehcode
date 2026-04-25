export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-[#080D1A] flex items-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-3xl" />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-semibold px-4 py-2 rounded-full mb-8">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" aria-hidden="true" />
              Desenvolvimento Web Profissional
            </div>

            <h1
              id="hero-heading"
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
            >
              Transformamos{" "}
              <span className="gradient-text">ideias</span> em{" "}
              <span className="gradient-text">tecnologia</span>
            </h1>

            <p className="text-lg text-gray-400 mb-10 max-w-lg leading-relaxed">
              Sites, landing pages, sistemas e muito mais. Criamos soluções
              digitais sob medida que geram resultados reais para o seu negócio.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contato"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-bold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
              >
                Solicitar orçamento grátis
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 border border-white/10 hover:border-white/25 text-gray-300 hover:text-white font-semibold px-7 py-3.5 rounded-xl transition-all hover:-translate-y-0.5"
              >
                Ver portfólio
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-14 pt-10 border-t border-white/5">
              {[
{ value: "5.0★", label: "Avaliação média" },
                { value: "100%", label: "Clientes satisfeitos" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-extrabold gradient-text">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Code visual */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Main card */}
              <div className="bg-[#0F1629] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
                {/* Window chrome */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/2">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" aria-hidden="true" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" aria-hidden="true" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" aria-hidden="true" />
                  <span className="ml-2 text-xs text-gray-600">jirehcode.tsx</span>
                </div>
                {/* Code block */}
                <div className="p-6 font-mono text-sm leading-relaxed" aria-label="Exemplo de código da JirehCode">
                  <div className="text-gray-600 mb-1">{"// JirehCode — seu projeto começa aqui"}</div>
                  <br />
                  <div>
                    <span className="text-violet-400">const</span>{" "}
                    <span className="text-blue-300">projeto</span>{" "}
                    <span className="text-white">=</span>{" "}
                    <span className="text-yellow-300">{"{"}</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-green-400">nome</span>
                    <span className="text-white">:</span>{" "}
                    <span className="text-orange-300">&quot;Sua ideia&quot;</span>
                    <span className="text-white">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-green-400">tecnologia</span>
                    <span className="text-white">:</span>{" "}
                    <span className="text-orange-300">&quot;Next.js + React&quot;</span>
                    <span className="text-white">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-green-400">resultado</span>
                    <span className="text-white">:</span>{" "}
                    <span className="text-orange-300">&quot;Site profissional&quot;</span>
                    <span className="text-white">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-green-400">prazo</span>
                    <span className="text-white">:</span>{" "}
                    <span className="text-orange-300">&quot;no combinado&quot;</span>
                    <span className="text-white">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-green-400">satisfacao</span>
                    <span className="text-white">:</span>{" "}
                    <span className="text-blue-300">true</span>
                  </div>
                  <div>
                    <span className="text-yellow-300">{"}"}</span>
                  </div>
                  <br />
                  <div>
                    <span className="text-violet-400">export default</span>{" "}
                    <span className="text-blue-300">JirehCode</span>
                    <span className="text-white">(projeto)</span>
                  </div>
                  <div className="flex items-center mt-1">
                    <span className="w-2 h-5 bg-blue-400 animate-pulse rounded-sm" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-blue-600 to-violet-600 rounded-2xl shadow-lg px-4 py-3">
                <p className="text-white text-xs font-bold">React / Next.js</p>
                <p className="text-blue-200 text-xs">Stack moderna</p>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-[#0F1629] border border-white/10 rounded-2xl shadow-lg px-4 py-3 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" aria-hidden="true" />
                <p className="text-white text-xs font-bold">Projeto em andamento...</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#080D1A] to-transparent" aria-hidden="true" />
    </section>
  );
}
