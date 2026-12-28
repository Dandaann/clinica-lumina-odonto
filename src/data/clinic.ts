export interface Treatment {
  id: string;
  slug: string;
  name: string;
  category: 'Estética Dental' | 'Ortodontia Digital' | 'Reabilitação e Face';
  summary: string;
  details: string;
  sessions: string;
  technology: string;
  comfort: string;
  featured?: boolean;
}

export interface Clinician {
  name: string;
  cro: string;
  role: string;
  bio: string;
  focus: string[];
  image?: string;
}

export interface JourneyStep {
  step: number;
  title: string;
  duration: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  name: 'Clínica Lumina',
  fullName: 'Clínica Lumina Odontologia e Estética Orofacial',
  epao: 'CRO-MG EPAO 7420 (demonstrativo)',
  address: 'Rua Fernandes Tourinho, 412, Sala 801',
  neighborhood: 'Savassi, Belo Horizonte, MG',
  cep: 'CEP 30112-000',
  phoneDisplay: '(31) 3291-4820',
  phoneHref: 'tel:+553132914820',
  whatsappNumber: '5531992404820',
  email: 'contato@clinicalumina.demo',
  hoursWeekday: 'Segunda a sexta, das 8h às 19h',
  hoursSaturday: 'Sábado, das 8h às 13h',
  parking: 'Convênio com estacionamento no edifício',
};

export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const TREATMENTS: Treatment[] = [
  {
    id: 'lentes-porcelana',
    slug: 'lentes-de-porcelana',
    name: 'Lentes de contato dental em porcelana',
    category: 'Estética Dental',
    summary:
      'Lâminas cerâmicas ultrafinas desenhadas sob medida para corrigir forma, proporção e cor preservando a estrutura natural do dente.',
    details:
      'Todo o desenho é testado em boca por meio de um ensaio restaurador (mock-up) antes do preparo definitivo. Trabalhamos com cerâmica dissilicato de lítio de translucidez natural, evitando aspecto artificial ou opaco.',
    sessions: '3 consultas em até 14 dias',
    technology: 'Escaneamento intraoral 3D e ensaio fotográfico digital',
    comfort: 'Preparo conservador com magnificação óptica e anestesia computadorizada',
    featured: true,
  },
  {
    id: 'alinhadores-invisiveis',
    slug: 'alinhadores-invisiveis',
    name: 'Alinhadores ortodônticos transparentes',
    category: 'Ortodontia Digital',
    summary:
      'Correção ortodôntica discreta e removível com simulação tridimensional do movimento dentário desde a primeira consulta.',
    details:
      'Os alinhadores são trocados em casa conforme o protocolo definido pelo ortodontista, reduzindo visitas de urgência e facilitando a higienização diária. Indicado tanto para pequenos ajustes estéticos quanto para casos complexos de mordida.',
    sessions: 'Acompanhamento a cada 4 a 6 semanas',
    technology: 'Simulador 3D de previsibilidade de movimento dentário',
    comfort: 'Sem braquetes metálicos, sem moldagens em massa e alimentação livre',
    featured: true,
  },
  {
    id: 'implantes-guiados',
    slug: 'implantes-guiados',
    name: 'Implantes dentários com cirurgia guiada',
    category: 'Reabilitação e Face',
    summary:
      'Reposição unitária ou total de dentes com posicionamento planejado em tomografia computadorizada para recuperação mais rápida.',
    details:
      'Com o guia cirúrgico impresso em 3D, o implante é instalado com precisão milimétrica e incisões mínimas, reduzindo inchaço pós-operatório. Quando indicado clinicamente, realizamos carga imediata no mesmo período.',
    sessions: 'Planejamento digital e cirurgia em sessão única',
    technology: 'Tomografia Cone Beam integrada ao guia cirúrgico impresso em 3D',
    comfort: 'Protocolo minimamente invasivo com acompanhamento pós-operatório próximo',
    featured: true,
  },
  {
    id: 'clareamento-assistido',
    slug: 'clareamento-dental-assistido',
    name: 'Clareamento dental com controle de sensibilidade',
    category: 'Estética Dental',
    summary:
      'Protocolo combinado de consultório e moldeiras personalizadas para luminosidade gradual sem agredir o esmalte.',
    details:
      'Antes de clarear, avaliamos espessura de esmalte, retrações gengivais e restaurações existentes. Aplicamos dessensibilizante prévio e definimos a concentração ideal de gel para um resultado estável e natural.',
    sessions: '2 sessões clínicas somadas a 14 dias supervisionados',
    technology: 'Espectrofotometria de cor e moldeiras digitais ajustadas a laser',
    comfort: 'Aplicação prévia de dessensibilizante mineral e controle de pH neutro',
    featured: true,
  },
  {
    id: 'harmonizacao-orofacial',
    slug: 'harmonizacao-orofacial-conservadora',
    name: 'Harmonização orofacial conservadora',
    category: 'Reabilitação e Face',
    summary:
      'Equilíbrio funcional e estético do terço inferior da face com foco em suavidade, suporte labial e controle de bruxismo.',
    details:
      'Aplicamos toxina botulínica terapêutica para hiperatividade muscular e preenchedores de ácido hialurônico em planos profundos, respeitando a expressão individual de cada paciente.',
    sessions: '1 consulta de avaliação e aplicação, retorno em 15 dias',
    technology: 'Mapeamento facial fotográfico e ultrassom estético de segurança',
    comfort: 'Anestésico tópico de alta eficácia e microcânulas atraumáticas',
  },
  {
    id: 'checkup-preventivo-3d',
    slug: 'checkup-preventivo-digital',
    name: 'Check-up preventivo digital e profilaxia ultrassônica',
    category: 'Estética Dental',
    summary:
      'Diagnóstico completo por câmera intraoral e limpeza com jato morno de eritritol para manutenção de dentes, implantes e lentes.',
    details:
      'Ideal como porta de entrada ou manutenção semestral. Detectamos microinfiltrações, desgastes por apertamento e inflamações gengivais iniciais antes que exijam intervenções invasivas.',
    sessions: 'Consulta completa de 60 minutos',
    technology: 'Câmera intraoral de alta ampliação e jato aquecido de baixa abrasividade',
    comfort: 'Água morna controlada, indicado para pacientes com dentes sensíveis',
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: 1,
    title: 'Escaneamento digital sem moldes',
    duration: 'Primeira consulta (50 min)',
    description:
      'Substituímos a massa de moldagem tradicional por um scanner óptico 3D e fotografias em estúdio clínico. Você acompanha a saúde de cada dente na tela junto com a dentista.',
  },
  {
    step: 2,
    title: 'Planejamento transparente e orçamento claro',
    duration: 'Em até 48 horas',
    description:
      'Apresentamos as possibilidades clínicas por ordem de prioridade biológica, com prazos realistas, etapas definidas e valores detalhados antes de qualquer procedimento.',
  },
  {
    step: 3,
    title: 'Execução minimamente invasiva',
    duration: 'Conforme seu plano',
    description:
      'Consultas sem pressa, pontuais e com anestesia eletrônica controlada. Priorizamos a preservação da estrutura dentária natural e o conforto durante toda a sessão.',
  },
  {
    step: 4,
    title: 'Manutenção preventiva programada',
    duration: 'A cada 6 meses',
    description:
      'Após a conclusão do tratamento, monitoramos a estabilidade do sorriso, a adaptação de lentes ou implantes e a saúde gengival para resultados duradouros.',
  },
];

