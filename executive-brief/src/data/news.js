export const news = [
  {
    id: '1',
    title: 'OpenAI lanca GPT-5 com capacidades multimodais revolucionarias',
    category: 'tech-global',
    type: 'internacional',
    summary: {
      lead: 'A OpenAI anunciou o lancamento do GPT-5, sua mais avancada IA generativa, com capacidades multimodais que permitem processar texto, imagem, audio e video simultaneamente. O modelo promete revolucionar a automacao de processos empresariais.',
      points: [
        'GPT-5 processa multiplos formatos de dados em tempo real',
        'Capacidade de raciocinio 10x superior ao GPT-4',
        'Integracao nativa com ferramentas empresariais',
        'Disponivel via API com precos competitivos',
        'Microsoft ja anunciou integracao com Azure e Office 365'
      ]
    },
    impact: {
      banking: {
        level: 'Critico',
        score: 95,
        description: 'O GPT-5 representa uma mudanca de paradigma para o setor bancario. A capacidade de processar documentos, analisar conversas e automatizar decisoes complexas pode reduzir custos operacionais em ate 40% nos proximos 3 anos.',
        actions: [
          'Avaliar pilotos de automacao com GPT-5 em areas de atendimento',
          'Revisar roadmap de transformacao digital',
          'Analisar impacto em workforce e plano de requalificacao',
          'Estudar casos de uso em analise de credito e fraude',
          'Engajar area juridica sobre riscos regulatorios'
        ],
        risks: [
          'Dependencia de fornecedor estrangeiro',
          'Riscos de seguranca e privacidade de dados',
          'Resistencia interna a adocao'
        ],
        opportunities: [
          'Reducao de 30-40% em custos de back-office',
          'Melhoria significativa na experiencia do cliente',
          'Novos produtos baseados em IA generativa',
          'Vantagem competitiva sobre concorrentes lentos'
        ]
      },
      varejo: {
        level: 'Alto',
        score: 85,
        description: 'Varejo pode usar GPT-5 para personalizar atendimento, automatizar SAC e criar campanhas de marketing hiperpersonalizadas.',
        actions: [
          'Implementar chatbots de proxima geracao',
          'Automatizar criacao de conteudo de marketing',
          'Personalizar recomendacoes de produtos'
        ],
        risks: [
          'Custo de implementacao pode ser elevado',
          'Necessidade de dados estruturados'
        ],
        opportunities: [
          'Aumento de conversao com personalizacao',
          'Reducao de custos com atendimento',
          'Criacao de experiencias omnichannel'
        ]
      },
      telecom: {
        level: 'Alto',
        score: 80,
        description: 'Telecom pode revolucionar atendimento ao cliente e otimizar operacoes de rede com IA avancada.',
        actions: [
          'Pilotar assistentes virtuais com GPT-5',
          'Automatizar diagnostico de problemas de rede'
        ],
        risks: [
          'Integracao com sistemas legados complexa',
          'Preocupacoes com privacidade de clientes'
        ],
        opportunities: [
          'Reducao drastica de churn',
          'Otimizacao de operacoes de campo'
        ]
      }
    },
    sources: [
      {
        type: 'principal',
        name: 'OpenAI Blog',
        url: 'https://openai.com/blog',
        reliability: 5
      },
      {
        type: 'secundaria',
        name: 'TechCrunch',
        url: 'https://techcrunch.com',
        reliability: 4
      },
      {
        type: 'analise',
        name: 'Gartner Research',
        url: 'https://gartner.com',
        reliability: 5
      }
    ],
    tags: ['IA Generativa', 'OpenAI', 'GPT-5', 'Automacao', 'Transformacao Digital'],
    readTime: 4,
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    breaking: true,
    audioUrl: '/audio/news-1.mp3',
    audioDuration: 320
  },
  {
    id: '2',
    title: 'Banco Central mantem Selic em 15% ao ano pela quarta vez',
    category: 'macroeconomia-credito',
    type: 'nacional',
    summary: {
      lead: 'O Comite de Politica Monetaria (Copom) decidiu manter a taxa Selic em 15% ao ano, citando persistencia da inflacao de servicos e incertezas no cenario fiscal. E a quarta reuniao consecutiva sem alteracao na taxa basica.',
      points: [
        'Copom mantem postura hawkish diante da inflacao',
        'Inflacao de servicos segue acima da meta',
        'Cenario fiscal incerto pressiona politica monetaria',
        'Projecoes indicam corte apenas no 2o semestre',
        'Spread bancario deve permanecer elevado'
      ]
    },
    impact: {
      banking: {
        level: 'Alto',
        score: 90,
        description: 'Manutencao da Selic em nivel elevado mantem margens de intermediacao financeira altas, mas limita crescimento de credito. Inadimplencia deve seguir pressionada.',
        actions: [
          'Revisar projecoes de crescimento de carteira',
          'Ajustar politica de provisoes para inadimplencia',
          'Avaliar reprecificacao de produtos de credito',
          'Monitorar concorrencia em captacao',
          'Preparar comunicacao para investidores'
        ],
        risks: [
          'Aumento da inadimplencia em pessoas fisicas',
          'Desaceleracao do crescimento de credito',
          'Pressao sobre qualidade de ativos'
        ],
        opportunities: [
          'Margens de intermediacao elevadas',
          'Demanda por produtos de renda fixa',
          'Captacao via depositos remunerados',
          'Cross-sell de produtos de investimento'
        ]
      },
      varejo: {
        level: 'Critico',
        score: 92,
        description: 'Juros altos continuam impactando consumo das familias e encarecendo capital de giro do varejo.',
        actions: [
          'Revisar politica de parcelamento',
          'Negociar melhores condicoes com bancos',
          'Focar em vendas a vista com desconto'
        ],
        risks: [
          'Reducao do poder de compra',
          'Aumento de inadimplencia de clientes',
          'Encarecimento de estoques'
        ],
        opportunities: [
          'Parcerias com fintechs para credito',
          'Programas de fidelidade mais atrativos'
        ]
      },
      telecom: {
        level: 'Medio',
        score: 55,
        description: 'Impacto moderado em telecom, com possivel reducao de upgrades de planos por consumidores.',
        actions: [
          'Monitorar churn em planos premium',
          'Oferecer opcoes de downgrade controlado'
        ],
        risks: [
          'Migracao para planos mais baratos'
        ],
        opportunities: [
          'Servicos essenciais mantem demanda'
        ]
      }
    },
    sources: [
      {
        type: 'principal',
        name: 'Banco Central do Brasil',
        url: 'https://bcb.gov.br',
        reliability: 5
      },
      {
        type: 'secundaria',
        name: 'Valor Economico',
        url: 'https://valor.com.br',
        reliability: 4
      },
      {
        type: 'analise',
        name: 'Itau BBA Research',
        url: 'https://itau.com.br',
        reliability: 4
      }
    ],
    tags: ['Selic', 'Copom', 'Politica Monetaria', 'Inflacao', 'Credito'],
    readTime: 3,
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    breaking: false,
    audioUrl: '/audio/news-2.mp3',
    audioDuration: 240
  },
  {
    id: '3',
    title: 'Google anuncia novo chip quantico Willow com 105 qubits',
    category: 'tech-global',
    type: 'internacional',
    summary: {
      lead: 'O Google revelou o Willow, seu mais avancado chip quantico com 105 qubits funcionais. O processador conseguiu resolver em 5 minutos um problema que levaria 10 septilhoes de anos em supercomputadores convencionais.',
      points: [
        'Willow tem 105 qubits com taxa de erro reduzida',
        'Marco na correcao de erros quanticos',
        'Aplicacoes em criptografia e simulacao molecular',
        'Disponivel para parceiros de pesquisa em 2025',
        'IBM e Microsoft aceleram proprios programas'
      ]
    },
    impact: {
      banking: {
        level: 'Medio',
        score: 60,
        description: 'Computacao quantica ainda esta distante de aplicacoes comerciais massivas, mas bancos devem comecar a preparar infraestrutura de seguranca quantum-safe.',
        actions: [
          'Iniciar estudos sobre criptografia pos-quantica',
          'Mapear sistemas criticos dependentes de RSA/ECC',
          'Acompanhar evolucao de padroes do NIST',
          'Avaliar pilotos com fornecedores de quantum'
        ],
        risks: [
          'Sistemas atuais de criptografia vulneraveis no futuro',
          'Custo elevado de migracao',
          'Escassez de talentos especializados'
        ],
        opportunities: [
          'Otimizacao de portfolios de investimento',
          'Deteccao avancada de fraudes',
          'Precificacao de derivativos complexos',
          'Lideranca em inovacao no setor'
        ]
      },
      varejo: {
        level: 'Baixo',
        score: 30,
        description: 'Impacto limitado no curto prazo para varejo, mas logistica e supply chain podem se beneficiar futuramente.',
        actions: [
          'Monitorar evolucao da tecnologia',
          'Participar de consorcio de pesquisa'
        ],
        risks: [
          'Investimento prematuro sem retorno'
        ],
        opportunities: [
          'Otimizacao de rotas e estoques no longo prazo'
        ]
      },
      telecom: {
        level: 'Medio',
        score: 65,
        description: 'Telecom precisa acompanhar de perto para preparar redes de comunicacao quantum-safe.',
        actions: [
          'Estudar QKD (Quantum Key Distribution)',
          'Avaliar infraestrutura de fibra otica'
        ],
        risks: [
          'Vulnerabilidades em redes atuais'
        ],
        opportunities: [
          'Novos servicos de comunicacao segura',
          'Parcerias com centros de pesquisa'
        ]
      }
    },
    sources: [
      {
        type: 'principal',
        name: 'Google AI Blog',
        url: 'https://ai.googleblog.com',
        reliability: 5
      },
      {
        type: 'secundaria',
        name: 'Nature',
        url: 'https://nature.com',
        reliability: 5
      },
      {
        type: 'analise',
        name: 'MIT Technology Review',
        url: 'https://technologyreview.com',
        reliability: 4
      }
    ],
    tags: ['Computacao Quantica', 'Google', 'Criptografia', 'Inovacao', 'Hardware'],
    readTime: 4,
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    breaking: false,
    audioUrl: '/audio/news-3.mp3',
    audioDuration: 280
  },
  {
    id: '4',
    title: 'Nubank atinge 100 milhoes de clientes na America Latina',
    category: 'setor-bancario',
    type: 'nacional',
    summary: {
      lead: 'O Nubank atingiu a marca de 100 milhoes de clientes na America Latina, consolidando-se como o maior banco digital do mundo fora da Asia. O Brasil representa 85 milhoes de clientes, enquanto Mexico e Colombia somam 15 milhoes.',
      points: [
        'Brasil: 85 milhoes de clientes ativos',
        'Mexico: 9 milhoes de clientes',
        'Colombia: 6 milhoes de clientes',
        'Receita por cliente cresce 25% ao ano',
        'Lucro liquido de R$ 2,8 bilhoes em 2024'
      ]
    },
    impact: {
      banking: {
        level: 'Critico',
        score: 92,
        description: 'O crescimento do Nubank pressiona bancos incumbentes a acelerar transformacao digital e revisar modelos de precificacao. A competicao por clientes de alta renda se intensifica.',
        actions: [
          'Acelerar lancamento de produtos digitais',
          'Revisar politica de tarifas e taxas',
          'Investir em experiencia do usuario',
          'Fortalecer programa de fidelidade',
          'Avaliar estrategia de aquisicoes de fintechs'
        ],
        risks: [
          'Perda de market share em contas digitais',
          'Migracao de clientes jovens',
          'Pressao sobre receitas de tarifas',
          'Dificuldade de competir em agilidade'
        ],
        opportunities: [
          'Diferenciacao por relacionamento e assessoria',
          'Foco em produtos de maior valor agregado',
          'Parcerias estrategicas com fintechs',
          'Expansao de banking as a service'
        ]
      },
      varejo: {
        level: 'Medio',
        score: 50,
        description: 'Varejo pode se beneficiar de mais opcoes de pagamento e credito para consumidores.',
        actions: [
          'Integrar pagamentos via Nubank',
          'Negociar taxas competitivas de MDR'
        ],
        risks: [
          'Dependencia de poucos provedores'
        ],
        opportunities: [
          'Acesso a mais consumidores bancarizados',
          'Parcerias de co-brand'
        ]
      },
      telecom: {
        level: 'Baixo',
        score: 35,
        description: 'Impacto indireto, com possibilidade de parcerias para servicos financeiros.',
        actions: [
          'Explorar parcerias com Nubank'
        ],
        risks: [
          'Competicao indireta em servicos digitais'
        ],
        opportunities: [
          'Integracao de servicos financeiros e telecom'
        ]
      }
    },
    sources: [
      {
        type: 'principal',
        name: 'Nubank RI',
        url: 'https://ri.nubank.com.br',
        reliability: 5
      },
      {
        type: 'secundaria',
        name: 'Bloomberg',
        url: 'https://bloomberg.com',
        reliability: 5
      },
      {
        type: 'analise',
        name: 'JP Morgan Research',
        url: 'https://jpmorgan.com',
        reliability: 4
      }
    ],
    tags: ['Nubank', 'Fintech', 'Banking Digital', 'Competicao', 'America Latina'],
    readTime: 3,
    publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    breaking: true,
    audioUrl: '/audio/news-4.mp3',
    audioDuration: 260
  },
  {
    id: '5',
    title: 'Trump anuncia recuo parcial em tarifas sobre produtos chineses',
    category: 'geopolitica',
    type: 'internacional',
    summary: {
      lead: 'O presidente Donald Trump anunciou reducao de tarifas sobre produtos chineses de 145% para 80%, apos pressao da industria americana e sinais de desaceleracao economica. A medida entra em vigor em 30 dias.',
      points: [
        'Tarifas reduzidas de 145% para 80%',
        'Setor de tecnologia sera mais beneficiado',
        'China deve responder com medidas reciprocas',
        'Mercados globais reagem positivamente',
        'Analistas veem janela para novo acordo comercial'
      ]
    },
    impact: {
      banking: {
        level: 'Medio',
        score: 55,
        description: 'Reducao de tensoes comerciais melhora perspectiva para mercados emergentes e pode beneficiar fluxo de investimentos para o Brasil.',
        actions: [
          'Revisar exposicao a empresas exportadoras',
          'Avaliar oportunidades em cambio',
          'Monitorar impacto em commodities',
          'Atualizar cenarios macroeconomicos'
        ],
        risks: [
          'Volatilidade cambial de curto prazo',
          'Incerteza sobre proximos passos da guerra comercial',
          'Impacto em clientes do agronegocio'
        ],
        opportunities: [
          'Aumento de IPOs e M&As no Brasil',
          'Fluxo de investimento estrangeiro',
          'Valorizacao de ativos brasileiros',
          'Demanda por hedge cambial'
        ]
      },
      varejo: {
        level: 'Alto',
        score: 75,
        description: 'Reducao de tarifas pode baratear produtos importados e componentes eletronicos.',
        actions: [
          'Negociar antecipadamente com fornecedores',
          'Avaliar estoque de produtos importados',
          'Revisar precificacao de eletronicos'
        ],
        risks: [
          'Incerteza sobre duracao da medida',
          'Variacao cambial'
        ],
        opportunities: [
          'Reducao de custos de importacao',
          'Margem maior em eletronicos',
          'Novos fornecedores chineses'
        ]
      },
      telecom: {
        level: 'Alto',
        score: 70,
        description: 'Equipamentos de rede e smartphones podem ter custos reduzidos.',
        actions: [
          'Renegociar contratos com Huawei/ZTE',
          'Avaliar investimentos em 5G',
          'Revisar CAPEX planejado'
        ],
        risks: [
          'Restricoes de seguranca em equipamentos chineses'
        ],
        opportunities: [
          'Reducao de custos de infraestrutura',
          'Aceleracao de deployment 5G'
        ]
      }
    },
    sources: [
      {
        type: 'principal',
        name: 'White House',
        url: 'https://whitehouse.gov',
        reliability: 5
      },
      {
        type: 'secundaria',
        name: 'Reuters',
        url: 'https://reuters.com',
        reliability: 5
      },
      {
        type: 'analise',
        name: 'Goldman Sachs Research',
        url: 'https://goldmansachs.com',
        reliability: 4
      }
    ],
    tags: ['Guerra Comercial', 'EUA', 'China', 'Tarifas', 'Comercio Internacional'],
    readTime: 4,
    publishedAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
    breaking: false,
    audioUrl: '/audio/news-5.mp3',
    audioDuration: 300
  }
];

export const getNewsById = (id) => news.find(n => n.id === id);

export const getNewsByCategory = (categoryId) => news.filter(n => n.category === categoryId);

export const getBreakingNews = () => news.filter(n => n.breaking);

export const getTopNews = (limit = 5) => news.slice(0, limit);

export const getNewsCountByCategory = (categoryId) => news.filter(n => n.category === categoryId).length;
