export interface LandingPageContent {
  whatsappPhone: string;
  whatsappMessage: string;
  hero: {
    headline: string;
    subheadline: string;
    bullets: string[];
    ctaText: string;
  };
  authority: {
    title: string;
    description: string;
  };
  learningTopics: string[];
  diferencials: string[];
  modules: Array<{
    title: string;
    topics: string[];
  }>;
  audience: string[];
  finalResult: string;
  dates: string[];
  workload: string;
  format: string;
  finalCta: {
    urgencyText: string;
    buttonText: string;
  };
  footer: {
    brand: string;
    supportText: string;
    email: string;
    instagram: string;
    legalText: string;
  };
}

export const landingPageContent: LandingPageContent = {
  whatsappPhone: '5511999999999',
  whatsappMessage:
    'Olá! Quero me inscrever no curso presencial de Pilates clínico. Pode me passar as próximas informações?',
  hero: {
    headline:
      'Pare de se sentir insegura ao atender pacientes com dor e se torne referência em Pilates clínico',
    subheadline:
      'Aprenda na prática como avaliar, tratar e evoluir pacientes com dor com segurança - mesmo que você ainda não se sinta confiante no atendimento clínico',
    bullets: [
      'Curso 100% presencial (36h) com prática real',
      'Método direto ao ponto, sem teoria desnecessária',
      'Focado em pacientes com dor (não é Pilates genérico)'
    ],
    ctaText: 'Quero garantir minha vaga no WhatsApp agora'
  },
  authority: {
    title: 'Formação profissional com foco em prática clínica real',
    description:
      'Este curso foi desenvolvido para profissionais que desejam atuar com mais segurança no atendimento de pacientes com dor, aplicando um método estruturado e testado no dia a dia clínico.'
  },
  learningTopics: [
    'Avaliar corretamente pacientes com dor',
    'Montar condutas eficazes',
    'Aplicar Pilates de forma clínica',
    'Conduzir aulas com resultado',
    'Se tornar uma profissional mais valorizada'
  ],
  diferencials: [
    'Casos clínicos reais',
    'Ficha de avaliação pronta',
    'Certificado',
    'Estágio supervisionado (opcional)',
    'Ensino prático'
  ],
  modules: [
    {
      title: 'Módulo 1',
      topics: [
        'História e princípios do Pilates',
        'Mat Pilates na prática',
        'Uso de equipamentos'
      ]
    },
    {
      title: 'Módulo 2',
      topics: [
        'Pilates aplicado à dor',
        'Lombalgia, hérnia, ciatalgia',
        'Estratégias de alívio da dor',
        'O que evitar',
        'Como conduzir pacientes com segurança'
      ]
    }
  ],
  audience: [
    'Fisioterapeutas',
    'Educadores físicos',
    'Profissionais que querem atuar com Pilates clínico'
  ],
  finalResult:
    'Sair preparada para atender pacientes com dor com segurança, gerar resultados reais, fidelizar alunos e aumentar seu faturamento com mais confiança no que faz.',
  dates: ['01 a 03 de maio', '08 a 10 de maio'],
  workload: '36h',
  format: 'Presencial',
  finalCta: {
    urgencyText: 'Vagas limitadas para a próxima turma',
    buttonText: 'Quero garantir minha vaga antes que acabe'
  },
  footer: {
    brand: 'Pilates Clínico Presencial',
    supportText:
      'Formação para profissionais que querem atender pacientes com dor com segurança, resultado e confiança clínica.',
    email: 'contato@pilatesclinico.com.br',
    instagram: '@pilatesclinico.oficial',
    legalText: '© 2026 Pilates Clínico. Todos os direitos reservados.'
  }
};
