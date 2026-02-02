export const sectors = [
  {
    id: 'banking',
    name: 'Banking',
    icon: '🏦',
    description: 'Bancos e instituicoes financeiras'
  },
  {
    id: 'varejo',
    name: 'Varejo',
    icon: '🛒',
    description: 'Comercio e varejo'
  },
  {
    id: 'telecom',
    name: 'Telecom',
    icon: '📱',
    description: 'Telecomunicacoes'
  },
  {
    id: 'energia',
    name: 'Energia',
    icon: '⚡',
    description: 'Setor energetico'
  },
  {
    id: 'saude',
    name: 'Saude',
    icon: '🏥',
    description: 'Saude e farma'
  },
  {
    id: 'industria',
    name: 'Industria',
    icon: '🏭',
    description: 'Industria e manufatura'
  },
  {
    id: 'tecnologia',
    name: 'Tecnologia',
    icon: '💻',
    description: 'Empresas de tecnologia'
  },
  {
    id: 'servicos-financeiros',
    name: 'Servicos Financeiros',
    icon: '💰',
    description: 'Seguradoras, gestoras e fintechs'
  },
  {
    id: 'seguros',
    name: 'Seguros',
    icon: '🛡️',
    description: 'Seguradoras e resseguros'
  }
];

export const getSectorById = (id) => sectors.find(s => s.id === id);
