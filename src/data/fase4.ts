import { Phase } from '../types/curriculum';

export const fase4: Phase = {
  id: 'fase-4',
  number: 4,
  title: 'Renda Variável e Diversificação',
  shortTitle: 'Renda Variável',
  description:
    'Como se tornar sócio de empresas e imóveis pela B3, investir no exterior com simplicidade e combinar ativos para reduzir riscos sem travar o crescimento.',
  accent: 'violet',
  stage: 2,
  topics: [
    {
      id: 'acoes-fundamentos',
      phaseId: 'fase-4',
      order: 13,
      title: 'Ações: valorização, dividendos e riscos',
      shortTitle: 'Ações na Prática',
      subtitle:
        'O que significa virar sócio de uma empresa na B3, diferença entre ações ON e PN, como nasce o lucro e por que preços oscilam no curto prazo.',
      readingTimeMinutes: 14,
      iconName: 'TrendingUp',
      stage: 2,
      branchLabel: 'Participação Societária',
      keyTerms: ['b3', 'dividendos', 'cvm'],
      plannedTopics: [
        'Ação não é bilhete de loteria: participação real no patrimônio e lucro de negócios',
        'Códigos da B3, lote padrão vs. mercado fracionário (ex: ITUB4 vs. ITUB4F)',
        'Ações ordinárias (ON - final 3), preferenciais (PN - final 4) e Units (11)',
        'Formas de ganhar: valorização da cota, dividendos e JCP — e riscos reais',
      ],
    },
    {
      id: 'fiis-renda-passiva',
      phaseId: 'fase-4',
      order: 14,
      title: 'Fundos Imobiliários (FIIs) e renda passiva',
      shortTitle: 'Fundos Imobiliários (FIIs)',
      subtitle:
        'Investir em galpões, shoppings e papéis imobiliários recebendo rendimentos mensais — sem dor de cabeça com inquilino, mas com riscos próprios.',
      readingTimeMinutes: 12,
      iconName: 'Building',
      stage: 2,
      branchLabel: 'Imóveis na Bolsa',
      keyTerms: ['fii', 'dividendos', 'b3', 'ipca'],
      plannedTopics: [
        'FIIs de tijolo, FIIs de papel (CRI) e fundos de fundos (FoFs)',
        'Regra de distribuição de 95% do lucro semestral e rendimentos mensais',
        'Indicadores básicos para iniciantes: vacância, P/VP e Dividend Yield',
        'Armadilha do rendimento alto artificial em FIIs alavancados ou com inadimplência',
      ],
    },
    {
      id: 'etfs-bdrs-fundos',
      phaseId: 'fase-4',
      order: 15,
      title: 'ETFs, BDRs e Fundos de Investimento',
      shortTitle: 'ETFs, BDRs e Fundos',
      subtitle:
        'Veículos prontos de diversificação no Brasil e no exterior: compare gestão passiva (ETFs) vs. gestão ativa (fundos tradicionais) e recibos internacionais.',
      readingTimeMinutes: 12,
      iconName: 'Globe',
      stage: 2,
      branchLabel: 'Cestas e Globalização',
      keyTerms: ['etf', 'b3', 'cvm'],
      plannedTopics: [
        'ETFs: como funcionam, vantagens de custo e principais índices (Ibovespa, S&P 500, global)',
        'BDRs: como investir em empresas estrangeiras negociadas em reais na B3',
        'Fundos de investimento (RF, Multimercado, Ações): cotas, gestor e administrador',
        'Exposição cambial: como o dólar ajuda a proteger uma carteira brasileira',
      ],
    },
    {
      id: 'alocacao-diversificacao',
      phaseId: 'fase-4',
      order: 16,
      title: 'Alocação de ativos e diversificação inteligente',
      shortTitle: 'Alocação e Diversificação',
      subtitle:
        'A decisão que mais explica o resultado de longo prazo: como distribuir percentuais entre classes descorrelacionadas em vez de "pulverizar" a carteira.',
      readingTimeMinutes: 13,
      iconName: 'PieChart',
      stage: 2,
      branchLabel: 'Construção de Carteira',
      keyTerms: ['suitability', 'etf', 'tesouro-direto', 'fii'],
      plannedTopics: [
        'Diversificação real vs. pulverização: por que 10 ativos iguais não protegem',
        'Correlação entre classes: renda fixa, inflação, ações Brasil, FIIs e exterior',
        'Exemplos didáticos de carteiras por perfil (Conservador, Moderado e Arrojado)',
        'Como montar uma carteira simples de acompanhar sem virar analista em tempo integral',
      ],
    },
  ],
};
