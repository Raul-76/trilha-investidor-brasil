import { Phase } from '../types/curriculum';

export const fase5: Phase = {
  id: 'fase-5',
  number: 5,
  title: 'Impostos, Custos e Execução',
  shortTitle: 'Impostos e Execução',
  description:
    'O que separa a teoria do dinheiro líquido no bolso: regras tributárias, taxas silenciosas que corroem retornos e o método prático para investir todo mês.',
  accent: 'rose',
  stage: 2,
  topics: [
    {
      id: 'impostos-isencoes',
      phaseId: 'fase-5',
      order: 17,
      title: 'Tabela regressiva de IR, IOF, isenções e come-cotas',
      shortTitle: 'Impostos e Isenções',
      subtitle:
        'Domine a tributação de renda fixa, fundos e bolsa no Brasil para não pagar imposto à toa nem cair na malha fina.',
      readingTimeMinutes: 14,
      iconName: 'Receipt',
      stage: 2,
      branchLabel: 'Tributação',
      keyTerms: ['tabela-regressiva-ir', 'iof', 'lci-lca', 'fii', 'dividendos'],
      plannedTopics: [
        'Tabela regressiva de IR (22,5% a 15%) e tabela regressiva de IOF (0 a 29 dias)',
        'Isenções reais: LCI/LCA, CRI/CRA, debêntures incentivadas, dividendos, FIIs e vendas de ações até R$ 20 mil/mês',
        'Como funciona o come-cotas semestral em fundos abertos (maio e novembro)',
        'IR retido na fonte vs. DARF mensal: quando o investidor precisa recolher manualmente',
      ],
    },
    {
      id: 'taxas-escondidas',
      phaseId: 'fase-5',
      order: 18,
      title: 'Taxas escondidas: administração, performance, custódia e spread',
      shortTitle: 'Taxas Escondidas',
      subtitle:
        'Como pequenas taxas percentuais (1% ou 2% ao ano) parecem inofensivas no primeiro mês, mas consomem dezenas de milhares de reais em 20 anos.',
      readingTimeMinutes: 11,
      iconName: 'Percent',
      stage: 2,
      branchLabel: 'Eficiência de Custos',
      keyTerms: ['custodia', 'spread', 'juros-compostos'],
      plannedTopics: [
        'Taxa de administração e taxa de performance (linha d’água e benchmark)',
        'Taxa de custódia da B3 no Tesouro Direto e emolumentos na bolsa',
        'Spread embutido em renda fixa bancária, câmbio e COEs',
        'Simulação numérica: o impacto composto de 2% de taxa ao ano em 20 anos',
      ],
    },
    {
      id: 'primeiro-aporte-rebalanceamento',
      phaseId: 'fase-5',
      order: 19,
      title: 'Passo a passo: primeiro aporte e rebalanceamento da carteira',
      shortTitle: 'Primeiro Aporte e Rebalanceamento',
      subtitle:
        'Um roteiro prático e replicável para sair do zero com segurança, automatizar aportes mensais e manter a carteira nos trilhos sem emoção.',
      readingTimeMinutes: 12,
      iconName: 'Rocket',
      stage: 2,
      branchLabel: 'Plano de Ação',
      keyTerms: ['reserva-emergencia', 'b3', 'custodia', 'suitability'],
      plannedTopics: [
        'Checklist pré-voo: dívidas caras zeradas, reserva estruturada e conta em corretora regulada',
        'Passo a passo do primeiro aporte (PIX/TED, ordem de compra, nota de corretagem e conferência na B3)',
        'Rebalanceamento inteligente usando novos aportes (comprando o que ficou para trás sem girar patrimônio)',
        'Rotina anual do investidor tranquilo: revisão de objetivos e Declaração do IR',
      ],
    },
  ],
};