export const CLINICIANS: Clinician[] = [
  {
    name: 'Dra. Camila Peixoto',
    cro: 'CRO-MG 48.210',
    role: 'Diretora clínica e especialista em Dentística Restauradora',
    bio: 'Mestre em Odontologia Restauradora pela UFMG com 13 anos de prática dedicada a lentes cerâmicas conservadoras, reabilitação estética e planejamento digital do sorriso.',
    focus: ['Lentes em porcelana', 'Planejamento digital 3D', 'Reabilitação estética'],
    image: assetUrl('images/dentist-lead.jpg'),
  },
  {
    name: 'Dr. Henrique Bastos',
    cro: 'CRO-MG 51.094',
    role: 'Especialista em Implantodontia e Cirurgia Guiada',
    bio: 'Pós-graduado em Implantodontia Digital e Periodontia Clínica. Conduz reabilitações unitárias e protocolos sobre implantes com foco em precisão cirúrgica e preservação tecidual.',
    focus: ['Implantes guiados', 'Prótese sobre implante', 'Saúde periodontal'],
  },
  {
    name: 'Dra. Beatriz Lacerda',
    cro: 'CRO-MG 53.772',
    role: 'Especialista em Ortodontia Digital e Harmonização Orofacial',
    bio: 'Dedicada a tratamentos ortodônticos com alinhadores transparentes em adultos e protocolos conservadores para bruxismo, sorriso gengival e equilíbrio labial.',
    focus: ['Alinhadores invisíveis', 'Controle de bruxismo', 'Harmonização sutil'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Como funciona a primeira consulta de avaliação?',
    answer:
      'A primeira consulta dura cerca de 50 minutos. Realizamos conversa clínica detalhada, exame físico completo, fotografias de diagnóstico e escaneamento intraoral 3D quando necessário. Ao final, você já sai com uma visão clara da sua saúde bucal e das opções de tratamento.',
  },
  {
    question: 'As lentes de contato dental exigem desgaste excessivo dos dentes?',
    answer:
      'Não. Nossa conduta prioriza preparos ultraconservadores, restritos à camada superficial de esmalte apenas onde é biomecanicamente necessário. Quando o alinhamento prévio reduz o desgaste, sugerimos alguns meses de alinhadores antes das cerâmicas.',
  },
  {
    question: 'A clínica atende convênios odontológicos?',
    answer:
      'Atendemos de forma particular para dedicar tempo adequado a cada etapa e trabalhar com laboratórios cerâmicos de alta precisão. Emitimos toda a documentação clínica e nota fiscal para que pacientes com planos de livre escolha solicitem reembolso.',
  },
  {
    question: 'Tenho sensibilidade ou receio de ir ao dentista. Quais cuidados vocês adotam?',
    answer:
      'Utilizamos anestesia computadorizada de fluxo lento, profilaxia com água morna e consultas sem atraso nem sala de espera lotada. Você pode combinar pausas a qualquer momento durante o atendimento.',
  },
  {
    question: 'Quanto tempo leva um tratamento com alinhadores transparentes?',
    answer:
      'Casos leves de alinhamento anterior costumam levar entre 6 e 9 meses; correções moderadas ou de mordida variam entre 12 e 18 meses. A previsão exata de placas e prazo é mostrada na simulação digital antes do início.',
  },
];
