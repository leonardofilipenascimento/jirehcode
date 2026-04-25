export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "JirehCode",
  description:
    "Desenvolvimento de sites, landing pages, sites institucionais e sistemas web sob medida em Salvador, Bahia. Transformamos ideias em tecnologia.",
  url: "https://jirehcode.com.br",
  telephone: "+55-11-96954-5737",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Salvador",
    addressRegion: "BA",
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -12.9714,
    longitude: -38.5014,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  priceRange: "$$",
  image: "https://jirehcode.com.br/opengraph-image",
  sameAs: [
    "https://instagram.com/jirehcode",
    "https://github.com/jirehcode",
    "https://wa.me/5511969545737",
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "JirehCode",
  url: "https://jirehcode.com.br",
  description:
    "Agência de desenvolvimento web em Salvador, BA. Criamos sites, landing pages e sistemas sob medida.",
  inLanguage: "pt-BR",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://jirehcode.com.br/?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Quanto tempo leva para criar um site em Salvador?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "O prazo varia conforme o projeto. Uma landing page leva em média 5 a 10 dias úteis. Sites institucionais de 15 a 30 dias. Sistemas sob medida são estimados após levantamento de requisitos.",
      },
    },
    {
      "@type": "Question",
      name: "Vocês desenvolvem sistemas web personalizados?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sim! Desenvolvemos sistemas web sob medida: painéis administrativos, CRMs, ERPs, plataformas de gestão, e-commerces e qualquer sistema que o seu negócio precisar.",
      },
    },
    {
      "@type": "Question",
      name: "O site será responsivo para celular?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sim, todos os projetos são desenvolvidos mobile-first, com design responsivo que garante uma experiência perfeita em celulares, tablets e desktops.",
      },
    },
    {
      "@type": "Question",
      name: "Como funciona o processo de desenvolvimento?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Seguimos 4 etapas: briefing e planejamento, design e aprovação do layout, desenvolvimento e testes, entrega e suporte. Você acompanha tudo de perto.",
      },
    },
    {
      "@type": "Question",
      name: "Qual o investimento para criar um site?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Os valores variam conforme a complexidade. Uma landing page começa a partir de R$ 800. Sites institucionais a partir de R$ 1.500. Sistemas sob consulta. Entre em contato para um orçamento gratuito e sem compromisso.",
      },
    },
    {
      "@type": "Question",
      name: "Vocês atendem fora de Salvador?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sim! Atendemos clientes em todo o Brasil de forma 100% remota, com comunicação pelo WhatsApp, e-mail e videochamada.",
      },
    },
  ],
};
