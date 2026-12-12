import { GlossaryTerm } from '../types/curriculum';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'reserva-emergencia',
    term: 'Reserva de Emergência',
    aliases: ['reserva de emergência'],
    category: 'Base e Matemática',
    shortDefinition:
      'Colchão financeiro de 3 a 12 meses de despesas essenciais, mantido em investimento seguro e com resgate imediato.',
    fullDefinition:
      'É o dinheiro separado exclusivamente para cobrir imprevistos reais (perda de renda, problemas de saúde, reparos urgentes) sem precisar recorrer a dívidas caras como cheque especial ou cartão de crédito. Deve priorizar segurança e liquidez diária, nunca busca por rentabilidade máxima.',
    example:
      'Se seus custos fixos mensais somam R$ 3.500 e você é assalariado CLT, uma reserva de 6 meses equivale a R$ 21.000 aplicados em Tesouro Selic ou CDB 100% do CDI com liquidez diária.',
    relatedTopicId: 'organizacao-reserva',
  },
  {
    id: 'liquidez-diaria',
    term: 'Liquidez Diária',
    aliases: ['liquidez diária', 'liquidez', 'D+0', 'D+1'],
    category: 'Base e Matemática',
    shortDefinition:
      'Facilidade e velocidade com que um investimento volta a ser dinheiro disponível na sua conta corrente.',
    fullDefinition:
      'Liquidez mede quão rápido você consegue transformar um ativo em dinheiro sem perder valor relevante na venda. Liquidez diária significa poder solicitar o resgate em qualquer dia útil, recebendo no mesmo dia (D+0) ou no próximo dia útil (D+1).',
    example:
      'Um CDB com liquidez diária permite resgatar R$ 1.000 hoje e usar amanhã; já um imóvel pode levar meses para ser vendido pelo preço justo (baixa liquidez).',
    relatedTopicId: 'tripe-investimentos',
  },
  {
    id: 'inflacao',
    term: 'Inflação',
    aliases: ['inflação', 'poder de compra'],
    category: 'Base e Matemática',
    shortDefinition:
      'Aumento generalizado e contínuo dos preços de bens e serviços, que reduz o poder de compra do dinheiro ao longo do tempo.',
    fullDefinition:
      'Quando há inflação, cada nota de R$ 100 compra menos produtos no futuro do que compra hoje. Investir acima da inflação é o requisito mínimo para preservar e aumentar seu patrimônio real.',
    example:
      'Com inflação de 5% ao ano, uma compra de supermercado que custava R$ 1.000 passa a custar R$ 1.050 no ano seguinte.',
    relatedTopicId: 'inflacao-poder-compra',
  },
  {
    id: 'juros-compostos',
    term: 'Juros Compostos',
    aliases: ['juros compostos', 'juros sobre juros'],
    category: 'Base e Matemática',
    shortDefinition:
      'Regime de capitalização em que os juros de cada período passam a render novos juros nos períodos seguintes.',
    fullDefinition:
      'Diferente dos juros simples (que incidem sempre sobre o capital inicial), nos juros compostos o rendimento acumulado incorpora-se ao saldo principal, gerando crescimento exponencial ao longo do tempo — o famoso efeito bola de neve.',
    example:
      'R$ 10.000 a 1% ao mês viram R$ 10.100 no 1º mês; no 2º mês, o 1% incide sobre R$ 10.100 (rendendo R$ 101,00 em vez de R$ 100,00).',
    relatedTopicId: 'juros-simples-compostos',
  },
  {
    id: 'taxa-equivalente',
    term: 'Taxa Equivalente',
    aliases: ['taxas equivalentes', 'taxa equivalente'],
    category: 'Base e Matemática',
    shortDefinition:
      'Taxas expressas em prazos diferentes (ex: mensal e anual) que produzem exatamente o mesmo resultado sob juros compostos.',
    fullDefinition:
      'Em juros compostos, você não divide a taxa anual por 12 para achar a mensal. Uma taxa de 12% ao ano equivale a 0,9489% ao mês — e não a 1% ao mês (que na verdade equivale a 12,68% ao ano).',
    example:
      'Fórmula anual para mensal: (1 + taxa_anual)^(1/12) - 1.',
    relatedTopicId: 'taxas-equivalentes-real',
  },
  {
    id: 'rentabilidade-nominal',
    term: 'Rentabilidade Nominal',
    aliases: ['taxa nominal', 'rentabilidade nominal'],
    category: 'Base e Matemática',
    shortDefinition:
      'Percentual de retorno anunciado pelo investimento antes de descontar a inflação do período.',
    fullDefinition:
      'É o número que aparece na tela da corretora ou na lâmina do produto (por exemplo, "11% ao ano"). Sozinho, ele não diz se você realmente ficou mais rico, pois precisa ser comparado à inflação.',
    example:
      'Se seu dinheiro subiu de R$ 10.000 para R$ 11.000 em um ano, sua rentabilidade nominal foi de 10%.',
    relatedTopicId: 'taxas-equivalentes-real',
  },
  {
    id: 'rentabilidade-real',
    term: 'Rentabilidade Real',
    aliases: ['taxa real', 'rentabilidade real', 'ganho real'],
    category: 'Base e Matemática',
    shortDefinition:
      'Ganho efetivo de poder de compra depois de descontar a inflação do período (Equação de Fisher).',
    fullDefinition:
      'Mostra quanto seu dinheiro realmente cresceu acima da alta de preços. Não se calcula apenas subtraindo a inflação da taxa nominal, mas pela divisão: ((1 + nominal) / (1 + inflação)) - 1.',
    example:
      'Com retorno nominal líquido de 10% e inflação de 4,5%, o ganho real é ((1,10 / 1,045) - 1) = 5,26% — e não 5,50%.',
    relatedTopicId: 'taxas-equivalentes-real',
  },
  {
    id: 'risco-credito',
    term: 'Risco de Crédito',
    aliases: ['risco de crédito', 'calote'],
    category: 'Base e Matemática',
    shortDefinition:
      'Possibilidade de o emissor de um título (banco, empresa ou governo) não pagar o valor combinado no vencimento.',
    fullDefinition:
      'Todo investimento em renda fixa é, na prática, um empréstimo. O risco de crédito mede a chance de inadimplência de quem pegou seu dinheiro emprestado. Quanto maior o risco, maior o juro exigido pelo investidor.',
    example:
      'Um banco pequeno costuma pagar mais % do CDI em seus CDBs do que um grande banco ou o Tesouro Nacional para compensar um risco de crédito maior.',
    relatedTopicId: 'tripe-investimentos',
  },
  {
    id: 'margem-seguranca',
    term: 'Margem de Segurança',
    aliases: ['margem de segurança', 'margin of safety', 'colchão de segurança'],
    category: 'Base e Matemática',
    shortDefinition:
      'Folga deliberada de proteção contra erros de cálculo, imprevistos e cenários adversos — o princípio central de Benjamin Graham.',
    fullDefinition:
      'Cunhado por Benjamin Graham em O Investidor Inteligente, significa sempre deixar uma folga generosa entre o que você espera que dê certo e o que suporta se der errado. No orçamento pessoal, aparece ao dimensionar a reserva de emergência com sobra; nos investimentos, ao nunca pagar caro demais por um ativo nem assumir risco de perda permanente por poucos pontos extras de juro.',
    example:
      'Assim como um engenheiro projeta uma ponte para 15 toneladas onde só passam caminhões de 5 toneladas, manter 6 a 12 meses de despesas essenciais em reserva cria margem de segurança contra imprevistos.',
    relatedTopicId: 'tripe-investimentos',
  },
  {
    id: 'especulacao',
    term: 'Especulação (vs. Investimento)',
    aliases: ['especulação', 'especulador', 'investimento vs especulação'],
    category: 'Base e Matemática',
    shortDefinition:
      'Apostar na variação rápida de preço sem análise fundamentada, sem proteção do principal ou buscando ganhos irreais.',
    fullDefinition:
      'Segundo Benjamin Graham, um investimento legítimo exige três pilares simultâneos: análise criteriosa dos fatos, proteção do capital principal e retorno adequado. Qualquer operação fora desses três critérios — como comprar ativos da moda esperando vendê-los mais caros na semana seguinte — é especulação. Mesmo que dê lucro por sorte uma vez, continua sendo aposta de alto risco.',
    example:
      'Comprar um ativo desconhecido só porque dobrou de preço no mês passado, sem entender seu risco nem ter margem de segurança, é especulação — não investimento.',
    relatedTopicId: 'tripe-investimentos',
  },
  {
    id: 'ilusao-monetaria',
    term: 'Ilusão Monetária',
    aliases: ['ilusão monetária', 'money illusion'],
    category: 'Base e Matemática',
    shortDefinition:
      'Viés psicológico de avaliar o dinheiro pelo valor nominal (o número na tela), ignorando o impacto real da inflação.',
    fullDefinition:
      'Documentada pela economia comportamental (Shafir, Diamond & Tversky) e destacada por Jason Zweig em O Investidor Inteligente, a ilusão monetária faz o cérebro comemorar um ganho nominal de +10% num ano de inflação de 11% (perda real) mais do que um ganho de +2% com inflação zero (ganho real). É a armadilha que faz investidores olharem só a taxa "de vitrine" do banco.',
    example:
      'Ganhar 11% líquidos num ano em que o IPCA foi 12% aumenta o número no extrato, mas reduz em 0,89% o que você consegue comprar de verdade.',
    relatedTopicId: 'inflacao-poder-compra',
  },
  {
    id: 'custo-medio',
    term: 'Aportes Periódicos / Custo Médio',
    aliases: ['custo médio', 'dollar-cost averaging', 'DCA', 'aportes periódicos', 'aportes regulares'],
    category: 'Base e Matemática',
    shortDefinition:
      'Estratégia de investir uma quantia fixa em intervalos regulares (ex: todo mês), eliminando a tentativa de adivinhar o momento perfeito.',
    fullDefinition:
      'Conhecida em inglês como Dollar-Cost Averaging e recomendada por Benjamin Graham para o investidor comum, consiste em aportar um valor constante todo mês independentemente das notícias. Em ativos que oscilam, essa disciplina faz você comprar mais cotas quando os preços caem e menos quando estão caros, reduzindo o impacto emocional das crises.',
    example:
      'Investir R$ 500 todo dia 5 no piloto automático, faça chuva ou faça sol, costuma superar a maioria dos investidores que tentam "esperar a hora certa".',
    relatedTopicId: 'juros-simples-compostos',
  },
  {
    id: 'banco-central',
    term: 'Banco Central (BC)',
    aliases: ['Banco Central', 'Bacen', 'BC', 'Copom'],
    category: 'Mercado e Instituições',
    shortDefinition:
      'Autoridade monetária do Brasil, responsável por controlar a inflação, definir a taxa Selic e supervisionar os bancos.',
    fullDefinition:
      'O Banco Central do Brasil (BCB) executa a política monetária do país. Por meio do Copom (Comitê de Política Monetária), reúne-se a cada 45 dias para definir a meta da taxa Selic, influenciando juros de empréstimos e rendimentos da renda fixa.',
    example:
      'Quando a inflação sobe acima da meta, o Copom tende a elevar a Selic para desestimular o consumo financiado e conter os preços.',
    relatedTopicId: 'instituicoes-mercado',
  },
  {
    id: 'cvm',
    term: 'CVM',
    aliases: ['Comissão de Valores Mobiliários'],
    category: 'Mercado e Instituições',
    shortDefinition:
      'Comissão de Valores Mobiliários: órgão federal que regula, fiscaliza e pune irregularidades no mercado de capitais brasileiro.',
    fullDefinition:
      'A CVM protege os investidores ao exigir transparência de empresas listadas, fundos, corretoras e assessores. Antes de aplicar dinheiro em qualquer instituição ou oferta, o investidor deve conferir se ela tem registro na CVM.',
    example:
      'Empresas na bolsa são obrigadas pela CVM a divulgar balanços trimestrais e fatos relevantes ao mesmo tempo para todos os investidores.',
    relatedTopicId: 'instituicoes-mercado',
  },
  {
    id: 'b3',
    term: 'B3',
    aliases: ['Bolsa de Valores', 'Brasil, Bolsa, Balcão'],
    category: 'Mercado e Instituições',
    shortDefinition:
      'A bolsa de valores oficial do Brasil (Brasil, Bolsa, Balcão), onde são negociados ações, FIIs, ETFs e registrados títulos de renda fixa.',
    fullDefinition:
      'A B3 fornece a infraestrutura tecnológica de negociação, liquidação e custódia centralizada. É também na Área do Investidor da B3 (ligada ao seu CPF) que você confere todos os seus títulos, mesmo que use várias corretoras.',
    example:
      'Se uma corretora encerrar atividades, suas ações e títulos públicos continuam registrados no seu CPF dentro da B3.',
    relatedTopicId: 'instituicoes-mercado',
  },
  {
    id: 'custodia',
    term: 'Custódia',
    aliases: ['custodiante', 'taxa de custódia'],
    category: 'Mercado e Instituições',
    shortDefinition:
      'Guarda formal e registro oficial dos seus títulos e ações em seu CPF junto à B3 ou instituição registradora.',
    fullDefinition:
      'A corretora é a ponte que conecta você ao mercado, mas os ativos ficam registrados sob custódia em seu nome (CPF). Isso separa o patrimônio do investidor do patrimônio da corretora.',
    example:
      'No Tesouro Direto, a B3 cobra uma taxa de custódia de 0,20% ao ano sobre o valor investido (com isenção para até R$ 10.000 no Tesouro Selic).',
    relatedTopicId: 'instituicoes-mercado',
  },
  {
    id: 'selic',
    term: 'Taxa Selic',
    aliases: ['Selic', 'Selic Meta', 'Selic Over'],
    category: 'Indexadores',
    shortDefinition:
      'Taxa básica de juros da economia brasileira, definida pelo Banco Central a cada 45 dias.',
    fullDefinition:
      'Sigla para Sistema Especial de Liquidação e de Custódia. A Selic Meta serve como referência para todas as outras taxas do país: empréstimos, financiamentos, títulos públicos (Tesouro Selic) e a remuneração do CDI.',
    example:
      'Quando a Selic Meta está em 11,25% ao ano, a Selic Over (praticada diariamente no mercado) costuma ficar em 11,15% ao ano.',
    relatedTopicId: 'principais-indexadores',
  },
  {
    id: 'cdi',
    term: 'CDI',
    aliases: ['Certificado de Depósito Interbancário', 'DI', 'Taxa DI'],
    category: 'Indexadores',
    shortDefinition:
      'Taxa média dos empréstimos curtíssimos (1 dia) feitos entre bancos; acompanha a Selic de perto e é o principal termômetro da renda fixa.',
    fullDefinition:
      'Por regra do Banco Central, os bancos precisam fechar o dia com caixa positivo. Para isso, emprestam dinheiro entre si usando Certificados de Depósito Interbancário (CDI). A Taxa DI diária fica historicamente cerca de 0,10 ponto percentual abaixo da Selic Meta e serve de referência para CDBs, LCIs, LCAs e fundos DI.',
    example:
      'Um CDB que paga 100% do CDI com CDI a 11,15% a.a. rende aproximadamente 11,15% ao ano bruto (antes do IR).',
    relatedTopicId: 'principais-indexadores',
  },
  {
    id: 'ipca',
    term: 'IPCA',
    aliases: ['Índice Nacional de Preços ao Consumidor Amplo'],
    category: 'Indexadores',
    shortDefinition:
      'Índice oficial de inflação do Brasil, medido mensalmente pelo IBGE com base na cesta de consumo das famílias.',
    fullDefinition:
      'O IPCA acompanha a variação de preços de alimentação, habitação, transporte, saúde, educação e outros grupos para famílias com renda de 1 a 40 salários mínimos em regiões metropolitanas. É o índice usado pelo Banco Central nas metas de inflação e pelos títulos Tesouro IPCA+.',
    example:
      'Um título "IPCA + 6% ao ano" corrige o valor investido pela inflação oficial (IPCA) e ainda entrega 6% de juro real bruto ao ano.',
    relatedTopicId: 'principais-indexadores',
  },
  {
    id: 'igpm',
    term: 'IGP-M',
    aliases: ['Índice Geral de Preços - Mercado'],
    category: 'Indexadores',
    shortDefinition:
      'Índice de inflação calculado pela FGV com forte peso de preços no atacado e dólar, famoso por reajustar contratos de aluguel.',
    fullDefinition:
      'Diferente do IPCA (focado no varejo/consumidor), 60% do IGP-M vem do IPA (atacado — commodities, minério, grãos, indústria), 30% do IPC (varejo) e 10% do INCC (construção). Por isso, quando o dólar dispara, o IGP-M costuma oscilar muito mais que o IPCA.',
    example:
      'Em 2020, enquanto o IPCA fechou em 4,52%, o IGP-M saltou para 23,14% devido à alta do dólar e das commodities.',
    relatedTopicId: 'principais-indexadores',
  },
  {
    id: 'suitability',
    term: 'Perfil de Investidor (Suitability)',
    aliases: ['suitability', 'perfil de investidor', 'conservador', 'moderado', 'arrojado'],
    category: 'Mercado e Instituições',
    shortDefinition:
      'Classificação obrigatória (Conservador, Moderado ou Arrojado) que avalia sua tolerância a risco, conhecimento e horizonte de tempo.',
    fullDefinition:
      'Exigido pela CVM, o questionário de suitability (API — Análise de Perfil do Investidor) busca evitar que uma instituição ofereça produtos incompatíveis com a capacidade financeira e emocional do cliente.',
    example:
      'Um investidor pode ser conservador no objetivo "casamento em 1 ano" e arrojado no objetivo "aposentadoria em 25 anos".',
    relatedTopicId: 'perfil-objetivos',
  },
  {
    id: 'sr-mercado',
    term: 'Sr. Mercado (Mr. Market)',
    aliases: ['Sr. Mercado', 'Mr. Market', 'Senhor Mercado', 'volatilidade emocional'],
    category: 'Mercado e Instituições',
    shortDefinition:
      'Parábola famosa de Benjamin Graham que retrata a bolsa de valores como um sócio temperamental oferecendo preços todo dia — cabe a você ignorá-lo ou aproveitá-lo.',
    fullDefinition:
      'No Capítulo 8 de O Investidor Inteligente, Graham imagina um sócio chamado Sr. Mercado que bate à sua porta todos os dias oferecendo comprar sua parte ou vender a dele por um preço diferente: às vezes eufórico (preços absurdos), às vezes em pânico (preços de liquidação). A grande lição: o Sr. Mercado existe para servir a você, nunca para guiar seu humor ou obrigar você a negociar.',
    example:
      'Se uma boa empresa ou ETF cai 15% numa semana de manchetes assustadoras sem mudar seus fundamentos, é apenas o Sr. Mercado de mau humor — você não é obrigado a vender no susto.',
    relatedTopicId: 'perfil-objetivos',
  },
  {
    id: 'investidor-defensivo',
    term: 'Investidor Defensivo vs. Empreendedor',
    aliases: ['investidor defensivo', 'investidor empreendedor', 'passivo vs ativo'],
    category: 'Mercado e Instituições',
    shortDefinition:
      'Divisão criada por Benjamin Graham baseada em tempo e dedicação — não em riqueza ou coragem para correr risco.',
    fullDefinition:
      'O Investidor Defensivo (passivo) busca simplicidade, proteção contra erros graves e resultados sólidos dedicando pouquíssimo tempo (ex: renda fixa segura + fundos de índice/ETFs no piloto automático). Já o Investidor Empreendedor (ativo) trata os investimentos como um segundo trabalho analítico, estudando balanços e relatórios por horas semanais. A maioria das pessoas ocupadas tem mais sucesso sendo um excelente investidor defensivo.',
    example:
      'Um médico, programador ou professor sem tempo para analisar balanços trimestrais tende a construir mais patrimônio com uma carteira defensiva simples e barata do que tentando escolher ações individuais na pressa.',
    relatedTopicId: 'perfil-objetivos',
  },
  {
    id: 'fgc',
    term: 'FGC',
    aliases: ['Fundo Garantidor de Créditos'],
    category: 'Renda Fixa',
    shortDefinition:
      'Entidade privada sem fins lucrativos que protege depósitos e títulos bancários (como CDB, LCI, LCA e poupança) até R$ 250 mil por CPF e instituição.',
    fullDefinition:
      'Em caso de falência ou liquidação de um banco associado, o FGC reembolsa até R$ 250.000 por CPF por conglomerado financeiro, respeitando o teto global de R$ 1 milhão renovável a cada 4 anos. Não cobre Tesouro Direto (que tem garantia do governo), ações, FIIs, fundos ou debêntures.',
    example:
      'Se você investir R$ 50.000 em um CDB de um banco pequeno e ele quebrar, o FGC aciona a garantia para ressarcir principal + juros acumulados até a data da liquidação.',
    relatedTopicId: 'fgc-marcacao-mercado',
  },
  {
    id: 'tesouro-direto',
    term: 'Tesouro Direto',
    aliases: ['Tesouro Selic', 'Tesouro Prefixado', 'Tesouro IPCA+'],
    category: 'Renda Fixa',
    shortDefinition:
      'Programa do Governo Federal que permite pessoas físicas comprarem títulos públicos federais pela internet a partir de cerca de R$ 30.',
    fullDefinition:
      'Ao comprar um título do Tesouro Direto, você empresta dinheiro ao Tesouro Nacional — considerado o menor risco de crédito do país. Há três famílias principais: pós-fixado (Selic), prefixado e híbrido (IPCA+).',
    example:
      'O Tesouro Selic é amplamente utilizado para reserva de emergência por acompanhar a taxa básica de juros com baixíssima oscilação.',
    relatedTopicId: 'tesouro-direto',
  },
  {
    id: 'cdb',
    term: 'CDB',
    aliases: ['Certificado de Depósito Bancário'],
    category: 'Renda Fixa',
    shortDefinition:
      'Título de renda fixa emitido por bancos para captar recursos; conta com garantia do FGC e tem Imposto de Renda regressivo.',
    fullDefinition:
      'No CDB, você empresta dinheiro a um banco em troca de uma remuneração combinada (geralmente um percentual do CDI, taxa fixa ou IPCA + taxa). O IR incide apenas sobre o rendimento, variando de 22,5% a 15% conforme o prazo.',
    example:
      'Um CDB de liquidez diária a 100% do CDI rende todo dia útil e pode ser usado para reserva ou metas de curto prazo.',
    relatedTopicId: 'titulos-bancarios',
  },
  {
    id: 'lci-lca',
    term: 'LCI e LCA',
    aliases: ['LCI', 'LCA', 'Letra de Crédito Imobiliário', 'Letra de Crédito do Agronegócio'],
    category: 'Renda Fixa',
    shortDefinition:
      'Títulos bancários ligados aos setores imobiliário e do agronegócio, isentos de Imposto de Renda para pessoa física e cobertos pelo FGC.',
    fullDefinition:
      'Por serem isentas de IR para pessoa física, uma LCI ou LCA com percentual menor do CDI (ex: 88% do CDI) frequentemente entrega mais dinheiro líquido do que um CDB de 105% do CDI, dependendo do prazo de aplicação.',
    example:
      'Em um prazo de 1 ano (IR de 20% no CDB), uma LCI de 88% do CDI equivale a um CDB de 110% do CDI.',
    relatedTopicId: 'titulos-bancarios',
  },
  {
    id: 'marcacao-mercado',
    term: 'Marcação a Mercado',
    aliases: ['marcação a mercado'],
    category: 'Renda Fixa',
    shortDefinition:
      'Atualização diária do preço de venda de um título de renda fixa conforme as taxas de juros atuais do mercado.',
    fullDefinition:
      'Se você levar um título prefixado ou IPCA+ até o vencimento, recebe exatamente a taxa contratada. Mas, se vender antes, o preço varia: quando os juros de mercado sobem, o preço do título antigo cai; quando os juros caem, o preço sobe.',
    example:
      'Um Tesouro IPCA+ 2045 pode mostrar saldo temporariamente menor na corretora se as taxas futuras de juros subirem — mas paga o combinado no vencimento.',
    relatedTopicId: 'fgc-marcacao-mercado',
  },
  {
    id: 'dividendos',
    term: 'Dividendos',
    aliases: ['proventos', 'dividend yield'],
    category: 'Renda Variável',
    shortDefinition:
      'Parcela do lucro líquido de uma empresa distribuída periodicamente aos seus acionistas.',
    fullDefinition:
      'Ao comprar ações, você se torna sócio minoritário da companhia. Parte dos lucros apurados pode ser reinvestida no negócio e parte distribuída em dinheiro diretamente na conta da corretora.',
    example:
      'Se você possui 100 ações de uma empresa que anuncia R$ 0,80 de dividendo por ação, recebe R$ 80,00 na conta.',
    relatedTopicId: 'acoes-fundamentos',
  },
  {
    id: 'fii',
    term: 'FII (Fundo Imobiliário)',
    aliases: ['FIIs', 'Fundos Imobiliários', 'FII'],
    category: 'Renda Variável',
    shortDefinition:
      'Fundo negociado na B3 que investe em imóveis físicos (shoppings, galpões, lajes) ou títulos imobiliários, distribuindo rendimentos mensais.',
    fullDefinition:
      'Permite investir no mercado imobiliário com valores acessíveis (muitas cotas custam em torno de R$ 10 a R$ 150) e gestão profissional, sem precisar comprar um imóvel inteiro.',
    example:
      'Um FII de galpões logísticos aluga seus centros de distribuição para grandes varejistas e distribui a maior parte do aluguel mensalmente aos cotistas.',
    relatedTopicId: 'fiis-renda-passiva',
  },
  {
    id: 'etf',
    term: 'ETF',
    aliases: ['Exchange Traded Fund', 'ETFs'],
    category: 'Renda Variável',
    shortDefinition:
      'Fundo de índice negociado em bolsa que replica uma cesta pronta de ativos (como o Ibovespa ou o S&P 500) com taxa baixa.',
    fullDefinition:
      'Com uma única compra na B3, um ETF oferece diversificação imediata em dezenas ou centenas de empresas ou títulos, acompanhando um índice de referência de forma passiva.',
    example:
      'O ETF IVVB11 acompanha o desempenho em reais das 500 maiores empresas dos Estados Unidos (índice S&P 500).',
    relatedTopicId: 'etfs-bdrs-fundos',
  },
  {
    id: 'tabela-regressiva-ir',
    term: 'Tabela Regressiva de IR',
    aliases: ['IR regressivo', 'Imposto de Renda'],
    category: 'Impostos e Custos',
    shortDefinition:
      'Regra de tributação da renda fixa que reduz a alíquota de imposto quanto mais tempo o dinheiro fica investido (de 22,5% até 15%).',
    fullDefinition:
      'O imposto incide exclusivamente sobre o lucro (nunca sobre o principal investido): até 180 dias (22,5%), de 181 a 360 dias (20%), de 361 a 720 dias (17,5%) e acima de 720 dias (15%).',
    example:
      'Se um CDB rendeu R$ 1.000 após 2 anos e 1 mês (mais de 720 dias), o IR retido na fonte será de 15% = R$ 150, sobrando R$ 850 líquidos de lucro.',
    relatedTopicId: 'impostos-isencoes',
  },
  {
    id: 'iof',
    term: 'IOF',
    aliases: ['Imposto sobre Operações Financeiras'],
    category: 'Impostos e Custos',
    shortDefinition:
      'Imposto que incide sobre o rendimento da maioria das aplicações de renda fixa resgatadas em menos de 30 dias.',
    fullDefinition:
      'Começa em 96% do lucro no 1º dia e cai progressivamente até zerar no 30º dia corrido da aplicação. Funciona como um desestímulo a resgates curtíssimos, mas nunca consome o valor principal investido.',
    example:
      'No 15º dia após aplicar em um CDB, o IOF toma 50% do lucro daqueles 15 dias; a partir do 30º dia, o IOF é zero.',
    relatedTopicId: 'impostos-isencoes',
  },
  {
    id: 'spread',
    term: 'Spread Bancário / de Mercado',
    aliases: ['spread'],
    category: 'Impostos e Custos',
    shortDefinition:
      'Diferença entre o preço ou taxa pela qual uma instituição capta/compra um ativo e o valor pelo qual ela repassa ao cliente.',
    fullDefinition:
      'Em bancos, é a diferença entre os juros pagos a quem investe e os juros cobrados de quem pega emprestado. Em corretoras e renda fixa de mercado secundário, pode aparecer como uma margem embutida na taxa ofertada.',
    example:
      'Um banco pode pagar 11% ao ano no CDB de um investidor e emprestar o mesmo recurso a 35% ao ano em crédito pessoal; a diferença compõe o spread.',
    relatedTopicId: 'taxas-escondidas',
  },
];

export const GLOSSARY_MAP: Record<string, GlossaryTerm> = Object.fromEntries(
  GLOSSARY_TERMS.map((item) => [item.id, item])
);
