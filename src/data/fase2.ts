import { Phase } from '../types/curriculum';

export const fase2: Phase = {
  id: 'fase-2',
  number: 2,
  title: 'Como Funciona o Mercado Brasileiro',
  shortTitle: 'Mercado Brasileiro',
  description:
    'Quem manda, quem fiscaliza e onde seu dinheiro realmente fica guardado no Brasil; como funcionam Selic, CDI, IPCA e IGP-M e como alinhar cada objetivo ao prazo certo.',
  accent: 'emerald',
  stage: 1,
  topics: [
    {
      id: 'instituicoes-mercado',
      phaseId: 'fase-2',
      order: 6,
      title: 'Papel do Banco Central, CVM, B3 e corretoras vs. bancos',
      shortTitle: 'BC, CVM, B3 e Corretoras',
      subtitle:
        'Entenda a engrenagem institucional por trás de cada investimento no Brasil — e perca de vez o medo de "e se a corretora quebrar?".',
      readingTimeMinutes: 14,
      iconName: 'Landmark',
      stage: 1,
      branchLabel: 'Instituições',
      keyTerms: ['banco-central', 'cvm', 'b3', 'custodia', 'fgc', 'cdi'],
      content: {
        lead: 'Um dos maiores bloqueios de quem começa a investir é a desconfiança: "Se eu sair do meu bancão tradicional e abrir conta numa corretora, meu dinheiro fica desprotegido?" Quando você entende como Banco Central, CVM, B3 e corretoras dividem funções, esse medo desaparece.',
        learningGoals: [
          'Distinguir claramente as funções do Banco Central, da CVM e da B3 no Sistema Financeiro Nacional.',
          'Entender onde seus ativos ficam registrados de verdade (custódia no seu CPF) e o que acontece se uma corretora falir.',
          'Comparar bancos tradicionais vs. corretoras de prateleira aberta em custos, variedade e conflito de interesses.',
          'Saber como checar se uma instituição é regulada e como consultar todos os seus investimentos diretamente na B3.',
        ],
        sections: [
          {
            id: 'tres-guardioes',
            heading: '1. Os três grandes pilares do mercado financeiro brasileiro',
            paragraphs: [
              'O mercado brasileiro é um dos mais regulados e tecnologicamente avançados do mundo em infraestrutura de registro. Três instituições sustentam essa confiança:',
            ],
            bullets: [
              {
                title: 'Banco Central do Brasil (BC / Bacen)',
                text: 'O {{banco-central}} é o guardião da moeda (Real) e da estabilidade dos preços. A cada 45 dias, o Copom (Comitê de Política Monetária do BC) define a taxa {{selic}}. Além disso, o BC autoriza, supervisiona e fiscaliza bancos comerciais, financeiras e instituições de pagamento.',
              },
              {
                title: 'CVM (Comissão de Valores Mobiliários)',
                text: 'A {{cvm}} é o "xerife" do mercado de capitais (ações, fundos, FIIs, debêntures, corretoras e assessores). Ela obriga empresas listadas a publicar balanços auditados, combate fraudes e aplica multas ou suspensões. Antes de investir por qualquer empresa ou oferta pública, você pode checar gratuitamente no site da CVM se ela tem registro ativo.',
              },
              {
                title: 'B3 (Brasil, Bolsa, Balcão)',
                text: 'A {{b3}} é a bolsa oficial brasileira e a grande central depositária do país. Além de fornecer o sistema eletrônico onde ações, FIIs e ETFs são negociados, ela realiza a {{custodia}} (registro oficial) da maior parte dos seus ativos diretamente vinculados ao seu **CPF**.',
              },
            ],
            callout: {
              variant: 'info',
              title: 'O que acontece se a minha corretora quebrar?',
              content: [
                'Esta é a dúvida nº 1 dos iniciantes — e a resposta traz enorme alívio: **seus títulos públicos (Tesouro Direto), ações, FIIs, ETFs e CDBs registrados ficam vinculados ao seu CPF na B3, separados do patrimônio da corretora.**',
                'Se a corretora encerrar atividades, esses ativos NÃO são usados para pagar dívidas dela: você simplesmente solicita a transferência de custódia para outra corretora. **Atenção a uma única exceção crucial:** dinheiro *parado em saldo líquido na conta de uma corretora pura* (sem estar investido em nenhum título) NÃO tem cobertura do {{fgc}}. Portanto, transfira o dinheiro para a corretora e aplique-o logo em seguida!',
              ],
            },
          },
          {
            id: 'corretoras-vs-bancos',
            heading: '2. Bancos tradicionais vs. Corretoras (e bancos digitais)',
            paragraphs: [
              'Na hora de investir, você precisa de uma ponte para acessar o mercado. Historicamente, brasileiros usavam apenas o banco onde recebiam o salário — mas entender a diferença entre um **banco tradicional** e uma **corretora de prateleira aberta** pode representar milhares de reais a mais no seu bolso ao longo dos anos.',
            ],
            table: {
              headers: ['Critério', 'Banco Tradicional (Agência)', 'Corretora / Plataforma Aberta'],
              rows: [
                [
                  'Prateleira de produtos',
                  'Geralmente limitada a produtos próprios do banco (ex: CDB próprio a 80%–90% do CDI).',
                  'Acesso a títulos de dezenas de bancos diferentes, Tesouro Direto, ações, FIIs, ETFs e fundos.',
                ],
                [
                  'Custos operacionais',
                  'Historicamente cobram taxas de administração maiores em fundos e tarifas em serviços.',
                  'Maioria das grandes corretoras hoje oferece taxa zero para Tesouro Direto, renda fixa, FIIs e ações.',
                ],
                [
                  'Conflito de interesses',
                  'Gerentes possuem metas de venda de produtos do banco (título de capitalização, consórcio, previdência cara).',
                  'Também exige atenção! Assessores comissionados ganham mais vendendo produtos complexos (como COEs e fundos caros).',
                ],
                [
                  'Praticidade',
                  'Tudo integrado num só aplicativo já conhecido (muitos grandes bancos melhoraram suas plataformas recentemente).',
                  'Plataformas especializadas em investimentos, relatórios consolidados e ferramentas de busca/filtro.',
                ],
              ],
              caption: 'O melhor critério não é "banco vs. corretora" por rótulo, mas sim variedade de produtos, taxas baixas e ausência de conflito de interesses.',
            },
            toggle: {
              title: 'Como conferir todos os seus investimentos na Área do Investidor da B3',
              content: [
                'Você não precisa depender apenas do aplicativo da sua corretora para saber o que possui. A B3 mantém um portal oficial gratuito chamado **Área do Investidor (investidor.b3.com.br)**, acessado com seu CPF e senha (ou conta Gov.br).',
                'Lá você visualiza consolidado: todas as ações, FIIs, ETFs, Tesouro Direto, CDBs, LCIs, LCAs e dividendos recebidos em **todas** as corretoras e bancos onde você tem conta — provando na prática que os ativos estão no seu nome, e não "presos" dentro de um único aplicativo.',
              ],
            },
          },
          {
            id: 'conflito-interesses',
            heading: '3. O ponto cego: Freguês vs. Cliente e o conflito de interesses',
            paragraphs: [
              'Seja no banco tradicional (gerente de conta) ou na corretora (assessor de investimentos), faça sempre uma pergunta silenciosa: **"Como essa pessoa é remunerada pelo produto que está me oferecendo?"** No Capítulo 10 de *O Investidor Inteligente*, Benjamin Graham e Jason Zweig marcam uma diferença brutal entre ser tratado como **freguês** (alguém que gera comissão cada vez que compra, vende ou gira a carteira) e ser atendido como **cliente** (alguém cujo patrimônio é protegido acima de tudo).',
              'Zweig resume essa engrenagem com uma provocação certeira: *"Por que as pessoas aplaudem no fechamento do pregão da bolsa todo santo dia — tenha o mercado subido ou despencado?"* Porque intermediários comissionados ganham com o **volume de transações**, não com a sua paciência. O célebre estudo de **Barber & Odean** (com 66 mil contas reais de investidores, citado no Capítulo 6) comprovou o estrago: quem mais girou a carteira ficou, em média, **6,4 pontos percentuais ao ano atrás do mercado**, enquanto os investidores mais pacientes retiveram quase todo o ganho!',
              'Quando um profissional recebe comissão maior para vender um produto complexo, travado por 5 anos e cheio de taxas escondidas (como COEs ou fundos multimercado caros) do que para recomendar um simples Tesouro Selic ou ETF de taxa baixa, existe um incentivo estrutural contra o seu bolso. E cuidado também com "dicas quentes" fora do banco — como alertou Graham: **"muitos maus conselhos são fornecidos gratuitamente"** (por amigos, colegas ou grupos de internet).',
            ],
            toggle: {
              title: 'Checklist anti-conflito: perguntas diretas e frases de alerta vermelho (Cap. 10)',
              content: [
                'Antes de aceitar qualquer recomendação de gerente, assessor ou vendedor de investimentos no Brasil, use este roteiro inspirado no Capítulo 10 de *O Investidor Inteligente*:',
              ],
              bullets: [
                '**Pergunta 1:** *"Você recebe comissão ou remuneração diferenciada para me recomendar este produto em vez de um Tesouro Direto ou ETF simples?"*',
                '**Pergunta 2:** *"Quanto este produto vai me custar em Reais (R$) no primeiro ano, somando taxa de administração, spread e impostos?"*',
                '**Pergunta 3:** *"Qual é o pior cenário realista e o que fazemos se esse ativo cair 20% ou 30%?"*',
                '**Frases de ALERTA VERMELHO (fuja se ouvir):** *"É garantido"*, *"Oportunidade exclusiva só hoje"*, *"Você precisa decidir rápido antes que feche"*, *"Não foque nas taxas, olhe o desempenho passado"* ou *"Não tem risco de cair"*.',
              ],
            },
          },
        ],
        analogy: {
          title: 'O Cartório, o Supermercado e a Polícia de Trânsito',
          subtitle: 'Cada instituição cumpre um papel distinto para proteger você',
          paragraphs: [
            'Pense no sistema financeiro como a compra de um imóvel. O **Banco Central** define o ritmo econômico e supervisiona os bancos. A **CVM** é a fiscalização que garante que ninguém venda o mesmo imóvel duas vezes ou esconda defeitos graves no contrato.',
            'A **corretora** funciona como a imobiliária ou o shopping onde você compara opções de vários construtores. Já a **B3** é o **Cartório Oficial** onde a escritura fica registrada no seu CPF. Se a imobiliária fechar as portas amanhã, você não perde a sua casa — basta levar sua escritura (custódia) para outra imobiliária!',
          ],
          takeaway:
            'Corretora é ponte de acesso; B3 é registro no seu CPF; CVM e Banco Central são os fiscais do sistema.',
        },
        numericalExample: {
          title: 'O custo real de investir no CDB "fácil" do bancão vs. prateleira aberta',
          scenario:
            'Eduardo acumulou R$ 40.000 e pretende deixá-los aplicados por 5 anos sem mexer (CDI médio estimado de 11,0% ao ano). Seu gerente no banco tradicional ofereceu o CDB padrão da agência a 85% do CDI. Em uma plataforma aberta/corretora, Eduardo encontrou um CDB de banco sólido (também protegido pelo FGC) pagando 105% do CDI para o mesmo prazo.',
          steps: [
            {
              label: '1. CDB da agência (85% do CDI = 9,35% a.a. bruto) por 5 anos',
              calculation: 'Fator 5 anos: (1,0935)⁵ = 1,563486\nBruto: R$ 40.000 × 1,563486 = R$ 62.539,43 (lucro bruto: R$ 22.539,43)\nIR 15% (>720 dias): −R$ 3.380,91 → Líquido final: R$ 59.158,52',
              explanation:
                'Parece razoável olhando isoladamente, mas 15% do CDI foi deixado na mesa todo ano como margem do banco.',
            },
            {
              label: '2. CDB da plataforma aberta (105% do CDI = 11,55% a.a. bruto) por 5 anos',
              calculation: 'Fator 5 anos: (1,1155)⁵ = 1,727221\nBruto: R$ 40.000 × 1,727221 = R$ 69.088,83 (lucro bruto: R$ 29.088,83)\nIR 15% (>720 dias): −R$ 4.363,32 → Líquido final: R$ 64.725,51',
              explanation:
                'Com a mesma proteção legal do FGC e o mesmo prazo de 5 anos, o retorno líquido saltou de R$ 19.158,52 para R$ 24.725,51.',
            },
            {
              label: '3. Comparando a diferença líquida no bolso',
              calculation: 'R$ 64.725,51 − R$ 59.158,52 = +R$ 5.566,99 líquidos a mais!',
              explanation:
                'Apenas por comparar alternativas em uma prateleira aberta em vez de aceitar a primeira oferta do gerente, Eduardo ganhou R$ 5.567 extras sem trabalhar uma hora a mais. (E em relação à poupança a ~7% a.a., que daria R$ 56.102,07, a vantagem é de R$ 8.623,44!)',
            },
          ],
          result:
            'Diferença líquida de +R$ 5.566,99 em 5 anos sobre R$ 40.000 — apenas escolhendo melhor a instituição e o produto.',
          takeaway:
            'Comodidade mal informada custa caro. Reservar 15 minutos para abrir conta numa instituição regulada com boa prateleira se paga por décadas.',
        },
        pitfalls: [
          {
            title: 'Deixar dinheiro alto parado na conta corrente da corretora sem investir',
            mistake:
              'Transferir R$ 50.000 para uma corretora pura e deixar parado no saldo esperando "uma oportunidade" por meses.',
            howToAvoid:
              'Saldo parado em conta de corretora não tem FGC e não rende nada. Se ainda está decidindo, deixe aplicado em Tesouro Selic ou CDB 100% CDI de liquidez diária.',
          },
          {
            title: 'Aceitar "título de capitalização" ou "consórcio" como investimento',
            mistake:
              'Comprar título de capitalização sugerido na agência achando que é uma forma de poupar e concorrer a prêmios.',
            howToAvoid:
              'Título de capitalização NÃO é investimento: rende abaixo da poupança e penaliza quem resgata antes do prazo. Se quer investir, vá para títulos de renda fixa reais.',
          },
          {
            title: 'Não verificar o registro na CVM e no Banco Central',
            mistake:
              'Mandar PIX para plataformas de "investimento alternativo" divulgadas em anúncios de redes sociais sem checar a regulação.',
            howToAvoid:
              'Antes de transferir 1 real, pesquise o CNPJ da instituição na consulta pública da CVM e do Banco Central. Se não constar, não invista.',
          },
          {
            title: 'Girar a carteira o tempo todo ou seguir "dicas gratuitas"',
            mistake:
              'Trocar de investimento toda semana seguindo recomendações comissionadas ou dicas de conhecidos/redes sociais.',
            howToAvoid:
              'Lembre-se do estudo de Barber & Odean (quem mais gira perde até 6,4% a.a. para o mercado) e do aviso de Graham: *"muitos maus conselhos são fornecidos gratuitamente."* Use o checklist anti-conflito antes de comprar qualquer novidade.',
          },
        ],
        simulatorLinks: [
          {
            tab: 'compound',
            label: 'Simular o impacto de taxas melhores em 5 a 20 anos',
            description:
              'Compare quanto R$ 40.000 viram a 9,35% a.a. vs. 11,55% a.a. na Calculadora de Juros Compostos.',
            preset: {
              initialAmount: 40000,
              monthlyContribution: 0,
              annualRate: 11.55,
              years: 5,
            },
          },
        ],
        quiz: [
          {
            id: 'q2-inst-1',
            question:
              'Se uma corretora de valores onde você comprou ações e Tesouro Direto decretar falência amanhã, o que acontece com esses ativos?',
            options: [
              'Você perde tudo, pois as ações pertencem à corretora.',
              'Seus ativos continuam registrados no seu CPF junto à B3 e podem ser transferidos para outra corretora.',
              'O FGC reembolsa suas ações até R$ 250 mil.',
              'O governo confisca os títulos públicos até a corretora pagar suas dívidas.',
            ],
            correctIndex: 1,
            explanation:
              'Ações, FIIs, ETFs e Tesouro Direto ficam sob custódia da B3 vinculados ao seu CPF, totalmente segregados do patrimônio da corretora. Basta solicitar a portabilidade para outra instituição.',
          },
          {
            id: 'q2-inst-2',
            question:
              'Qual instituição brasileira é responsável por fiscalizar o mercado de capitais (empresas listadas, fundos de investimento, corretoras e ofertas públicas)?',
            options: [
              'Apenas o Procon.',
              'A CVM (Comissão de Valores Mobiliários).',
              'O FGC (Fundo Garantidor de Créditos).',
              'A Receita Federal.',
            ],
            correctIndex: 1,
            explanation:
              'A CVM é a autarquia federal encarregada de regular, fiscalizar e punir desvios no mercado de capitais, protegendo a transparência e os investidores.',
          },
          {
            id: 'q2-inst-3',
            question:
              'Qual cuidado prático é essencial em relação ao dinheiro que está PARADO (sem estar aplicado em nenhum título) na conta de uma corretora pura?',
            options: [
              'Nenhum, pois rende 100% do CDI automaticamente sempre.',
              'Saldo parado em conta de corretora não tem cobertura do FGC e não rende — deve ser aplicado ou mantido em banco com FGC.',
              'A B3 paga juros mensais sobre saldo parado em corretora.',
              'Não é possível sacar dinheiro parado da corretora.',
            ],
            correctIndex: 1,
            explanation:
              'A segregação patrimonial protege os ativos investidos registrados na B3/registradoras, e o FGC protege títulos bancários (CDB/LCI/LCA). Dinheiro parado sem aplicação numa corretora pura entra na massa falida em caso de liquidação.',
          },
        ],
        keyTakeaways: [
          'Banco Central controla juros/bancos; CVM fiscaliza o mercado de capitais; B3 negocia e registra seus ativos no seu CPF.',
          'Se a corretora quebrar, seus investimentos registrados na B3 continuam sendo seus (só não deixe dinheiro alto parado sem aplicar).',
          'Prateleiras abertas evitam que você aceite CDBs de 85% do CDI ou fundos caros por falta de opção.',
          'Saiba distinguir "freguês" de "cliente": pergunte sempre como o assessor é remunerado, desconfie de frases de urgência e evite girar a carteira sem necessidade.',
        ],
      },
    },
    {
      id: 'principais-indexadores',
      phaseId: 'fase-2',
      order: 7,
      title: 'Principais indexadores: Selic, CDI, IPCA e IGP-M',
      shortTitle: 'Selic, CDI, IPCA e IGP-M',
      subtitle:
        'Decifre as quatro siglas que aparecem em todo noticiário econômico e em cada página da corretora — saiba o que são, como se movem e onde mexem no seu bolso.',
      readingTimeMinutes: 14,
      iconName: 'Activity',
      stage: 1,
      branchLabel: 'Termômetros',
      keyTerms: ['selic', 'cdi', 'ipca', 'igpm', 'marcacao-mercado', 'banco-central', 'lci-lca', 'cdb'],
      content: {
        lead: 'Você abre o aplicativo da corretora e lê: "CDB 108% do CDI", "Tesouro Selic 2029", "Debênture IPCA + 6,5%" e recebe o boleto do aluguel reajustado pelo "IGP-M". Essas quatro siglas são os grandes termômetros da economia brasileira — entendê-las transforma sopa de letrinhas em clareza imediata.',
        learningGoals: [
          'Entender o papel da taxa Selic e como as decisões do Copom afetam toda a economia e seus investimentos.',
          'Compreender de onde nasce o CDI, por que ele anda colado na Selic e como interpretar "100% do CDI".',
          'Diferenciar IPCA e IGP-M (e saber por que o IGP-M dispara quando o dólar sobe).',
          'Calcular corretamente o retorno de um investimento híbrido (IPCA + taxa fixa) sem cair no erro da soma simples.',
        ],
        sections: [
          {
            id: 'selic-e-cdi',
            heading: '1. Selic e CDI: os irmãos gêmeos dos juros no Brasil',
            paragraphs: [
              'A **{{selic}}** é a taxa básica de juros da economia brasileira. A cada 45 dias, o Copom (comitê do {{banco-central}}) se reúne para decidir se a Selic sobe, cai ou fica parada. A lógica é direta: quando a inflação ameaça sair do controle, o BC **sobe a Selic** para encarecer o crédito e esfriar o consumo; quando a inflação está sob controle e a economia precisa respirar, o BC **corta a Selic**.',
              'Já o **{{cdi}}** (Certificado de Depósito Interbancário) nasce de uma regra operacional: todos os dias, os bancos precisam encerrar o expediente com caixa positivo. Quem fechou com sobra empresta dinheiro por 1 único dia para quem fechou com falta. A média dos juros desses empréstimos diários entre bancos gera a **Taxa DI (CDI)** — que anda colada **0,10 ponto percentual abaixo da Selic Meta** (por exemplo: Selic Meta em 11,25% a.a. → CDI em 11,15% a.a.).',
              'Como o CDI reflete o custo real do dinheiro no mercado bancário dia a dia, ele virou o grande padrão de comparação (benchmark) da renda fixa privada brasileira. Um CDB que paga **"100% do CDI"** simplesmente entrega exatamente a variação diária do CDI; um que paga **"110% do CDI"** entrega 10% acima dessa taxa.',
            ],
            callout: {
              variant: 'tip',
              title: 'A "Gangorra dos Juros" (Jason Zweig, Cap. 4) — como a Selic mexe com seus títulos',
              content: [
                'Imagine uma gangorra de parque: de um lado estão as **taxas de juros do mercado**; do outro, o **preço de venda antecipada dos títulos longos** (Tesouro Prefixado e IPCA+).',
                '• **Juros sobem → preço dos títulos longos CAI:** ninguém quer pagar cheio por um título antigo que rende menos que os novos ({{marcacao-mercado}}). Já títulos pós-fixados (Tesouro Selic / CDB 100% CDI) ficam "no eixo central da gangorra" — quase não balançam e passam a render mais todo mês!',
                '• **Juros caem → preço dos títulos longos SOBE:** seus títulos prefixados/IPCA+ antigos passam a valer mais antes do vencimento (e a bolsa/FIIs costumam ganhar fôlego), enquanto os pós-fixados passam a render menos a cada corte.',
              ],
            },
          },
          {
            id: 'ipca-e-igpm',
            heading: '2. IPCA vs. IGP-M: duas maneiras muito diferentes de medir inflação',
            paragraphs: [
              'Tanto o {{ipca}} quanto o {{igpm}} medem inflação, mas olham para partes completamente diferentes da economia — por isso seus resultados podem divergir brutalmente em certos anos:',
              'O **IPCA** (calculado pelo IBGE) é o índice **oficial** do governo e olha 100% para o **varejo** (o consumidor final: supermercado, gasolina, energia, aluguel, escola, saúde). É ele que corrige o Tesouro IPCA+ e baliza as metas do Banco Central.',
              'O **IGP-M** (calculado pela Fundação Getulio Vargas — FGV) é uma média ponderada formada por **60% de preços no atacado (IPA)**, 30% no varejo (IPC) e 10% na construção civil (INCC). Como os 60% do atacado incluem commodities (soja, milho, minério de ferro, aço, combustíveis) cotadas em dólar no mercado internacional, **sempre que o dólar dispara, o IGP-M explode muito acima do IPCA**.',
            ],
            table: {
              headers: ['Indexador', 'Quem calcula', 'O que mede na prática', 'Onde mais impacta você'],
              rows: [
                [
                  'Selic',
                  'Banco Central (Copom)',
                  'Taxa básica de juros do país (títulos públicos federais)',
                  'Tesouro Selic, regra da poupança, juros de crédito e tom geral da bolsa',
                ],
                [
                  'CDI (Taxa DI)',
                  'B3 (média interbancária)',
                  'Juro de empréstimos de 1 dia entre bancos (~Selic − 0,10%)',
                  'CDB, RDB, LCI, LCA, contas remuneradas e fundos DI',
                ],
                [
                  'IPCA',
                  'IBGE',
                  'Inflação oficial do consumidor final (varejo)',
                  'Tesouro IPCA+, debêntures/CRIs, contratos recentes de aluguel e metas do BC',
                ],
                [
                  'IGP-M',
                  'FGV',
                  '60% atacado (sensível ao dólar) + 30% varejo + 10% construção',
                  'Contratos antigos de aluguel, tarifas de energia e alguns títulos/CRIs',
                ],
              ],
              caption: 'Os 4 indexadores essenciais do investidor brasileiro.',
            },
          },
          {
            id: 'como-ler-hibridos',
            heading: '3. Como funciona um título "IPCA + 6% ao ano" na matemática',
            paragraphs: [
              'Muita gente olha um título oferecendo **IPCA + 6,0% ao ano** num ano em que o IPCA foi 4,5% e faz uma soma direta: `4,5% + 6,0% = 10,50%`. Na realidade, a remuneração é **composta (multiplicada)**, e não somada:',
              'E fica aqui um lembrete precioso de **Benjamin Graham** (Cap. 8 de *O Investidor Inteligente*): se prever ações já é difícil, **prever com precisão o rumo futuro da taxa de juros e da inflação é praticamente impossível** — até bancos centrais e economistas erram o alvo com frequência. Por isso, em vez de apostar 100% da carteira num palpite sobre a próxima reunião do Copom, combine indexadores (Selic/CDI para liquidez e curto prazo + IPCA para proteção de longo prazo).',
            ],
            callout: {
              variant: 'formula',
              title: 'Cálculo exato de títulos híbridos (Inflação + Taxa Fixa)',
              content: [
                'Primeiro o capital é corrigido pela inflação do período, e a taxa real fixa incide sobre o valor já corrigido:',
              ],
              formula: 'Taxa Bruta = [ (1 + IPCA) × (1 + Taxa Fixa) ] − 1\nExemplo (IPCA 4,5% + 6%): (1,045 × 1,06) − 1 = 10,77% a.a.',
            },
            toggle: {
              title: 'Detalhe avançado (mas essencial): o IR incide também sobre a inflação!',
              content: [
                'Em títulos tributados como o Tesouro IPCA+ ou CDB IPCA+, a Receita Federal cobra o Imposto de Renda sobre **todo o rendimento nominal** (incluindo a parcela que serviu apenas para repor o IPCA).',
                'Na prática, isso significa que se você comprou "IPCA + 6%" e a inflação for muito alta, seu ganho real líquido encolhe um pouco mais do que apenas `6% × (1 − IR)`. Mesmo assim, títulos atrelados ao IPCA continuam sendo uma das melhores proteções de longo prazo existentes no Brasil — e em títulos isentos (como LCI/LCA/debênture incentivada IPCA+), você fica com 100% da inflação + 100% da taxa real!',
              ],
            },
          },
        ],
        analogy: {
          title: 'O painel de instrumentos do avião econômico',
          subtitle: 'Quatro mostradores, quatro leituras diferentes do voo',
          paragraphs: [
            'Imagine pilotar um avião: a **Selic** é a manete de potência que o piloto (Banco Central) empurra para frente ou puxa para trás para acelerar ou frear a economia. O **CDI** é o conta-giros dos bancos que responde instantaneamente a cada movimento dessa manete.',
            'O **IPCA** é a força do vento contrário batendo na janela da sua família (custo de vida do dia a dia). Já o **IGP-M** é o termômetro das fábricas, fazendas e do dólar lá fora — que pode esquentar muito antes (e muito mais forte) do que o vento sentido no varejo.',
          ],
          takeaway:
            'Você não precisa prever o futuro da economia — só precisa saber qual mostrador cada investimento acompanha.',
        },
        numericalExample: {
          title: 'R$ 10.000 em 1 ano (365 dias) sob cada indexador + o susto do IGP-M no aluguel',
          scenario:
            'Considere um cenário bem típico do Brasil: Selic Meta em 11,25% a.a., CDI em 11,15% a.a. e IPCA em 4,50% no ano. Vamos comparar quanto R$ 10.000 rendem em 365 dias (faixa de 17,5% de IR para títulos tributados) em quatro aplicações reais — e ver por que o IGP-M assustou inquilinos em 2020.',
          steps: [
            {
              label: '1. Tesouro Selic (~11,15% a.a., isento de taxa B3 até R$ 10 mil)',
              calculation: 'Bruto: R$ 11.115,00 (lucro R$ 1.115,00) | IR 17,5%: −R$ 195,13\nSaldo líquido: R$ 10.919,88 (+9,20% líquido)',
              explanation: 'Acompanha a taxa básica de juros com segurança soberana e liquidez diária.',
            },
            {
              label: '2. CDB 110% do CDI (1,10 × 11,15% = 12,265% a.a. bruto)',
              calculation: 'Bruto: R$ 11.226,50 (lucro R$ 1.226,50) | IR 17,5%: −R$ 214,64\nSaldo líquido: R$ 11.011,86 (+10,12% líquido)',
              explanation: 'Pagou 10% acima do CDI, mas sofreu desconto de R$ 214,64 de Imposto de Renda.',
            },
            {
              label: '3. LCI 92% do CDI (0,92 × 11,15% = 10,258% a.a., ISENTA de IR)',
              calculation: 'Lucro líquido: R$ 1.025,80 | IR: R$ 0,00\nSaldo líquido: R$ 11.025,80 (+10,26% líquido)',
              explanation:
                'Olha o poder de fazer a conta: mesmo anunciando "só 92% do CDI", a LCI isenta colocou MAIS dinheiro líquido no bolso do que o CDB de 110% do CDI no prazo de 1 ano!',
            },
            {
              label: '4. Título IPCA + 6,0% a.a. (composição exata com IPCA de 4,50%)',
              calculation: 'Taxa bruta composta: (1,045 × 1,06) − 1 = 10,77% a.a.\nBruto: R$ 11.077,00 | IR 17,5%: −R$ 188,48 → Líquido: R$ 10.888,53',
              explanation:
                'Com inflação comportada em 4,5%, rendeu próximo à Selic. Mas se a inflação dobrasse para 9%, o título pagaria (1,09 × 1,06) − 1 = 15,54% brutos — funcionando como seguro anti-inflação!',
            },
            {
              label: '5. Bônus do bolso: Aluguel de R$ 2.500/mês reajustado em ano de dólar forte (IPCA 4,52% vs. IGP-M 23,14% — dados reais de 2020)',
              calculation: 'Pelo IPCA: R$ 2.500 × 1,0452 = R$ 2.613,00 (+R$ 113/mês)\nPelo IGP-M: R$ 2.500 × 1,2314 = R$ 3.078,50 (+R$ 578,50/mês)',
              explanation:
                'A diferença foi de R$ 465,50 POR MÊS (R$ 5.586 no ano!) apenas pela troca do indexador no contrato. Conhecer indexadores protege você tanto investindo quanto assinando contratos.',
            },
          ],
          result:
            'No prazo de 1 ano, a LCI 92% do CDI (R$ 11.025,80) venceu até o CDB 110% do CDI (R$ 11.011,86); já o IPCA+ funciona como escudo se a inflação disparar.',
          takeaway:
            'Cada indexador brilha em um cenário econômico diferente — por isso carteiras maduras combinam CDI/Selic e IPCA em vez de apostar tudo em um só.',
        },
        pitfalls: [
          {
            title: 'Achar que "100% do CDI" significa dobrar o dinheiro no ano',
            mistake:
              'Ver "100% do CDI" e imaginar que R$ 1.000 vão virar R$ 2.000 em 12 meses.',
            howToAvoid:
              '"100% do CDI" significa 100% da *taxa* anual do CDI. Se o CDI está em 11,15% a.a., 100% do CDI rende 11,15% ao ano (bruto).',
          },
          {
            title: 'Achar que o CDI é um investimento comprável',
            mistake:
              'Procurar "onde comprar CDI" na corretora.',
            howToAvoid:
              'CDI é apenas a taxa de referência (o termômetro). Você compra títulos *atrelados* ao CDI, como CDB, LCI, LCA ou fundos DI.',
          },
          {
            title: 'Assinar contratos de aluguel ou financiamento sem olhar o indexador',
            mistake:
              'Focar apenas na parcela inicial e ignorar que o reajuste anual está atrelado ao IGP-M em vez do IPCA.',
            howToAvoid:
              'Sempre negocie reajustes contratuais pelo IPCA, que reflete melhor a inflação do salário e do consumo doméstico.',
          },
        ],
        simulatorLinks: [
          {
            tab: 'cdb-lci',
            label: 'Testar CDB 110% CDI vs. LCI 92% CDI no Comparador',
            description:
              'Veja na prática o ponto de empate exato entre um CDB tributado e uma LCI/LCA isenta conforme os dias aplicados.',
            preset: {
              initialAmount: 10000,
              days: 365,
              cdiRate: 11.15,
              cdbPctCdi: 110,
              lciPctCdi: 92,
            },
          },
        ],
        quiz: [
          {
            id: 'q2-ind-1',
            question:
              'Se a taxa Selic Meta está definida pelo Copom em 12,25% ao ano, em torno de qual valor anual estará a taxa CDI (Taxa DI)?',
            options: [
              'Metade da Selic (~6,12% ao ano).',
              'O dobro da Selic (~24,50% ao ano).',
              'Muito próxima da Selic, cerca de 0,10 ponto percentual abaixo (~12,15% ao ano).',
              'Sempre igual ao IPCA do mês.',
            ],
            correctIndex: 2,
            explanation:
              'Por arbitragens naturais do mercado interbancário, o CDI acompanha de perto a Selic Over, situando-se historicamente 0,10 ponto percentual abaixo da Selic Meta.',
          },
          {
            id: 'q2-ind-2',
            question:
              'Por que o IGP-M costuma subir muito mais do que o IPCA em períodos de forte alta do dólar e das commodities?',
            options: [
              'Porque o IGP-M só mede passagens aéreas internacionais.',
              'Porque 60% do cálculo do IGP-M vem de preços no atacado (IPA), muito influenciados por dólar e commodities, enquanto o IPCA foca no consumo das famílias no varejo.',
              'Porque o IGP-M é definido pelo Copom a cada 45 dias.',
              'Porque o IGP-M já inclui o Imposto de Renda.',
            ],
            correctIndex: 1,
            explanation:
              'A composição 60% atacado (IPA) + 30% varejo (IPC) + 10% construção (INCC) torna o IGP-M muito mais sensível ao câmbio e aos insumos industriais e agrícolas do que o IPCA.',
          },
          {
            id: 'q2-ind-3',
            question:
              'Um título rende "IPCA + 5% ao ano". Em um ano em que o IPCA foi de 6%, qual foi a taxa bruta composta correta do título?',
            options: [
              'Exatamente 11,00% (6% + 5%).',
              '11,30%, calculado por (1,06 × 1,05) − 1.',
              '1,00% (6% − 5%).',
              '30,00% (6% × 5%).',
            ],
            correctIndex: 1,
            explanation:
              'Em títulos híbridos, os fatores se multiplicam: (1 + 0,06) × (1 + 0,05) − 1 = 1,113 − 1 = 11,30% ao ano bruto.',
          },
        ],
        keyTakeaways: [
          'Selic é a taxa básica definida pelo BC a cada 45 dias; o CDI anda colado ~0,10 p.p. abaixo dela.',
          'Lembre-se da "Gangorra dos Juros": juros subindo derrubam o preço de títulos longos no curto prazo, enquanto Tesouro Selic e CDB CDI ficam firmes no eixo.',
          'IPCA mede a inflação oficial do consumidor; IGP-M tem 60% de atacado e oscila forte com o dólar.',
          'Em títulos IPCA + taxa fixa, o rendimento é composto: (1 + IPCA) × (1 + taxa) − 1 — e combinar indexadores protege você sem precisar adivinhar juros futuros.',
        ],
      },
    },
    {
      id: 'perfil-objetivos',
      phaseId: 'fase-2',
      order: 8,
      title: 'Perfil de investidor e objetivos (curto, médio e longo prazo)',
      shortTitle: 'Perfil e Objetivos',
      subtitle:
        'Descubra por que o prazo do objetivo manda mais do que o rótulo do questionário — e aprenda a dividir seus aportes entre metas de curto, médio e longo prazo.',
      readingTimeMinutes: 15,
      iconName: 'Compass',
      stage: 1,
      branchLabel: 'Estratégia',
      keyTerms: ['suitability', 'investidor-defensivo', 'sr-mercado', 'margem-seguranca', 'reserva-emergencia', 'liquidez-diaria', 'juros-compostos'],
      content: {
        lead: 'Quando você abre conta em qualquer corretora no Brasil, aparece um questionário obrigatório chamado Suitability (Perfil de Investidor). O resultado diz se você é Conservador, Moderado ou Arrojado — mas o verdadeiro segredo para investir com paz não é se prender a um único rótulo, e sim casar cada real com o prazo do seu objetivo.',
        learningGoals: [
          'Entender os três perfis clássicos (Conservador, Moderado e Arrojado) e a diferença entre tolerância emocional e capacidade financeira.',
          'Separar metas em três horizontes práticos: curto (até 2 anos), médio (2 a 5 anos) e longo prazo (5+ anos).',
          'Evitar o erro de aplicar dinheiro com data marcada próxima em ativos voláteis.',
          'Construir um Mapa de Objetivos concreto dividindo o aporte mensal entre diferentes prazos.',
        ],
        sections: [
          {
            id: 'suitability-na-pratica',
            heading: '1. Os três perfis de investidor (e as duas faces do risco)',
            paragraphs: [
              'Por determinação da {{cvm}}, toda instituição financeira precisa aplicar a Análise de Perfil do Investidor ({{suitability}}). Ela existe para mapear seu nível de conhecimento, sua situação financeira e como você reage emocionalmente quando um investimento cai temporariamente.',
              'Mas atenção: o risco tem **duas faces** que nem sempre caminham juntas — e você precisa respeitar a menor das duas:',
            ],
            bullets: [
              {
                title: 'Tolerância emocional ao risco ("estômago")',
                text: 'Se sua carteira cair 20% numa crise, você consegue manter a calma e continuar aportando — ou perde o sono e vende tudo no fundo do poço? Nenhuma planilha vence a ansiedade se você ultrapassar seu limite emocional.',
              },
              {
                title: 'Capacidade financeira de correr risco ("bolso e prazo")',
                text: 'Mesmo que você tenha "sangue frio", se vai precisar do dinheiro daqui a 10 meses para pagar a reforma da casa, sua **capacidade** de correr risco naquele dinheiro é ZERO.',
              },
            ],
            table: {
              headers: ['Perfil', 'Prioridade Principal', 'Como reage a oscilações', 'Exemplos típicos de alocação'],
              rows: [
                [
                  'Conservador',
                  'Preservação de capital e previsibilidade',
                  'Baixa tolerância a ver o saldo negativo, mesmo que temporariamente',
                  '90% a 100% em Renda Fixa segura (Tesouro Selic, CDBs líquidos, LCIs/LCAs, IPCA+ curtos)',
                ],
                [
                  'Moderado',
                  'Equilíbrio entre segurança e crescimento real',
                  'Aceita pequenas oscilações numa parte da carteira visando superar o CDI no médio/longo prazo',
                  'Maioria em Renda Fixa diversificada + parcela controlada (ex: 15% a 35%) em FIIs, ações ou ETFs',
                ],
                [
                  'Arrojado',
                  'Maximização de patrimônio no longo prazo',
                  'Entende que quedas de 20%–30% fazem parte do ciclo da bolsa e mantém foco de 10+ anos',
                  'Fatia relevante (40% a 70%+) em Renda Variável diversificada (Brasil + exterior) + Renda Fixa de equilíbrio',
                ],
              ],
              caption: 'Os percentuais são ilustrativos — sua reserva de emergência SEMPRE fica em ativos conservadores, mesmo para investidores arrojados!',
            },
            toggle: {
              title: 'Por que a sua idade NÃO define sozinha seu perfil (Zweig, Cap. 4)',
              content: [
                'Você provavelmente já ouviu a fórmula simplista `"100 − sua idade = percentual em ações"` (ex: alguém de 25 anos deveria colocar 75% na bolsa). No Capítulo 4 de *O Investidor Inteligente*, Jason Zweig desmonta essa regra com dois contrastes claros:',
              ],
              bullets: [
                '**Jovem de 25 anos juntando para dar entrada no imóvel em 2 anos:** apesar de ser jovem, o prazo é curtíssimo — colocar 75% desse dinheiro em ações seria temeridade, não estratégia.',
                '**Aposentado de 70 anos com previdência sobrando e patrimônio para os netos:** apesar da idade avançada, o horizonte daquele dinheiro excedente pode ser de 20+ anos, permitindo uma parcela relevante em ativos de crescimento.',
                '**Conclusão prática:** o que define o risco aceitável são as **circunstâncias de vida e a data de uso do dinheiro** — nunca um número isolado na certidão de nascimento.',
              ],
            },
          },
          {
            id: 'defensivo-vs-empreendedor',
            heading: '2. A virada de chave de Benjamin Graham: Investidor Defensivo vs. Empreendedor',
            paragraphs: [
              'Além do rótulo tradicional da CVM (*Conservador / Moderado / Arrojado*), Benjamin Graham propõe em *O Investidor Inteligente* uma divisão muito mais útil para o iniciante: ela não mede quanto risco você "acha que aguenta" nem quanto dinheiro tem, mas sim **quanto tempo e esforço analítico você está disposto a dedicar** ({{investidor-defensivo}}).',
            ],
            bullets: [
              {
                title: 'Investidor Defensivo (Passivo) — ideal para 90% das pessoas',
                text: 'Quer evitar erros graves, proteger seu capital com {{margem-seguranca}}, gastar pouquíssimas horas por ano acompanhando o mercado e ainda assim colher resultados excelentes no longo prazo usando estruturas simples (Tesouro Direto, renda fixa sólida e ETFs/carteira amplamente diversificada).',
              },
              {
                title: 'Investidor Empreendedor (Ativo) — exige trato profissional',
                text: 'Está disposto a encarar investimentos quase como um segundo emprego: ler relatórios financeiros, estudar balanços e monitorar empresas continuamente. Graham é franco: não existe "meio-termo preguiçoso" — tentar escolher ações individuais sem tempo e método quase sempre entrega resultado *pior* que o do investidor defensivo.',
              },
            ],
            toggle: {
              title: 'Colchão psicológico (25%–75%) e as 6 perguntas de circunstâncias de vida (Cap. 4)',
              content: [
                'Para a carteira de longo prazo do investidor defensivo, Graham sugeriu uma regra clássica de equilíbrio: nunca manter menos de **25%** nem mais de **75%** em ações (e o complemento em renda fixa de alta qualidade). Manter sempre uma fatia de segurança impede decisões extremas no pânico — e manter uma fatia de crescimento impede que a inflação corroa o longo prazo.',
                'Antes de definir o seu ponto dentro dessa faixa, responda honestamente às **6 perguntas de circunstâncias de vida** propostas por Jason Zweig:',
              ],
              bullets: [
                '1. Você é solteiro ou casado? Se tem cônjuge, qual é a estabilidade da renda dele(a)?',
                '2. Você tem filhos ou outros dependentes financeiros hoje ou nos próximos anos?',
                '3. Sua profissão/empresa tem renda estável ou oscila forte em crises econômicas?',
                '4. Seu patrimônio já conta com outra fonte segura (previdência, aluguel, negócio consolidado)?',
                '5. Quanto tempo falta até você precisar sacar parte relevante desse dinheiro?',
                '6. Quanto de queda temporária (em Reais, não só em %) faria você perder o sono?',
              ],
            },
          },
          {
            id: 'horizonte-de-tempo',
            heading: '3. O prazo manda: Curto, Médio e Longo Prazo',
            paragraphs: [
              'O erro mais comum de quem descobre que é "Arrojado" no teste da corretora é achar que precisa colocar 100% do dinheiro na bolsa. E o erro oposto de quem sai "Conservador" é achar que nunca poderá ter um ETF ou FII sequer para a aposentadoria daqui a 25 anos.',
              'Na prática, **cada objetivo seu tem um perfil próprio**, ditado pelo horizonte de tempo:',
            ],
            bullets: [
              {
                title: 'Curto Prazo (0 a 2 anos) — Regra: não pode perder valor',
                text: 'Exemplos: reserva de emergência, férias do próximo ano, troca de notebook, IPVA/seguro anual. **Onde alocar:** 100% Renda Fixa pós-fixada e segura (Tesouro Selic, CDB 100% CDI com liquidez diária ou vencimento compatível). Jamais coloque dinheiro de curto prazo em ações ou títulos longos que sofrem marcação a mercado.',
              },
              {
                title: 'Médio Prazo (2 a 5 anos) — Regra: previsibilidade com taxa melhor',
                text: 'Exemplos: entrada de apartamento, casamento, troca de carro, curso/pós-graduação. **Onde alocar:** Renda Fixa com vencimento casado com a meta (LCI/LCA, CDBs de prazo fechado, Tesouro Prefixado ou Tesouro IPCA+ com vencimento próximo à data do objetivo).',
              },
              {
                title: 'Longo Prazo (5 a 30+ anos) — Regra: multiplicar poder de compra',
                text: 'Exemplos: independência financeira, aposentadoria complementar, futuro dos filhos. **Onde alocar:** combinação de Tesouro IPCA+ longo + Renda Variável diversificada (ações de boas empresas, FIIs, ETFs globais) de acordo com seu estômago.',
              },
            ],
            callout: {
              variant: 'tip',
              title: 'Regra prática do "Teste do Travesseiro"',
              content: [
                'Se você acorda de madrugada checando a cotação da bolsa ou fica nervoso a cada notícia no jornal, sua exposição a risco está acima do seu perfil real. Reduza o percentual de renda variável até o ponto em que você consiga dormir tranquilo — a melhor carteira não é a mais agressiva na teoria, mas aquela que você consegue **manter por 20 anos sem abandonar no meio de uma crise**.',
              ],
            },
          },
          {
            id: 'psicologia-sr-mercado',
            heading: '4. Temperamento vence QI: Sr. Mercado, Aversão à Perda e o que você controla',
            paragraphs: [
              'No prefácio de *O Investidor Inteligente*, Warren Buffett afirma que investir bem **não exige um QI de gênio, mas um temperamento estável**. A prova histórica favorita do livro é **Sir Isaac Newton** — um dos maiores gênios da humanidade. Em 1720, na Bolha dos Mares do Sul (Inglaterra), Newton vendeu suas ações cedo com um ótimo lucro de +100% (£7.000). Meses depois, ao ver amigos enriquecendo rapidamente enquanto a bolha continuava subindo, cedeu à euforia, voltou a comprar perto do topo e perdeu £20.000 — resumindo o episódio na frase célebre: *"Consigo calcular o movimento dos corpos celestes, mas não a loucura das pessoas."*',
              'Para blindar sua mente contra essa montanha-russa, Graham criou a parábola do **{{sr-mercado}}** (Cap. 8): imagine que a bolsa é um sócio temperamental que bate à sua porta todos os dias gritando um preço diferente para comprar ou vender sua parte. Num dia está eufórico; no outro, em depressão profunda. A genialidade de Graham está na resposta: **você nunca é obrigado a negociar com ele!** Jason Zweig reforça com o "teste da casa": você ligaria para um corretor perguntando o preço da sua casa às 13h24 e de novo às 13h37 e sairia correndo para vendê-la porque um vizinho mal-humorado ofereceu metade do valor? A psicologia comportamental (Kahneman & Tversky) explica o perigo de checar cotações o tempo todo: a **aversão à perda** faz a dor de perder R$ 1.000 doer **mais de duas vezes mais** do que o prazer de ganhar R$ 1.000.',
            ],
            bullets: [
              {
                title: '1. Controle seus custos',
                text: 'Taxas de administração, corretagem e spread saem diretamente do seu bolso todos os anos — escolha produtos enxutos.',
              },
              {
                title: '2. Controle suas expectativas',
                text: 'Espere retornos realistas e compostos no longo prazo, nunca promessas de enriquecimento rápido.',
              },
              {
                title: '3. Controle seu risco e diversificação',
                text: 'Respeite seus prazos (baldes), mantenha reserva de emergência e jamais concentre tudo em um único emissor ou setor.',
              },
              {
                title: '4. Controle seus impostos',
                text: 'Respeite a tabela regressiva de IR, evite giros desnecessários e use isenções com matemática na ponta do lápis.',
              },
              {
                title: '5. Controle o mais decisivo: o seu comportamento',
                text: 'Como resume Zweig no Cap. 8, você não controla o humor do mercado, mas controla 100% da sua disciplina de aportar e não vender em pânico. Ao final desta aula, você pode assinar o seu próprio **Contrato do Investidor**!',
              },
            ],
          },
        ],
        analogy: {
          title: 'Escolher a roupa certa para cada ocasião do dia',
          subtitle: 'Você não veste terno para nadar nem chinelo para escalar',
          paragraphs: [
            'Ninguém se define como "uma pessoa 100% de casaco de inverno" o ano inteiro. Você escolhe a vestimenta conforme o destino: tênis confortável para correr, guarda-chuva para tempestade, roupa leve para a praia.',
            'Com o seu dinheiro é idêntico: o mesmo investidor usa uma "armadura conservadora" para a reserva e metas de 1 ano, uma "roupa estruturada" (renda fixa de prazo fechado) para o imóvel de 4 anos e um "equipamento de maratona" (carteira diversificada com renda variável + IPCA longo) para a aposentadoria em 25 anos.',
          ],
          takeaway:
            'Quem decide o nível de risco não é o seu ego — é a data em que você vai precisar usar aquele dinheiro.',
        },
        numericalExample: {
          title: 'O Mapa de Objetivos da Fernanda: dividindo R$ 1.200/mês por prazo',
          scenario:
            'Fernanda já completou sua reserva de emergência e hoje consegue investir R$ 1.200 todo mês. Em vez de jogar tudo num único investimento sem rumo, ela dividiu o aporte em 3 objetivos claros de curto, médio e longo prazo:',
          steps: [
            {
              label: 'Objetivo 1 — Curto Prazo: Viagem em 12 meses (R$ 380/mês | 32% do aporte)',
              calculation: 'Aplicação: CDB 100% CDI / Tesouro Selic (~0,75% a.m. líquido)\nEm 12 meses: R$ 4.560,00 do bolso + R$ 192,88 de juros = R$ 4.752,88',
              explanation:
                'Zero sustos: o valor cresce todo mês com previsibilidade total para comprar passagens e hospedagem na data planejada.',
            },
            {
              label: 'Objetivo 2 — Médio Prazo: Entrada do imóvel em 4 anos / 48 meses (R$ 420/mês | 35% do aporte)',
              calculation: 'Aplicação: LCI/LCA ou Renda Fixa de prazo casado (~0,82% a.m. líquido)\nEm 48 meses: R$ 20.160,00 do bolso + R$ 4.421,79 de juros = R$ 24.581,79',
              explanation:
                'Como não precisa sacar antes de 4 anos, captura taxas líquidas melhores sem expor a entrada da casa ao vaivém da bolsa.',
            },
            {
              label: 'Objetivo 3 — Longo Prazo: Independência Financeira em 25 anos (R$ 400/mês | 33% do aporte)',
              calculation: 'Aplicação: Carteira diversificada (IPCA+ longo + ETFs/Ações/FIIs) a 6,5% a.a. REAIS (acima da inflação)\nEm 25 anos: R$ 120.000,00 reais aportados → R$ 290.985,80 em poder de compra de HOJE!',
              explanation:
                'E o mais poderoso: assim que a viagem (ano 1) e a entrada do imóvel (ano 4) forem concluídas, se Fernanda redirecionar os outros R$ 800/mês para o Objetivo 3, seu patrimônio real em 25 anos ultrapassa facilmente R$ 700 mil em valores de hoje!',
            },
          ],
          result:
            'Com apenas R$ 1.200/mês organizados por prazo, Fernanda realiza a viagem em 1 ano, junta quase R$ 25 mil em 4 anos e constrói centenas de milhares de reais reais para o futuro.',
          takeaway:
            'Dar nome e data para cada real investido elimina a dúvida "onde investir agora?" e blinda você contra decisões impulsivas.',
        },
        pitfalls: [
          {
            title: 'Mentir no questionário de suitability para "desbloquear" produtos arriscados',
            mistake:
              'Marcar todas as respostas mais agressivas no cadastro da corretora mesmo nunca tendo investido, só para poder comprar ações ou derivativos.',
            howToAvoid:
              'Responda com 100% de honestidade. Começar pela renda fixa e ir adicionando renda variável gradualmente (ex: 5% → 10% → 20%) permite testar seu estômago com pouco dinheiro em risco.',
          },
          {
            title: 'Investir em um "bolo único" sem separar metas',
            mistake:
              'Misturar reserva de emergência, dinheiro da troca de carro e aposentadoria na mesma carteira de ações.',
            howToAvoid:
              'Quando o carro precisar ser trocado no meio de uma queda da bolsa, você será forçado a vender ações no prejuízo. Separe mentalmente (ou em planilhas/etiquetas) cada meta pelo prazo.',
          },
          {
            title: 'Copiar a carteira pronta de amigos ou influenciadores',
            mistake:
              'Replicar a carteira de alguém que tem R$ 2 milhões, 22 anos, sem filhos e horizonte de 30 anos quando você tem 38 anos, dois dependentes e precisa comprar imóvel em 3 anos.',
            howToAvoid:
              'Use carteiras públicas apenas para estudo didático; a sua alocação deve refletir sua renda, sua estabilidade e as suas datas.',
          },
          {
            title: 'Checar a cotação da carteira todo dia e reagir ao Sr. Mercado',
            mistake:
              'Abrir o aplicativo da corretora várias vezes ao dia, sofrer com a aversão à perda a cada oscilação normal e vender ativos de longo prazo no susto.',
            howToAvoid:
              'Trate o {{sr-mercado}} como servo, nunca como conselheiro. Acompanhe sua carteira com calma (ex: uma vez por mês, no dia do aporte) e foque nos 5 fatores que você realmente controla.',
          },
        ],
        simulatorLinks: [
          {
            tab: 'compound',
            label: 'Simular sua meta de Longo Prazo em valores reais',
            description:
              'Veja o crescimento de R$ 400/mês a 6,5% ao ano reais (acima da inflação) durante 25 anos.',
            preset: {
              initialAmount: 0,
              monthlyContribution: 400,
              annualRate: 6.5,
              years: 25,
            },
          },
        ],
        quiz: [
          {
            id: 'q2-perf-1',
            question:
              'Rafael tem perfil "Arrojado" no questionário da corretora e já investe em ações há anos. Agora ele juntou R$ 25.000 para pagar seu casamento daqui a exatos 11 meses. Onde esse dinheiro específico deve ficar?',
            options: [
              'Em ações de alto crescimento, já que o perfil dele é arrojado.',
              'Em renda fixa segura com liquidez diária ou vencimento em até 11 meses (ex: Tesouro Selic ou CDB 100% CDI), pois o horizonte é curto.',
              'Em Tesouro IPCA+ 2045 para proteger contra inflação.',
              'Em criptomoedas para tentar pagar a lua de mel com o lucro.',
            ],
            correctIndex: 1,
            explanation:
              'Mesmo para um investidor arrojado, objetivos de curto prazo (menos de 2 anos) exigem postura conservadora. Ações ou Tesouro IPCA+ 2045 podem estar em forte queda no mês do casamento.',
          },
          {
            id: 'q2-perf-2',
            question:
              'Qual a diferença entre "tolerância ao risco" e "capacidade de correr risco"?',
            options: [
              'São sinônimos exatos usados pela CVM.',
              'Tolerância é quanto você suporta emocionalmente ver oscilar; capacidade é quanto sua situação financeira e seu prazo realmente permitem oscilar sem comprometer metas.',
              'Capacidade depende da idade; tolerância depende apenas do saldo bancário.',
              'Só existe tolerância ao risco em investimentos de renda fixa.',
            ],
            correctIndex: 1,
            explanation:
              'Um investidor pode ter calma emocional (alta tolerância), mas ter baixa capacidade financeira (ex: sem reserva de emergência ou objetivo em 1 ano). O limite seguro é sempre o menor dos dois.',
          },
          {
            id: 'q2-perf-3',
            question:
              'Qual afirmação sobre a construção de metas financeiras está CORRETA?',
            options: [
              'Você só pode ter um único objetivo por vez e nunca investir para o longo prazo enquanto junta para o médio prazo.',
              'Separar o aporte mensal por prazos (curto, médio e longo) permite usar o investimento adequado para cada meta sem sacrificar o futuro.',
              'Um investidor conservador nunca deve investir no Tesouro Direto.',
              'O questionário de suitability nunca muda ao longo da vida.',
            ],
            correctIndex: 1,
            explanation:
              'Dividir aportes conforme o prazo (estratégia de baldes) alinha risco e vencimento a cada objetivo. Além disso, o perfil evolui com o tempo conforme você ganha conhecimento e patrimônio.',
          },
        ],
        keyTakeaways: [
          'Seu perfil real combina tolerância emocional (estômago), capacidade financeira (prazo/reserva) e dedicação ({{investidor-defensivo}} vs. empreendedor).',
          'Curto prazo (até 2 anos) é SEMPRE conservador — a data do objetivo manda muito mais do que a sua idade.',
          'Temperamento vence QI: ignore o mau humor diário do {{sr-mercado}} e proteja-se contra a aversão à perda.',
          'Controle o controlável: custos baixos, expectativas realistas, diversificação, impostos e disciplina comportamental.',
        ],
      },
    },
  ],
};
