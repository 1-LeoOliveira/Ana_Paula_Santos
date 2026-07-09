// Dados de contato ainda não confirmados pela cliente — placeholders para
// substituir antes da publicação (buscar também em torno de "TODO:").
export const site = {
  name: "Ana Paula dos Santos",
  crp: "CRP 04/66888",
  role: "Psicóloga Clínica",
  phone: "(00) 00000-0000", // TODO: número real de WhatsApp
  whatsappNumber: "5500000000000", // TODO: DDI+DDD+número, somente dígitos
  email: "contato@anapauladossantos.com.br", // TODO: e-mail real
  city: "Sua Cidade – UF", // TODO: cidade/estado do atendimento presencial
  instagram: "@anapauladossantos.psi", // TODO: Instagram real
};

export const nav = [
  { label: "Sobre", href: "#sobre" },
  { label: "Abordagem", href: "#abordagem" },
  { label: "Serviços", href: "#servicos" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export const hero = {
  eyebrow: site.crp,
  title: "Cuidado psicológico com escuta, ética e método.",
  subtitle:
    "Psicoterapia para adultos e idosos, fundamentada na Terapia Cognitivo-Comportamental — presencial e online.",
  primaryCta: "Agendar consulta",
  secondaryCta: "Conhecer o trabalho",
  stats: [
    { value: "TCC", label: "Abordagem científica" },
    { value: "100%", label: "Presencial e online" },
    { value: "04/66888", label: "CRP ativo" },
  ],
};

export const about = {
  eyebrow: "Sobre",
  title: "Uma escuta acolhedora, uma prática rigorosa.",
  paragraphs: [
    "Ana Paula dos Santos é psicóloga clínica, registrada no CRP 04/66888, com atuação dedicada ao cuidado da saúde mental de adultos e idosos.",
    "Seu trabalho é pautado na escuta acolhedora, ética e no desenvolvimento de estratégias personalizadas para promover bem-estar, equilíbrio emocional e qualidade de vida.",
    "Atualmente, está em constante aperfeiçoamento profissional, realizando pós-graduação em Psicologia Cognitivo-Comportamental (TCC), além de outras especializações na área da saúde e educação.",
  ],
  image: "/images/about.jpg",
};

export const approach = {
  eyebrow: "Abordagem terapêutica",
  title: "Terapia Cognitivo-Comportamental",
  description:
    "Uma das metodologias mais reconhecidas e eficazes da psicologia. A TCC ajuda o paciente a compreender a relação entre pensamentos, emoções e comportamentos, promovendo mudanças práticas que favorecem uma vida mais saudável, equilibrada e funcional.",
  footnote:
    "Durante o acompanhamento, cada tratamento é desenvolvido de forma individualizada, respeitando as necessidades, objetivos e o momento de vida de cada pessoa.",
  image: "/images/approach.jpg",
  pillars: [
    {
      title: "Pensamentos",
      description: "Identificação de padrões de pensamento que influenciam o bem-estar.",
    },
    {
      title: "Emoções",
      description: "Compreensão da relação entre emoção, corpo e comportamento.",
    },
    {
      title: "Comportamentos",
      description: "Estratégias práticas para mudanças reais no dia a dia.",
    },
  ],
};

export const audience = {
  eyebrow: "Público atendido",
  title: "Adultos e idosos, presencial ou online.",
  description:
    "Atendimento realizado de forma presencial e online, proporcionando acolhimento, privacidade e flexibilidade para quem busca acompanhamento psicológico.",
  groups: ["Adultos", "Idosos"],
  formats: ["Presencial", "Online"],
};

export const services = {
  eyebrow: "Serviços",
  title: "Como posso ajudar",
  items: [
    {
      title: "Psicoterapia individual",
      description: "Acompanhamento psicológico para adultos e idosos.",
    },
    {
      title: "Avaliação psicológica para concursos",
      description: "Laudos e avaliações para processos seletivos e concursos públicos.",
    },
    {
      title: "Avaliação psicológica pré-cirúrgica",
      description: "Avaliação para procedimentos cirúrgicos conforme protocolo indicado.",
    },
    {
      title: "Relatórios e devolutivas",
      description: "Elaboração de documentos técnicos conforme as normas do Conselho Regional de Psicologia.",
    },
  ],
};

export const differentials = {
  eyebrow: "Diferenciais",
  title: "Por que escolher este acompanhamento",
  image: "/images/differentials.jpg",
  items: [
    "Atendimento humanizado e individualizado",
    "Base científica por meio da Terapia Cognitivo-Comportamental (TCC)",
    "Atualização profissional contínua, com pós-graduações em andamento",
    "Experiência em avaliações psicológicas e elaboração de documentos técnicos",
    "Compromisso com a ética, o acolhimento e o desenvolvimento emocional de cada paciente",
  ],
};

// Depoimentos de exemplo — substituir por depoimentos reais e autorizados
// antes da publicação.
export const testimonials = {
  eyebrow: "Depoimentos",
  title: "Exemplo — a substituir por depoimentos reais",
  items: [
    {
      quote:
        "Encontrei um espaço seguro para entender meus próprios pensamentos e mudar hábitos que me faziam mal há anos.",
      name: "Paciente — iniciais (ex: M. F.)",
    },
    {
      quote:
        "O atendimento online funcionou tão bem quanto o presencial. Me senti acompanhada em cada etapa do processo.",
      name: "Paciente — iniciais (ex: R. A.)",
    },
    {
      quote:
        "Profissionalismo e acolhimento na medida certa. Recomendo para quem busca terapia com método e resultado.",
      name: "Paciente — iniciais (ex: L. S.)",
    },
  ],
};

export const faq = {
  eyebrow: "FAQ",
  title: "Perguntas frequentes",
  items: [
    {
      question: "Como funciona o atendimento online?",
      answer:
        "As sessões online acontecem por videochamada, em horário combinado previamente, com a mesma privacidade e qualidade do atendimento presencial.",
    },
    {
      question: "Qual a duração e frequência das sessões?",
      answer:
        "Geralmente as sessões têm 50 minutos, com frequência semanal. A periodicidade pode ser ajustada conforme a avaliação inicial e o andamento do processo terapêutico.",
    },
    {
      question: "A abordagem TCC serve para qual tipo de demanda?",
      answer:
        "A Terapia Cognitivo-Comportamental é indicada para ansiedade, humor, questões de autoestima, luto, transições de vida, entre outras demandas de adultos e idosos.",
    },
    {
      question: "Como agendar minha primeira consulta?",
      answer:
        "Basta enviar uma mensagem pelo WhatsApp ou e-mail informando sua disponibilidade. O primeiro contato é usado para entender sua demanda e alinhar o formato do acompanhamento.",
    },
  ],
};

export const contact = {
  eyebrow: "Contato",
  title: "Vamos conversar sobre o seu cuidado.",
  description:
    "Envie uma mensagem pelo WhatsApp ou e-mail para agendar sua consulta, presencial ou online.",
  image: "/images/contact.jpg",
};
