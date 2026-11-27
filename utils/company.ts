// Fonte única das informações institucionais. Só incluir dados confirmados.
// Ao alterar, atualizar também public/llms.txt, public/sitemap.xml e public/robots.txt.
export const company = {
  name: 'EasyIA',
  url: 'https://easyiasite.com',
  logo: 'https://easyiasite.com/logo.png',
  description:
    'A EasyIA é uma empresa de Blumenau (SC) que desenvolve sistemas sob medida com inteligência artificial, agentes de IA, automações e integrações para operações empresariais.',
  city: 'Blumenau',
  region: 'SC',
  country: 'BR',
  whatsapp: 'https://wa.me/554788353116',
  sameAs: ['https://www.linkedin.com/company/easyia-log', 'https://www.instagram.com/easyia_/'],
  expertise: [
    'Desenvolvimento de sistemas com inteligência artificial',
    'Engenharia de inteligência artificial',
    'Agentes de IA',
    'Automação de processos empresariais',
    'Integração de sistemas e APIs',
    'Inteligência artificial aplicada à indústria'
  ],
  services: [
    { name: 'Sistemas sob medida', description: 'Plataformas, portais, CRMs e ERPs internos desenvolvidos para a operação de cada empresa.' },
    { name: 'Atendimento com IA', description: 'Triagem, respostas e encaminhamentos automáticos no WhatsApp, site e redes sociais.' },
    { name: 'Dashboards inteligentes', description: 'Indicadores em tempo real com alertas automáticos e visão executiva.' },
    { name: 'Automação de rotinas', description: 'Automação de tarefas repetitivas e fluxos operacionais.' },
    { name: 'Integrações e dados', description: 'Integração de APIs, bancos de dados, CRM e ERP.' },
    { name: 'Análise preditiva', description: 'Previsão de demanda e tendências com machine learning.' }
  ]
}
