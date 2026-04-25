import Image from "next/image";

const values = [
  {
    icon: "🎯",
    title: "Foco em resultado",
    description: "Cada linha de código tem um propósito: gerar resultado real para o seu negócio.",
  },
  {
    icon: "⚡",
    title: "Entrega no prazo",
    description: "Cumprimos cronogramas e mantemos você informado em cada etapa do projeto.",
  },
  {
    icon: "🔒",
    title: "Qualidade garantida",
    description: "Código limpo, performático e seguro. Testamos tudo antes de entregar.",
  },
  {
    icon: "🤝",
    title: "Parceria duradoura",
    description: "Suporte contínuo pós-entrega. Você não fica sozinho depois do lançamento.",
  },
];

export default function About() {
  return (
    <section
      id="sobre"
      className="py-24 bg-[#0A1020] relative"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Visual — logo placeholder + stats */}
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Logo card */}
              <div className="bg-[#0F1629] border border-blue-500/20 rounded-3xl p-12 flex flex-col items-center justify-center aspect-square relative overflow-hidden">
                <Image
                  src="/JirehCode.png"
                  alt="JirehCode"
                  width={220}
                  height={220}
                  className="rounded-2xl w-40 h-40 sm:w-52 sm:h-52 object-contain"
                  priority
                />
                {/* Glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/5 to-violet-600/5" aria-hidden="true" />
              </div>

              {/* Floating stat cards */}

              <div className="absolute -bottom-4 -left-4 bg-[#0F1629] border border-white/10 rounded-2xl shadow-xl px-5 py-3">
                <p className="text-white text-lg font-extrabold gradient-text">100%</p>
                <p className="text-gray-400 text-xs">Satisfação dos clientes</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-blue-400 font-semibold text-sm uppercase tracking-widest">
              Sobre a JirehCode
            </span>
            <h2
              id="about-heading"
              className="mt-3 text-3xl md:text-4xl font-extrabold text-white mb-6"
            >
              Tecnologia feita para{" "}
              <span className="gradient-text">impulsionar</span> o seu negócio
            </h2>
            <p className="text-gray-400 mb-5 leading-relaxed">
              A JirehCode é uma empresa especializada em desenvolvimento web
              focada em entregar soluções digitais de alto impacto. Trabalhamos
              com empresas de todos os tamanhos que querem se destacar no ambiente
              digital.
            </p>
            <p className="text-gray-400 mb-10 leading-relaxed">
              Utilizamos tecnologias modernas como React, Next.js e Node.js para
              criar produtos digitais rápidos, escaláveis e seguros. Cada projeto
              é tratado com dedicação e atenção aos detalhes, desde o briefing
              até a entrega final.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="bg-[#0F1629] border border-white/5 rounded-xl p-4 hover:border-blue-500/20 transition-colors"
                >
                  <div className="text-2xl mb-2" aria-hidden="true">{v.icon}</div>
                  <h3 className="text-sm font-bold text-white mb-1">{v.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{v.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
