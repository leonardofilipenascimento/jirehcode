import Image from "next/image";

const links = {
  servicos: [
    { label: "Sites Institucionais", href: "/#servicos" },
    { label: "Landing Pages", href: "/#servicos" },
    { label: "Sistemas Web", href: "/#servicos" },
    { label: "Manutenção & Suporte", href: "/#servicos" },
  ],
  empresa: [
    { label: "Sobre a JirehCode", href: "/#sobre" },
    { label: "Portfólio", href: "/#portfolio" },
    { label: "Processo", href: "/#processo" },
    { label: "Depoimentos", href: "/#depoimentos" },
    { label: "FAQ", href: "/#faq" },
  ],
  redes: [
    { name: "GitHub", href: "https://github.com/jirehcode", icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    )},
    { name: "Instagram", href: "https://instagram.com/jirehcode", icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    )},
    { name: "WhatsApp", href: "https://wa.me/5571983017541", icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.558 4.14 1.535 5.874L.057 23.428a.75.75 0 00.914.914l5.638-1.476A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.726 9.726 0 01-4.964-1.361l-.356-.212-3.688.967.984-3.6-.232-.37A9.726 9.726 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
      </svg>
    )},
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#050810] text-gray-500" role="contentinfo">
      {/* Top gradient border */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-5">
              <Image
                src="/JirehCode.png"
                alt="JirehCode"
                width={48}
                height={48}
                className="rounded-xl w-10 h-10 sm:w-12 sm:h-12"
              />
            </div>
            <p className="text-sm leading-relaxed mb-5">
              Desenvolvimento de sites, landing pages e sistemas web sob medida.
              Transformamos ideias em tecnologia.
            </p>
            <div className="flex gap-2">
              {links.redes.map((r) => (
                <a
                  key={r.name}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-white/5 hover:bg-gradient-to-br hover:from-blue-600 hover:to-violet-600 rounded-lg flex items-center justify-center transition-all hover:text-white"
                  aria-label={r.name}
                >
                  {r.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Serviços */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm">Serviços</h3>
            <ul className="space-y-2">
              {links.servicos.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="text-sm hover:text-white transition-colors">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm">Empresa</h3>
            <ul className="space-y-2">
              {links.empresa.map((e) => (
                <li key={e.label}>
                  <a href={e.href} className="text-sm hover:text-white transition-colors">
                    {e.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm">Contato</h3>
            <address className="not-italic space-y-3">
              <p>
                <a href="tel:+5571983017541" className="text-sm hover:text-white transition-colors">
                  (71) 9 8301-7541
                </a>
              </p>
              <p className="text-sm">Salvador – BA</p>
              <a
                href="https://wa.me/5571983017541?text=Olá,%20gostaria%20de%20um%20orçamento"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
              >
                Solicitar orçamento
              </a>
            </address>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs">
            © {new Date().getFullYear()} JirehCode. Todos os direitos reservados.
          </p>
          <div className="flex gap-4 text-xs">
            <a href="/privacidade" className="hover:text-white transition-colors">
              Política de Privacidade
            </a>
            <a href="/termos" className="hover:text-white transition-colors">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
