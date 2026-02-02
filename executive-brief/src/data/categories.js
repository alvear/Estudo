export const categories = [
  // Internacional
  {
    id: 'tech-global',
    name: 'Tecnologia Global',
    icon: '💻',
    type: 'internacional',
    description: 'Tendencias e inovacoes tecnologicas mundiais'
  },
  {
    id: 'geopolitica',
    name: 'Geopolitica e Seguranca',
    icon: '🌍',
    type: 'internacional',
    description: 'Conflitos, acordos e seguranca internacional'
  },
  {
    id: 'macroeconomia-global',
    name: 'Macroeconomia Global',
    icon: '📊',
    type: 'internacional',
    description: 'Indicadores e tendencias economicas mundiais'
  },
  {
    id: 'esg-global',
    name: 'ESG Global',
    icon: '🌱',
    type: 'internacional',
    description: 'Sustentabilidade e responsabilidade corporativa'
  },
  {
    id: 'regulacao-global',
    name: 'Regulacao Global',
    icon: '⚖️',
    type: 'internacional',
    description: 'Leis e regulamentacoes internacionais'
  },
  {
    id: 'inovacao-financeira',
    name: 'Inovacao Financeira',
    icon: '🚀',
    type: 'internacional',
    description: 'Fintechs, cripto e novos modelos financeiros'
  },
  {
    id: 'trabalho-global',
    name: 'Trabalho e Talento Global',
    icon: '👥',
    type: 'internacional',
    description: 'Tendencias de trabalho e gestao de talentos'
  },
  // Nacional
  {
    id: 'setor-bancario',
    name: 'Setor Bancario',
    icon: '🏦',
    type: 'nacional',
    description: 'Noticias do sistema financeiro brasileiro'
  },
  {
    id: 'tech-brasil',
    name: 'Tecnologia Brasil',
    icon: '💻',
    type: 'nacional',
    description: 'Ecossistema tech e startups brasileiras'
  },
  {
    id: 'politica-regulacao',
    name: 'Politica e Regulacao',
    icon: '🏛️',
    type: 'nacional',
    description: 'Decisoes politicas e regulatorias nacionais'
  },
  {
    id: 'macroeconomia-credito',
    name: 'Macroeconomia e Credito',
    icon: '💰',
    type: 'nacional',
    description: 'Economia brasileira e mercado de credito'
  },
  {
    id: 'automacao-ia',
    name: 'Automacao e IA Financeira',
    icon: '🤖',
    type: 'nacional',
    description: 'Inteligencia artificial no setor financeiro'
  },
  {
    id: 'esg-brasil',
    name: 'ESG Brasil',
    icon: '🌿',
    type: 'nacional',
    description: 'Sustentabilidade corporativa no Brasil'
  },
  {
    id: 'talento-cultura',
    name: 'Talento e Cultura',
    icon: '👔',
    type: 'nacional',
    description: 'Gestao de pessoas e cultura organizacional'
  },
  {
    id: 'infraestrutura-cloud',
    name: 'Infraestrutura e Cloud',
    icon: '☁️',
    type: 'nacional',
    description: 'Computacao em nuvem e infraestrutura de TI'
  }
];

export const getCategoryById = (id) => categories.find(c => c.id === id);

export const getCategoriesByType = (type) => categories.filter(c => c.type === type);
