import { Phase } from '../types/curriculum';

export const fase1: Phase = {
  id: 'fase-1',
  number: 1,
  title: 'Base e Matemática Financeira',
  shortTitle: 'Base e Matemática',
  description:
    'Os alicerces indispensáveis antes do primeiro aporte: blindagem do orçamento, defesa contra a inflação, o motor dos juros compostos e o tripé de toda decisão financeira.',
  accent: 'blue',
  stage: 1,
  topics: [
    {
      id: 'organizacao-reserva',
      phaseId: 'fase-1',
      order: 1,
      title: 'Organização financeira e reserva de emergência',
      shortTitle: 'Organização e Reserva',
      subtitle:
        'Antes de buscar o melhor investimento, você precisa arrumar a casa: eliminar dívidas destrutivas, criar sobra mensal consistente e montar seu colchão de segurança.',
      readingTimeMinutes: 12,
      iconName: 'ShieldCheck',
      stage: 1,
      branchLabel: 'Fundação',
      keyTerms: ['reserva-emergencia', 'margem-seguranca', 'liquidez-diaria', 'tesouro-direto', 'cdb', 'cdi', 'fgc'],
      content: {
        lead: 'Investir sem organização financeira e sem reserva de emergência é como tentar construir um prédio sobre areia molhada: no primeiro imprevisto da vida real, você é obrigado a resgatar no pior momento ou cair em juros bancários que destroem anos de esforço.',
        learningGoals: [
          'Entender a ordem correta das prioridades: dívidas caras → orçamento → reserva → investimentos de longo prazo.',
          'Calcular exatamente quanto você precisa acumular de reserva conforme sua estabilidade de renda.',
          'Escolher os lugares certos (e evitar os errados) para guardar sua reserva no Brasil.',
          'Aplicar o método "pague-se primeiro" para investir todo mês sem depender de "sobrar dinheiro".',
        ],
        sections: [
          {
            id: 'ordem-prioridades',
            heading: '1. Por que organização vem antes da corretora',
            paragraphs: [
              'Muitos iniciantes abrem conta na corretora buscando um investimento que renda 12% ou 15% ao ano, enquanto carregam dívidas no rotativo do cartão de crédito (que frequentemente ultrapassam 300% a 400% ao ano no Brasil) ou no cheque especial (acima de 130% ao ano). Essa conta nunca fecha: nenhum investimento seguro do planeta vence os juros do crédito bancário caro.',
              'Portanto, o **primeiro passo financeiro real** não é escolher um CDB ou uma ação — é fazer um raio-X honesto dos últimos 3 meses do seu extrato bancário e da fatura do cartão. Sem medir para onde o dinheiro vai, qualquer tentativa de economizar vira força de vontade passageira.',
              'Há também uma lição histórica duríssima que moldou a vida de **Benjamin Graham** (*O Investidor Inteligente*): ainda adolescente, ele viu sua família perder praticamente tudo na crise de 1907 porque sua mãe investiu ações usando dinheiro emprestado ("na margem"). A regra permanece intacta mais de um século depois: **jamais invista usando crédito, empréstimo ou dinheiro que comprometa suas contas básicas**.',
            ],
            bullets: [
              {
                title: 'Passo 1 — Mapeie seus gastos essenciais',
                text: 'Moradia (aluguel, condomínio, IPTU), alimentação básica, energia, água, internet, transporte necessário e saúde. Esse número é a base do seu custo de sobrevivência.',
              },
              {
                title: 'Passo 2 — Separe os gastos de estilo de vida',
                text: 'Restaurantes, streaming, entregas, viagens, compras por impulso. O objetivo não é zerar o lazer, mas torná-lo consciente e compatível com sua renda.',
              },
              {
                title: 'Passo 3 — Adote o hábito "pague-se primeiro"',
                text: 'Quem tenta investir apenas "o que sobra no fim do mês" quase nunca investe. Defina um valor realista (10%, 15% ou 20% da renda líquida) e transfira assim que o salário cair na conta.',
              },
            ],
            toggle: {
              title: 'A regra 50-30-20 funciona para todo mundo no Brasil?',
              content: [
                'A famosa regra 50-30-20 sugere dividir a renda líquida em 50% para necessidades essenciais, 30% para desejos/lazer e 20% para investimentos ou quitação de dívidas.',
                'Ela é um excelente norte inicial, mas **não é uma lei rígida**. Em cidades com custo de moradia elevado ou para quem ganha menos, os gastos essenciais podem ocupar 65% ou 70% da renda. Nesse caso, começar investindo 5% ou 10% com consistência já cria o músculo do investidor — e conforme sua renda cresce, você direciona a maior parte dos aumentos para os aportes.',
              ],
            },
          },
          {
            id: 'dimensionando-reserva',
            heading: '2. Como dimensionar sua reserva de emergência',
            paragraphs: [
              'A {{reserva-emergencia}} existe para uma única missão: absorver choques financeiros reais (demissão, queda de faturamento, problema de saúde, conserto urgente de carro ou casa) sem que você precise se endividar nem vender investimentos de longo prazo com prejuízo. Como resume Jason Zweig nos comentários de *O Investidor Inteligente*: **"independentemente da sua idade, você pode precisar do dinheiro não daqui a 40 anos, mas daqui a 40 minutos."**',
              'Um detalhe técnico muito importante: **a reserva é calculada sobre o seu custo mensal essencial, e não sobre o seu salário bruto**. Se você ganha R$ 6.000, mas consegue manter sua vida funcionando com R$ 3.800 em um cenário de aperto, a base de cálculo é R$ 3.800.',
            ],
            callout: {
              variant: 'info',
              title: 'A Margem de Segurança aplicada ao seu orçamento (Analogia da Ponte)',
              content: [
                'Warren Buffett resumiu o conceito central de Benjamin Graham — a {{margem-seguranca}} — com uma imagem inesquecível: *"Se você constrói uma ponte para aguentar 15 toneladas, mas só deixa passar caminhões de 5 toneladas, ela nunca desaba."*',
                'Na organização financeira, essa ponte é a sua reserva: não dimensione o colchão no limite apertado da sorte. Se você está em dúvida entre guardar 4 ou 6 meses de gastos essenciais, escolha 6 — essa folga é o que impede que um imprevisto duplo derrube todo o seu plano de investimentos.',
              ],
            },
            table: {
              headers: ['Perfil Profissional', 'Tamanho Recomendado', 'Motivo Prático'],
              rows: [
                [
                  'Servidor público concursado / estabilidade muito alta',
                  '3 a 6 meses do custo essencial',
                  'Risco baixíssimo de perda abrupta de renda, mas ainda sujeito a imprevistos de saúde ou família.',
                ],
                [
                  'Trabalhador CLT (setor privado)',
                  '6 meses do custo essencial',
                  'Tempo prudente para recolocação profissional caso haja desligamento, somado a imprevistos.',
                ],
                [
                  'Autônomo, MEI, freelancer, empresário ou com dependentes',
                  '6 a 12 meses do custo essencial',
                  'Receita oscila mês a mês e não há FGTS ou seguro-desemprego para amortecer quedas de faturamento.',
                ],
              ],
              caption: 'Dimensionamento prático da reserva conforme previsibilidade de renda.',
            },
          },
          {
            id: 'onde-deixar-reserva',
            heading: '3. Onde guardar (e onde NUNCA guardar) a reserva',
            paragraphs: [
              'Para a reserva de emergência, rentabilidade fica em terceiro lugar. Os dois critérios inegociáveis são **segurança máxima** e **{{liquidez-diaria}}** (o dinheiro precisa voltar para a sua conta no mesmo dia ou no máximo no próximo dia útil, sem risco de você sacar menos do que colocou).',
              'No mercado brasileiro, existem duas opções principais amplamente consolidadas para essa função:',
            ],
            bullets: [
              {
                title: 'Tesouro Selic (no Tesouro Direto)',
                text: 'Título público federal emitido pelo Governo do Brasil ({{tesouro-direto}}). Tem o menor risco de crédito do país, acompanha a taxa básica de juros e permite resgate em dias úteis (geralmente no mesmo dia para pedidos até 13h ou no dia útil seguinte). Valores até R$ 10.000 no Tesouro Selic são isentos da taxa de custódia da B3.',
              },
              {
                title: 'CDB de liquidez diária pagando ao menos 100% do CDI (de banco sólido)',
                text: 'Emitido por grandes bancos tradicionais ou bancos digitais consolidados, com proteção do {{fgc}} e resgate rápido — muitos oferecem resgate imediato (D+0), inclusive à noite e nos fins de semana.',
              },
              {
                title: 'O que evitar para a reserva',
                text: 'Poupança (rende muito menos que 100% do {{cdi}} na maior parte do tempo e só credita juros no "aniversário" mensal), ações/FIIs (podem estar em queda de 30% exatamente no dia da sua emergência) e CDBs/LCIs sem liquidez diária (dinheiro preso até o vencimento).',
              },
            ],
            callout: {
              variant: 'tip',
              title: 'Dica prática de divisão em duas camadas',
              content: [
                'Você pode deixar uma pequena fatia (ex: 1 mês de despesas) em um {{cdb}} 100% do {{cdi}} com resgate imediato 24h (inclusive sábado/domingo) no seu banco principal, para urgências instantâneas de madrugada ou fim de semana, e o restante (5 meses) no {{tesouro-direto|Tesouro Selic}} ou em outro CDB sólido de liquidez diária.',
              ],
            },
          },
        ],
        analogy: {
          title: 'O estepe e o cinto de segurança do carro',
          subtitle: 'Segurança e prontidão vencem velocidade',
          paragraphs: [
            'Imagine que você vai fazer uma viagem longa de carro. Você não escolhe o pneu estepe pensando em bater recorde de velocidade na pista — você só precisa ter certeza absoluta de que ele estará calibrado, íntegro e pronto no porta-malas caso um pneu fure à noite no meio da estrada.',
            'A reserva de emergência é exatamente esse estepe financeiro. Quando ela existe, um imprevisto vira apenas um aborrecimento contornável; sem ela, o mesmo imprevisto vira uma bola de neve de dívidas no cartão de crédito.',
          ],
          takeaway:
            'A reserva não existe para deixar você rico — ela existe para impedir que um imprevisto deixe você pobre.',
        },
        numericalExample: {
          title: 'Construindo a reserva da Marina (e o custo de não tê-la)',
          scenario:
            'Marina trabalha sob regime CLT e recebe R$ 4.500 líquidos por mês. Depois de revisar 3 meses de extratos, descobriu que seus custos essenciais somam R$ 3.000/mês (aluguel + condomínio R$ 1.500, supermercado R$ 800, contas básicas R$ 300, transporte e saúde R$ 400). Ela destina R$ 900 para lazer e consegue separar R$ 600 todo mês no dia do pagamento.',
          steps: [
            {
              label: '1. Definir a meta da reserva (6 meses de custo essencial)',
              calculation: '6 meses × R$ 3.000 = R$ 18.000,00',
              explanation:
                'Repare que a base é R$ 3.000 (despesas essenciais), e não o salário de R$ 4.500. Isso torna a meta atingível e realista.',
            },
            {
              label: '2. Tempo necessário aplicando R$ 600/mês em reserva líquida',
              calculation: 'Sem rendimento: R$ 18.000 ÷ R$ 600 = 30 meses',
              explanation:
                'Se deixasse o dinheiro parado sem render, Marina precisaria de exatamente 2 anos e meio.',
            },
            {
              label: '3. Com rendimento líquido médio de 0,75% ao mês (CDB 100% CDI / Tesouro Selic)',
              calculation: '28 meses × R$ 600 aportados = R$ 16.800,00 do bolso + R$ 1.816,92 de juros líquidos = R$ 18.616,92',
              explanation:
                'Os próprios rendimentos da reserva pagam mais de 3 aportes inteiros, reduzindo o prazo em 2 meses completos. Se ela também direcionar metade do 13º salário (R$ 2.250/ano), completa a meta em cerca de 21 meses.',
            },
            {
              label: '4. O custo real de NÃO ter reserva diante de um imprevisto de R$ 3.000',
              calculation: 'R$ 3.000 no rotativo do cartão (13% a.m.) por 3 meses = R$ 3.000 × (1,13)³ = R$ 4.328,69',
              explanation:
                'Sem colchão de segurança, um único conserto ou despesa médica de R$ 3.000 gera R$ 1.328,69 de juros em apenas 90 dias — mais do que 2 meses inteiros de esforço de poupança jogados fora.',
            },
          ],
          result:
            'Meta de R$ 18.000 alcançada em 28 meses (com R$ 1.816,92 vindos dos juros) — evitando prejuízos de mais de R$ 1.300 a cada emergência financiada no cartão.',
          takeaway:
            'Antes de perseguir 1% a mais de rentabilidade na bolsa, construir sua reserva já gera um "retorno invisível" gigantesco ao blindar você dos juros das dívidas.',
          extraToggle: {
            title: 'E se eu precisar usar parte da reserva? O que faço depois?',
            content: [
              'Usar a reserva numa emergência real **não é fracasso** — é exatamente para isso que ela foi criada! Se você precisou sacar R$ 4.000 para uma cirurgia ou manutenção urgente, pause temporariamente novos aportes em renda variável e direcione seus próximos aportes mensais para recompor a reserva até voltar à meta definida.',
            ],
          },
        },
        pitfalls: [
          {
            title: 'Investir enquanto paga juros de cartão ou empréstimo pessoal',
            mistake:
              'Aplicar R$ 300/mês num CDB que rende ~0,8% ao mês enquanto mantém uma dívida que cresce a 8% ou 13% ao mês.',
            howToAvoid:
              'Mantenha apenas um mini-colchão emergencial inicial (ex: R$ 1.000 a R$ 2.000) para não voltar ao cheque especial e ataque agressivamente qualquer dívida com juros acima da taxa Selic.',
          },
          {
            title: 'Travar a reserva em busca de "115% do CDI"',
            mistake:
              'Colocar o dinheiro de emergência num CDB ou LCI com vencimento em 2 anos sem resgate antecipado porque a taxa era um pouco mais alta.',
            howToAvoid:
              'Verifique sempre o campo "Liquidez" antes de clicar em investir. Para a reserva, precisa estar escrito explicitamente: Liquidez Diária (D+0 ou D+1).',
          },
          {
            title: 'Confundir oportunidade de consumo com emergência',
            mistake:
              'Sacar dinheiro da reserva para aproveitar uma passagem aérea promocional, Black Friday ou troca de celular que ainda funciona.',
            howToAvoid:
              'Faça o teste das 3 perguntas: é inesperado? É necessário? É urgente? Se alguma resposta for "não", deve sair de uma meta separada de consumo, nunca da reserva.',
          },
          {
            title: 'Investir com dinheiro emprestado ou alavancado',
            mistake:
              'Pegar empréstimo bancário, parcelar fatura ou usar "margem" na corretora acreditando que o retorno do investimento pagará os juros da dívida.',
            howToAvoid:
              'Como a própria história da família de Benjamin Graham ensinou em 1907, dívida + volatilidade é receita de ruína. Invista apenas capital próprio que excede seu custo essencial.',
          },
        ],
        simulatorLinks: [
          {
            tab: 'compound',
            label: 'Simular o prazo da sua Reserva de Emergência',
            description:
              'Use a Calculadora de Juros Compostos já configurada com aportes de R$ 600/mês para estimar em quantos meses você completa sua meta.',
            preset: {
              initialAmount: 0,
              monthlyContribution: 600,
              annualRate: 9.5,
              years: 3,
            },
          },
        ],
        quiz: [
          {
            id: 'q1-reserva-1',
            question:
              'João é designer autônomo (MEI), ganha em média R$ 6.000/mês e seus custos fixos essenciais somam R$ 3.500/mês. Qual é a forma mais adequada de dimensionar sua reserva de emergência?',
            options: [
              '3 meses do salário bruto (R$ 18.000), aplicada em ações que pagam dividendos.',
              '6 a 12 meses dos custos essenciais (R$ 21.000 a R$ 42.000), em investimento seguro e com liquidez diária.',
              '1 mês de gastos na conta corrente e o restante em uma LCI com carência de 2 anos.',
              'Não precisa de reserva se tiver limite alto no cartão de crédito.',
            ],
            correctIndex: 1,
            explanation:
              'Profissionais autônomos têm renda variável e não contam com FGTS/seguro-desemprego, por isso o recomendado é de 6 a 12 meses sobre os custos essenciais (R$ 3.500), sempre priorizando segurança e liquidez diária. Limite de cartão é dívida cara, nunca reserva.',
          },
          {
            id: 'q1-reserva-2',
            question:
              'Entre as opções abaixo, qual atende corretamente aos critérios de uma reserva de emergência no Brasil?',
            options: [
              'Um CDB pagando 120% do CDI com resgate permitido apenas no vencimento daqui a 3 anos.',
              'Cotas de um Fundo Imobiliário (FII) que paga rendimentos todo mês.',
              'Tesouro Selic ou CDB 100% do CDI com liquidez diária de um banco sólido.',
              'Tesouro Prefixado 2031 porque garante uma taxa alta até o vencimento.',
            ],
            correctIndex: 2,
            explanation:
              'A reserva exige segurança e resgate rápido sem volatilidade relevante. Tesouro Selic e CDB 100% do CDI com liquidez diária (de instituições sólidas) entregam exatamente isso. FIIs e Tesouro Prefixado oscilam de preço e podem dar prejuízo no resgate antecipado; o CDB de 3 anos não tem liquidez.',
          },
          {
            id: 'q1-reserva-3',
            question:
              'Qual estratégia financeira faz mais sentido para alguém com R$ 5.000 de dívida no rotativo do cartão (12% ao mês) e R$ 500 sobrando por mês?',
            options: [
              'Investir os R$ 500/mês em renda fixa a 0,9% ao mês e ir pagando o mínimo da fatura.',
              'Negociar e quitar primeiro a dívida cara (reduzindo os juros destrutivos), mantendo apenas um pequeno caixa para evitar novas dívidas.',
              'Colocar os R$ 500/mês em ações para tentar multiplicar rápido e quitar o cartão.',
              'Ignorar a dívida até juntar R$ 10.000 de reserva de emergência.',
            ],
            correctIndex: 1,
            explanation:
              'Nenhuma aplicação segura rende 12% ao mês. Quitar ou renegociar dívidas de juros altíssimos equivale a um "retorno garantido" da taxa que você deixa de pagar.',
          },
        ],
        keyTakeaways: [
          'Organize o orçamento, elimine dívidas caras e nunca invista dinheiro emprestado.',
          'Calcule a reserva pelos seus gastos essenciais com {{margem-seguranca}} (3 a 12 meses conforme sua estabilidade): você pode precisar do dinheiro em 40 minutos, não em 40 anos.',
          'Na reserva, liquidez diária e segurança valem muito mais do que 0,5% extra de juros.',
          'Automatize o hábito de investir logo que receber — o dinheiro que "sobra" raramente existe.',
        ],
      },
    },
    {
      id: 'inflacao-poder-compra',
      phaseId: 'fase-1',
      order: 2,
      title: 'Inflação e perda do poder de compra',
      shortTitle: 'Inflação e Poder de Compra',
      subtitle:
        'Entenda o "imposto invisível" que corrói dinheiro parado na conta ou na poupança e descubra por que preservar o poder de compra é o primeiro alvo de todo investidor.',
      readingTimeMinutes: 12,
      iconName: 'Flame',
      stage: 1,
      branchLabel: 'Fundação',
      keyTerms: ['inflacao', 'ilusao-monetaria', 'ipca', 'rentabilidade-nominal', 'rentabilidade-real', 'juros-compostos'],
      content: {
        lead: 'Deixar dinheiro parado na conta corrente parece seguro porque o número na tela nunca diminui. Mas existe uma força silenciosa reduzindo quanto cada nota de R$ 100 consegue comprar no supermercado, no aluguel e na farmácia: a inflação.',
        learningGoals: [
          'Compreender o que é inflação na prática e por que ela age de forma composta ao longo dos anos.',
          'Entender como o IPCA mede a inflação oficial do Brasil e o conceito de inflação pessoal.',
          'Visualizar a diferença brutal entre guardar dinheiro parado, na poupança e acima da inflação.',
          'Saber quais classes de investimento ajudam a proteger seu patrimônio contra a alta de preços.',
        ],
        sections: [
          {
            id: 'o-que-e-inflacao',
            heading: '1. O que é inflação (e o que ela faz com seus R$ 100)',
            paragraphs: [
              '{{inflacao}} não é o preço de um único produto subindo por causa da entressafra — como o tomate ficar caro em um mês de chuva forte. Inflação é o **aumento contínuo e generalizado dos preços** de bens e serviços em toda a economia. Em outras palavras, não são apenas as coisas que ficam mais caras: é a sua moeda que perde valor de compra.',
              'Quem vive no Brasil sente isso na pele ao lembrar o que R$ 100 compravam no mercado dez anos atrás comparado a hoje. A nota continua sendo verde-azulada e estampando o número 100, mas o carrinho sai bem mais vazio. Esse fenômeno é chamado de **erosão do poder de compra**.',
              'Nosso cérebro, porém, é facilmente enganado por um viés psicológico chamado **{{ilusao-monetaria}}** (destacado por Jason Zweig em *O Investidor Inteligente* com base nas pesquisas de Shafir, Diamond e Tversky): quase todo mundo se sente mais feliz recebendo um rendimento de **+10%** num ano em que a inflação foi **11%** (perdendo poder de compra!) do que recebendo **+2%** num ano com inflação zero (ganhando poder de compra!). O motivo é simples: **a taxa nominal vai para a vitrine do banco; a inflação corrói às escondidas.**',
            ],
            callout: {
              variant: 'info',
              title: 'O histórico brasileiro importa',
              content: [
                'Desde a criação do Plano Real em 1994, o Brasil venceu a hiperinflação, mas historicamente convive com uma inflação média significativamente mais alta do que economias desenvolvidas — frequentemente orbitando entre 4% e 6% ao ano, com picos acima de 10% em períodos de crise.',
                'Com inflação de 5,5% ao ano, o custo de vida dobra em aproximadamente 13 anos. Ignorar a inflação no Brasil é um erro caríssimo.',
              ],
            },
          },
          {
            id: 'ipca-e-inflacao-pessoal',
            heading: '2. IPCA oficial vs. a sua "inflação pessoal"',
            paragraphs: [
              'O termômetro oficial da inflação no Brasil é o {{ipca}} (Índice Nacional de Preços ao Consumidor Amplo), calculado todos os meses pelo IBGE. Ele acompanha uma grande cesta de produtos e serviços — alimentação, habitação, transportes, vestuário, saúde, educação e comunicação — refletindo o consumo médio de famílias brasileiras com renda de 1 a 40 salários mínimos.',
              'Porém, cada família tem um padrão de consumo único. Se grande parte do seu orçamento vai para plano de saúde, mensalidade escolar e aluguel — itens que historicamente sobem acima da média — a sua **inflação pessoal** pode ser 1% ou 2% maior do que o IPCA divulgado no jornal.',
            ],
            table: {
              headers: ['Cenário de Inflação Anual', 'Acumulado em 5 anos', 'Acumulado em 10 anos', 'Poder de compra de R$ 1.000 após 10 anos'],
              rows: [
                ['3,5% ao ano (baixa)', '+18,77%', '+41,06%', 'R$ 708,92'],
                ['5,5% ao ano (média histórica BR)', '+30,70%', '+70,81%', 'R$ 585,43'],
                ['8,0% ao ano (pressionada)', '+46,93%', '+115,89%', 'R$ 463,19'],
              ],
              caption: 'Repare que a inflação é composta: 8% ao ano por 10 anos gera +115,89%, e não 80%.',
            },
          },
          {
            id: 'como-se-proteger',
            heading: '3. Como a inflação destrói quem "não investe" — e como se blindar',
            paragraphs: [
              'Muita gente tem medo de investir por receio de "perder dinheiro". A ironia é que **não investir garante uma perda certa e progressiva de poder de compra**. Mesmo a caderneta de poupança, em diversos anos da última década, rendeu abaixo do IPCA — o que significa que o saldo em reais cresceu no papel, mas o poupador terminou o ano conseguindo comprar menos coisas do que no início.',
              'Para vencer a inflação no Brasil, você precisa buscar investimentos que entreguem {{rentabilidade-real}} positiva (retorno acima do IPCA já descontando impostos):',
            ],
            bullets: [
              {
                title: 'Curto prazo (reserva e metas até 2 anos)',
                text: 'Títulos pós-fixados ligados à taxa Selic ou ao CDI (como Tesouro Selic e CDBs 100% CDI) costumam superar a inflação na maior parte dos ciclos econômicos brasileiros porque o Banco Central eleva os juros quando a inflação sobe.',
              },
              {
                title: 'Médio e longo prazo (acima de 3–5 anos)',
                text: 'Títulos híbridos como o Tesouro IPCA+ garantem contratualmente a correção pela inflação oficial mais uma taxa fixa de juro real (ex: IPCA + 6% ao ano).',
              },
              {
                title: 'Longo prazo (crescimento patrimonial)',
                text: 'Empresas sólidas (ações) e imóveis bem localizados (FIIs) tendem a repassar a inflação em seus preços e aluguéis ao longo dos anos, protegendo e ampliando o poder de compra — ainda que não funcionem como escudo instantâneo no curto prazo.',
              },
            ],
            toggle: {
              title: 'Dois mitos clássicos sobre proteção contra inflação (Graham & Zweig)',
              content: [
                'No Capítulo 2 de *O Investidor Inteligente*, Benjamin Graham e Jason Zweig desmontam duas crenças muito populares que costumam decepcionar iniciantes:',
              ],
              bullets: [
                '**Mito 1 — "Ações sempre protegem contra qualquer inflação":** Zweig chama as ações de *"hedge pela metade"*. No levantamento histórico citado no livro, elas venceram a inflação em cerca de **78% dos períodos de 5 anos** — excelente no longo prazo —, **mas sofrem quando a inflação dispara acima de ~6% ao ano**, pois as empresas demoram para repassar custos e a alta dos juros pressiona suas cotações.',
                '**Mito 2 — "Ouro é a melhor blindagem contra a alta de preços":** Graham lembra que o ouro físico **não paga juros nem dividendos** e ainda carrega custos de guarda e spread na compra/venda. Como pilares mais confiáveis de defesa real, Zweig destaca os **títulos públicos indexados à inflação** (TIPS nos EUA — o equivalente direto do nosso **Tesouro IPCA+**) e os **fundos imobiliários (REITs / FIIs)**.',
              ],
            },
          },
        ],
        analogy: {
          title: 'A escada rolante descendo sem parar',
          subtitle: 'Ficar parado não significa permanecer no mesmo lugar',
          paragraphs: [
            'Imagine que você está em cima de uma escada rolante que desce lentamente o tempo todo. Ficar imóvel — como deixar dinheiro parado na conta corrente — não mantém você no mesmo andar: a cada minuto você está mais próximo do subsolo.',
            'Caminhar devagar para cima na mesma velocidade da escada (empatar com a inflação) apenas mantém você no mesmo ponto. Para realmente subir de andar — construir patrimônio de verdade — você precisa subir degraus mais rápido do que a escada desce.',
          ],
          takeaway:
            'O primeiro objetivo de investir não é enriquecer da noite para o dia; é sair da escada rolante descendente da inflação.',
        },
        numericalExample: {
          title: 'R$ 50.000 parados por 10 anos vs. investidos acima da inflação',
          scenario:
            'Carlos recebeu R$ 50.000 de uma venda e decidiu deixar o dinheiro "quieto e seguro" na conta corrente (0% de retorno) por 10 anos. Vamos comparar o resultado dele com o de sua irmã Beatriz, que aplicou os mesmos R$ 50.000 com um rendimento líquido médio de 9,5% ao ano. Considere uma inflação (IPCA) média de 5,5% ao ano durante a década.',
          steps: [
            {
              label: '1. Inflação composta acumulada em 10 anos (5,5% a.a.)',
              calculation: '(1 + 0,055)¹⁰ = 1,708144 → +70,81% de inflação acumulada',
              explanation:
                'O que custava R$ 50.000 hoje passará a custar R$ 85.407,22 daqui a 10 anos. Repare que não é 10 × 5,5% = 55%, pois a inflação incide sobre os preços já inflacionados do ano anterior.',
            },
            {
              label: '2. Poder de compra real dos R$ 50.000 parados de Carlos',
              calculation: 'R$ 50.000,00 ÷ 1,708144 = R$ 29.271,53 (em valores de hoje)',
              explanation:
                'O extrato bancário de Carlos ainda mostra R$ 50.000, mas ele perdeu R$ 20.728,47 em poder de compra — mais de 41% da riqueza evaporou em silêncio.',
            },
            {
              label: '3. Saldo nominal de Beatriz (9,5% a.a. líquidos por 10 anos)',
              calculation: 'R$ 50.000 × (1 + 0,095)¹⁰ = R$ 50.000 × 2,478228 = R$ 123.911,38',
              explanation:
                'No extrato, o valor mais do que dobrou. Mas quanto isso vale em poder de compra de hoje?',
            },
            {
              label: '4. Poder de compra real de Beatriz (descontando a inflação da década)',
              calculation: 'R$ 123.911,38 ÷ 1,708144 = R$ 72.541,51 (em valores de hoje)',
              explanation:
                'Enquanto Carlos perdeu 41,5% do seu poder de compra, Beatriz aumentou o poder de compra real em +45,08%. A diferença real entre os dois foi de R$ 43.269,98 em dinheiro de hoje!',
            },
          ],
          result:
            'Dinheiro parado caiu para R$ 29.271,53 reais de poder de compra; investido a 9,5% a.a. líquidos cresceu para R$ 72.541,51 reais de poder de compra.',
          takeaway:
            'Olhar apenas o saldo nominal engana. O único dinheiro que importa é o poder de compra real que você preserva e multiplica.',
        },
        pitfalls: [
          {
            title: 'Achar que a poupança sempre protege contra a inflação',
            mistake:
              'Deixar grandes quantias na caderneta de poupança achando que, por render algo todo mês, o dinheiro está protegido.',
            howToAvoid:
              'Quando a Selic está acima de 8,5% a.a., a poupança fica travada em 0,5% ao mês + TR (~6,17% a.a. + TR). Em anos de inflação de 7% a 10%, a poupança gera prejuízo real garantido.',
          },
          {
            title: 'Somar a inflação de cada ano em vez de compor',
            mistake:
              'Achar que 5% ao ano durante 10 anos significa "50% de inflação acumulada".',
            howToAvoid:
              'Inflação acumula exponencialmente: (1,05)¹⁰ − 1 = 62,89%. Quanto maior o horizonte de tempo (ex: aposentadoria), maior o estrago de subestimá-la.',
          },
          {
            title: 'Planejar metas longas em valores nominais de hoje',
            mistake:
              'Calcular que precisa de R$ 5.000/mês para viver bem hoje e achar que R$ 5.000/mês nominais terão o mesmo padrão de vida daqui a 20 anos.',
            howToAvoid:
              'Sempre faça projeções de longo prazo usando a taxa real (acima da inflação), assim o valor final já aparece expresso em poder de compra de hoje.',
          },
          {
            title: 'Cair na Ilusão Monetária olhando só o extrato nominal',
            mistake:
              'Comemorar um ano de "+9% na carteira" sem checar se o IPCA do mesmo ano foi de 10%, ou achar que comprar ouro/ações protege instantaneamente de qualquer surto inflacionário.',
            howToAvoid:
              'Compare sempre seu retorno líquido com o {{ipca}} do mesmo período e use títulos indexados (como o Tesouro IPCA+) como defesa direta de poder de compra para metas de médio e longo prazo.',
          },
        ],
        simulatorLinks: [
          {
            tab: 'rates',
            label: 'Calcular seu ganho real descontando a inflação',
            description:
              'Teste no simulador de Rentabilidade Nominal vs. Real quanto sobra de verdade acima do IPCA.',
            preset: {
              nominalRate: 9.5,
              inflationRate: 5.5,
            },
          },
        ],
        quiz: [
          {
            id: 'q1-inflacao-1',
            question:
              'Em um determinado ano, a aplicação de Lucas rendeu 6% líquidos, enquanto a inflação (IPCA) do período foi de 8%. O que aconteceu na prática com o patrimônio dele?',
            options: [
              'Ele teve um ganho real de 6%, pois o saldo em reais aumentou.',
              'Ele empatou, porque o rendimento foi positivo.',
              'Ele perdeu poder de compra, pois os preços subiram mais rápido do que o dinheiro rendeu.',
              'Ele ganhou 2% reais de diferença entre as taxas.',
            ],
            correctIndex: 2,
            explanation:
              'Quando o rendimento líquido (6%) fica abaixo da inflação (8%), ocorre rentabilidade real negativa (~ -1,85%). Comemorar o saldo nominal maior é exatamente o que a economia comportamental chama de Ilusão Monetária.',
          },
          {
            id: 'q1-inflacao-2',
            question:
              'Por que duas famílias morando na mesma cidade podem sentir efeitos diferentes da inflação mesmo com um único IPCA oficial divulgado pelo IBGE?',
            options: [
              'Porque o IPCA só mede preços de alimentos e combustíveis.',
              'Porque cada família tem uma cesta própria de gastos (inflação pessoal), com pesos diferentes para aluguel, saúde, educação e lazer.',
              'Porque a inflação oficial só vale para quem investe no Tesouro Direto.',
              'Porque o IPCA é calculado em dólar.',
            ],
            correctIndex: 1,
            explanation:
              'O IPCA representa uma média nacional ponderada. Se uma família gasta grande parcela da renda em itens que subiram mais (como mensalidade escolar ou plano de saúde), sua inflação pessoal será maior que o índice médio.',
          },
          {
            id: 'q1-inflacao-3',
            question:
              'Se a inflação for de 6% ao ano durante 10 anos consecutivos, a inflação acumulada no período será:',
            options: [
              'Exatamente 60%, pois basta multiplicar 6% por 10.',
              'Menor que 60%, pois os preços se ajustam ao longo do tempo.',
              'Maior que 60% (cerca de 79%), pois a inflação incide de forma composta ano após ano.',
              'Impossível de estimar sem saber a taxa Selic.',
            ],
            correctIndex: 2,
            explanation:
              'Assim como os investimentos, a inflação funciona por juros compostos: (1 + 0,06)¹⁰ − 1 = 79,08%. Cada novo aumento incide sobre preços que já tinham subido antes.',
          },
        ],
        keyTakeaways: [
          'Dinheiro parado não "preserva valor" — ele encolhe silenciosamente todo ano.',
          'Fuja da {{ilusao-monetaria}}: a taxa nominal vai para a vitrine, mas só o ganho real acima do IPCA aumenta sua riqueza.',
          'A inflação é exponencial: pequenas taxas anuais produzem grandes perdas em 10 ou 20 anos.',
          'Títulos indexados como o Tesouro IPCA+ e ativos produtivos no longo prazo formam a defesa mais sólida contra a erosão do poder de compra.',
        ],
      },
    },
    {
      id: 'juros-simples-compostos',
      phaseId: 'fase-1',
      order: 3,
      title: 'Juros simples vs. juros compostos',
      shortTitle: 'Juros Simples vs. Compostos',
      subtitle:
        'Domine a mecânica dos "juros sobre juros", descubra por que o tempo pesa mais que a sorte e entenda por que a curva exponencial parece lenta no começo e explosiva no final.',
      readingTimeMinutes: 14,
      iconName: 'TrendingUp',
      stage: 1,
      branchLabel: 'Matemática',
      keyTerms: ['juros-compostos', 'custo-medio', 'margem-seguranca', 'taxa-equivalente'],
      content: {
        lead: 'Poucos conceitos financeiros transformam tanto o futuro de uma pessoa quanto entender a diferença entre crescimento linear (juros simples) e crescimento exponencial (juros compostos). Nos investimentos de verdade, os juros compostos são o motor principal — mas exigem paciência para engrenar.',
        learningGoals: [
          'Diferenciar na prática como juros simples e juros compostos calculam o rendimento mês a mês.',
          'Dominar as três alavancas da multiplicação patrimonial: aporte, taxa e tempo.',
          'Usar a Regra dos 72 para estimar de cabeça em quanto tempo seu dinheiro dobra.',
          'Entender por que começar cedo com pouco vence começar tarde com muito.',
        ],
        sections: [
          {
            id: 'diferenca-estrutural',
            heading: '1. A diferença estrutural entre simples e compostos',
            paragraphs: [
              'Nos **juros simples**, a taxa incide *sempre sobre o valor inicial* (o capital original). Se você empresta R$ 1.000 a 10% ao ano em juros simples, ganha R$ 100 no 1º ano, R$ 100 no 2º ano, R$ 100 no 3º ano — uma linha reta previsível. No mercado financeiro brasileiro, quase nenhuma aplicação real funciona em juros simples (eles aparecem pontualmente em certas multas ou títulos curtíssimos fora do padrão).',
              'Nos **{{juros-compostos}}**, o rendimento de cada período se soma ao capital principal, e o período seguinte rende sobre o **novo total**. No 1º ano, R$ 1.000 a 10% rendem R$ 100 (saldo: R$ 1.100). No 2º ano, os 10% incidem sobre R$ 1.100 — rendendo R$ 110 (saldo: R$ 1.210). Você ganhou R$ 10 de juros sobre os juros do primeiro ano.',
            ],
            callout: {
              variant: 'formula',
              title: 'As duas fórmulas lado a lado',
              content: [
                'Onde M = Montante final, C = Capital inicial, i = taxa de juros por período (em decimal, ex: 10% = 0,10) e t = número de períodos.',
                'Observe onde está o tempo (t): nos juros simples ele apenas multiplica; nos juros compostos ele é o **expoente**. Essa mudança de posição altera completamente o destino do seu dinheiro.',
              ],
              formula: 'Juros Simples:   M = C × (1 + i × t)\nJuros Compostos: M = C × (1 + i)ᵗ',
            },
          },
          {
            id: 'tres-alavancas',
            heading: '2. As três alavancas — e por que o tempo é o rei',
            paragraphs: [
              'O seu patrimônio futuro depende de apenas três variáveis: **quanto você aporta**, **qual taxa consegue** e **por quanto tempo deixa o dinheiro trabalhar sem interromper**. Iniciantes costumam ficar obcecados pela taxa (procurando a ação mágica ou o CDB mais alto), quando na verdade o **aporte regular** (nos primeiros anos) e o **tempo** (nos anos seguintes) carregam quase todo o trabalho pesado.',
              'Existe um ponto de virada fascinante chamado de **ponto de inflexão dos juros compostos**: nos primeiros anos, quase todo o crescimento vem do dinheiro que sai do seu bolso. Conforme o bolo cresce, chega um momento em que os juros gerados em um único mês superam o valor que você consegue poupar do seu salário.',
            ],
            bullets: [
              {
                title: 'Anos 1 a 5 (Fase da construção)',
                text: 'O seu aporte mensal é o protagonista. Os juros parecem modestos — é aqui que muitos desistem por impaciência.',
              },
              {
                title: 'Anos 6 a 12 (Fase da aceleração)',
                text: 'Os juros acumulados já representam uma fatia relevante do patrimônio e começam a rivalizar com seus depósitos anuais.',
              },
              {
                title: 'Anos 15+ (Fase exponencial)',
                text: 'A maior parte do saldo final não saiu do seu bolso: veio exclusivamente dos juros sobre juros trabalhando 24 horas por dia.',
              },
            ],
            toggle: {
              title: 'Atalho mental: a Regra dos 72',
              content: [
                'Quer estimar de cabeça em quantos anos um investimento dobra de valor nos juros compostos? Basta dividir **72 pela taxa anual**!',
              ],
              bullets: [
                'A 6% ao ano (ex: ganho real conservador): 72 ÷ 6 ≈ 12 anos para dobrar o poder de compra.',
                'A 10% ao ano: 72 ÷ 10 ≈ 7,2 anos para dobrar (o valor exato é 7,27 anos!).',
                'A 12% ao ano: 72 ÷ 12 ≈ 6 anos para dobrar.',
                'Funciona contra você também: uma dívida a 12% ao mês dobra de tamanho em apenas 72 ÷ 12 = 6 meses!',
              ],
            },
          },
          {
            id: 'assimetria-perdas-custo-medio',
            heading: '3. O inimigo oculto dos compostos: Assimetria das Perdas e Aportes Periódicos',
            paragraphs: [
              'Nos juros compostos, evitar grandes tombos é ainda mais importante do que acertar grandes tacadas. O motivo é a **matemática assimétrica das perdas**, destacada no Capítulo 20 de *O Investidor Inteligente*: se você aplica R$ 10.000 e sofre uma queda de **50%**, sobram R$ 5.000. Para voltar aos mesmos R$ 10.000, você não precisa subir 50% — precisa subir **+100%**! Se cair **95%** numa bolha especulativa, precisa de uma alta quase impossível de **+1.900%** apenas para voltar ao zero a zero.',
              'Jason Zweig ilustra esse choque com um cálculo revelador (Figura 20-1 do livro), que traduzimos para Reais: imagine dois investidores começando com R$ 10.000. O **Investidor A** mantém uma estratégia disciplinada rendendo modestos **5% ao ano** constantes. O **Investidor B** tenta um atalho arriscado, perde **50% no 1º ano** (caindo para R$ 5.000) e, a partir do 2º ano, passa a ganhar o **DOBRO** da taxa do colega (**10% ao ano**). Mesmo rendendo o dobro todo santo ano, o Investidor B leva **mais de 16 anos** apenas para empatar (no 16º ano ainda está atrás: R$ 20.886,24 vs. R$ 21.828,75; só ultrapassa no 17º ano, com R$ 22.974,86 vs. R$ 22.920,18!).',
            ],
            table: {
              headers: ['Queda no Capital', 'De R$ 10.000 sobra', 'Alta necessária só para empatar', 'Anos a 10% a.a. para voltar ao zero'],
              rows: [
                ['−10%', 'R$ 9.000,00', '+11,1%', '1,1 ano'],
                ['−25%', 'R$ 7.500,00', '+33,3%', '3,0 anos'],
                ['−50%', 'R$ 5.000,00', '+100,0%', '7,3 anos'],
                ['−75%', 'R$ 2.500,00', '+300,0%', '14,5 anos'],
                ['−90%', 'R$ 1.000,00', '+900,0%', '24,2 anos'],
                ['−95%', 'R$ 500,00', '+1.900,0%', '31,4 anos'],
              ],
              caption: 'Quanto maior o tombo inicial, mais brutal é o esforço exponencial apenas para voltar ao ponto de partida.',
            },
            bullets: [
              {
                title: 'Aportes periódicos no piloto automático ({{custo-medio}})',
                text: 'No Capítulo 5, Graham e Zweig mostram o poder de investir uma quantia fixa todo mês sem tentar adivinhar o melhor momento. Durante a pior década da história da bolsa americana (1929–1939), quem colocou US$ 12.000 de uma só vez no topo terminou com apenas US$ 7.223; quem aportou US$ 100 por mês sem falhar durante a crise encerrou a década com **US$ 15.571** — comprando mais cotas enquanto os preços estavam baixos.',
              },
              {
                title: 'O multiplicador silencioso: reinvestir cada rendimento',
                text: 'O estudo secular de Dimson, Marsh e Staunton citado no Capítulo 5 revela que US$ 1 investido em ações por um século virou US$ 198 se o investidor gastasse os dividendos — mas explodiu para **US$ 16.797** (85 vezes mais!) quando cada provento foi reinvestido para alimentar os {{juros-compostos}}.',
              },
            ],
            callout: {
              variant: 'warning',
              title: 'Regra de ouro da bola de neve',
              content: [
                'Proteger o capital com {{margem-seguranca}} não é "medo de ganhar dinheiro" — é matemática pura. Uma única perda catastrófica rouba décadas de juros compostos. Experimente na prática no simulador interativo **Assimetria das Perdas** logo abaixo nesta aula.',
              ],
            },
          },
        ],
        analogy: {
          title: 'A bola de neve rolando montanha abaixo',
          subtitle: 'Pequeno esforço inicial, ganho desproporcional na descida',
          paragraphs: [
            'Imagine moldar uma pequena bola de neve no topo de uma colina comprida. Nas primeiras voltas, você precisa colocar neve com as próprias mãos (seus aportes mensais) e ela cresce bem devagar.',
            'À medida que ganha tamanho e desce a montanha (o tempo), cada giro completo envolve uma circunferência muito maior — grudando sozinha muito mais neve do que suas mãos jamais conseguiriam adicionar. O segredo, como dizem grandes investidores, é encontrar uma colina bem comprida (começar cedo) e não quebrar a bola no meio do caminho.',
          ],
          takeaway:
            'Nos juros compostos, o melhor dia para plantar a árvore foi há 10 anos; o segundo melhor dia é hoje.',
        },
        numericalExample: {
          title: 'R$ 10.000 a 10% ao ano: Juros Simples vs. Juros Compostos em 20 anos',
          scenario:
            'Suponha uma aplicação única de R$ 10.000 rendendo 10% ao ano, sem nenhum aporte adicional. Vamos acompanhar o saldo em quatro marcos de tempo nos dois regimes.',
          steps: [
            {
              label: 'Após 1 ano (o empate enganoso)',
              calculation: 'Simples: R$ 11.000,00   |   Compostos: R$ 10.000 × (1,10)¹ = R$ 11.000,00',
              explanation:
                'No primeiro período, os dois regimes são idênticos. É por isso que, no curto prazo, o cérebro humano subestima o poder exponencial.',
            },
            {
              label: 'Após 5 anos (a vantagem começa a aparecer)',
              calculation: 'Simples: R$ 15.000,00   |   Compostos: R$ 10.000 × (1,10)⁵ = R$ 16.105,10',
              explanation:
                'Já surgem R$ 1.105,10 extras exclusivamente de juros sobre juros.',
            },
            {
              label: 'Após 10 anos (a curva se descola)',
              calculation: 'Simples: R$ 20.000,00   |   Compostos: R$ 10.000 × (1,10)¹⁰ = R$ 25.937,42',
              explanation:
                'Enquanto os juros simples dobraram o capital (+100%), os compostos entregaram +159,37%.',
            },
            {
              label: 'Após 20 anos (o salto exponencial)',
              calculation: 'Simples: R$ 30.000,00   |   Compostos: R$ 10.000 × (1,10)²⁰ = R$ 67.275,00',
              explanation:
                'Os mesmos R$ 10.000 viraram R$ 67.275,00 — R$ 37.275,00 a mais do que nos juros simples! Apenas no 20º ano, os juros compostos rendem R$ 6.115,91 em um único ano (mais de 60% do capital original em 12 meses).',
            },
          ],
          result:
            'Em 20 anos, os juros compostos entregam mais do que o DOBRO dos juros simples (R$ 67.275 vs. R$ 30.000) com a mesma taxa de 10% a.a.',
          takeaway:
            'Quanto mais longo o horizonte, mais a curva exponencial domina. E quando somamos aportes mensais, o efeito é ainda maior.',
          extraToggle: {
            title: 'Bônus em R$: o preço de adiar o início por apenas 5 anos',
            content: [
              'Considere investir R$ 500 por mês a 10% ao ano (equivalente a ~0,7974% ao mês):',
            ],
            bullets: [
              'Durante 20 anos: você tira R$ 120.000 do bolso e acumula R$ 359.129,62 (R$ 239.129,62 de juros).',
              'Durante 25 anos: você tira R$ 150.000 do bolso (+R$ 30.000) e acumula R$ 616.662,46 (R$ 466.662,46 de juros!).',
              'Cinco anos adicionais — apenas R$ 30 mil a mais aportados — produziram R$ 257.532,84 extras no resultado final!',
            ],
          },
        },
        pitfalls: [
          {
            title: 'Interromper o composto sacando ou trocando de investimento o tempo todo',
            mistake:
              'Resgatar títulos de renda fixa a cada 6 meses para migrar atrás de uma taxa ligeiramente maior.',
            howToAvoid:
              'Cada resgate antecipa o pagamento de Imposto de Renda sobre o lucro. O dinheiro que vai para a Receita Federal deixa de render juros compostos para você nos anos seguintes.',
          },
          {
            title: 'Esperar "ganhar mais" para começar a investir',
            mistake:
              'Adiar o primeiro aporte por 5 anos esperando ter R$ 2.000 sobrando por mês, em vez de começar hoje com R$ 200 ou R$ 300.',
            howToAvoid:
              'Comece com o valor que cabe hoje. Além de colocar o tempo a seu favor imediatamente, você aprende na prática com valores pequenos quando os erros custam pouco.',
          },
          {
            title: 'Ignorar os juros compostos nas dívidas e parcelamentos com juros',
            mistake:
              'Olhar apenas "se a parcela cabe no bolso" em financiamentos ou empréstimos longos.',
            howToAvoid:
              'Os juros compostos não têm lado: trabalham para quem investe e destroem quem se endivida. Sempre cheque o CET (Custo Efetivo Total) antes de financiar qualquer coisa.',
          },
          {
            title: 'Arriscar grandes perdas tentando acelerar a bola de neve',
            mistake:
              'Colocar dinheiro relevante em apostas especulativas ou ativos da moda buscando "dobrar rápido", sofrendo uma queda de 50% a 80%.',
            howToAvoid:
              'Lembre-se da Assimetria das Perdas: cair 50% exige subir 100% só para empatar. Constância com {{custo-medio}} e proteção contra tombos graves vence a pressa no longo prazo.',
          },
        ],
        simulatorLinks: [
          {
            tab: 'compound',
            label: 'Testar na Calculadora de Juros Compostos',
            description:
              'Simule R$ 10.000 iniciais + R$ 500/mês a 10% a.a. por 20 anos e veja no gráfico o momento exato em que os juros ultrapassam seu dinheiro aportado.',
            preset: {
              initialAmount: 10000,
              monthlyContribution: 500,
              annualRate: 10,
              years: 20,
            },
          },
        ],
        quiz: [
          {
            id: 'q1-compostos-1',
            question:
              'Você aplica R$ 5.000 a uma taxa de 1% ao mês no regime de juros compostos. Qual será o rendimento especificamente no 2º mês?',
            options: [
              'Exatamente R$ 50,00, igual ao 1º mês.',
              'R$ 50,50, porque o 1% do 2º mês incide sobre os R$ 5.050,00 acumulados.',
              'R$ 100,00, pois os juros dobram todo mês.',
              'R$ 51,00, pois sempre soma R$ 1 a cada mês.',
            ],
            correctIndex: 1,
            explanation:
              'No 1º mês, 1% de R$ 5.000 = R$ 50,00 (novo saldo: R$ 5.050,00). No 2º mês, 1% incide sobre R$ 5.050,00, resultando em R$ 50,50 de rendimento (R$ 0,50 vindos dos juros do mês anterior).',
          },
          {
            id: 'q1-compostos-2',
            question:
              'Usando a Regra dos 72, aproximadamente quantos anos leva para um capital dobrar de valor rendendo 9% ao ano em juros compostos?',
            options: ['6 anos', '8 anos', '11 anos', '12 anos'],
            correctIndex: 1,
            explanation:
              'Pela Regra dos 72: 72 ÷ 9 = 8 anos (o cálculo exato por logaritmo dá 8,04 anos — uma precisão impressionante para conta de cabeça!).',
          },
          {
            id: 'q1-compostos-3',
            question:
              'Por que resgatar e trocar de CDB a cada poucos meses prejudica o efeito dos juros compostos?',
            options: [
              'Porque o banco proíbe juros compostos depois do primeiro resgate.',
              'Porque cada resgate realiza o Imposto de Renda sobre o lucro, reduzindo o capital que continuaria rendendo juros sobre juros.',
              'Porque os juros compostos só começam depois de 5 anos.',
              'Não prejudica, desde que o novo CDB tenha a mesma taxa.',
            ],
            correctIndex: 1,
            explanation:
              'Além de pagar alíquotas mais altas na tabela regressiva de IR (22,5% até 180 dias), o imposto descontado antecipadamente sai do seu patrimônio e deixa de render novos juros ao longo do tempo.',
          },
        ],
        keyTakeaways: [
          'Nos juros compostos, o tempo é o expoente — pequenas diferenças de prazo geram diferenças enormes em reais.',
          'Evite grandes tombos: pela Assimetria das Perdas, cair 50% exige subir 100% (e pode custar mais de uma década de atraso).',
          'Aportes mensais consistentes ({{custo-medio}}) e reinvestimento dos rendimentos alimentam a bola de neve sem depender de sorte.',
          'A Regra dos 72 (72 ÷ taxa anual) permite estimar rapidamente o tempo de duplicação do capital.',
        ],
      },
    },
    {
      id: 'taxas-equivalentes-real',
      phaseId: 'fase-1',
      order: 4,
      title: 'Taxas equivalentes (mensal ↔ anual) e rentabilidade nominal vs. real',
      shortTitle: 'Taxas Equivalentes e Real',
      subtitle:
        'Pare de dividir taxas anuais por 12 e de subtrair a inflação de cabeça: aprenda as duas conversões matemáticas que evitam comparações ilusórias.',
      readingTimeMinutes: 13,
      iconName: 'Calculator',
      stage: 1,
      branchLabel: 'Matemática',
      keyTerms: ['taxa-equivalente', 'rentabilidade-nominal', 'rentabilidade-real', 'ilusao-monetaria', 'inflacao', 'tabela-regressiva-ir'],
      content: {
        lead: 'No dia a dia financeiro, um anúncio fala em "1% ao mês", outro promete "12% ao ano" e um terceiro anuncia "IPCA + 6%". Se você não souber colocar todas essas taxas na mesma régua — e descontar impostos e inflação do jeito certo — vai escolher investimentos piores achando que fez ótimo negócio.',
        learningGoals: [
          'Converter corretamente taxas mensais em anuais (e vice-versa) no regime de juros compostos.',
          'Entender por que 1% ao mês NÃO é igual a 12% ao ano.',
          'Calcular a rentabilidade real exata usando a Equação de Fisher.',
          'Seguir a sequência correta: Bruto → Líquido de custos/IR → Líquido Real (acima da inflação).',
        ],
        sections: [
          {
            id: 'taxas-equivalentes',
            heading: '1. Taxas equivalentes: por que dividir por 12 está errado',
            paragraphs: [
              'Um dos erros matemáticos mais comuns entre iniciantes é achar que **12% ao ano equivale a 1% ao mês**. Isso só seria verdade em juros simples. Como os investimentos funcionam em {{juros-compostos}}, o juro de janeiro rende em fevereiro, que rende em março e assim por diante.',
              'Quando você aplica **1% ao mês** por 12 meses, o fator acumulado é `(1,01)¹² = 1,126825` — ou seja, **12,68% ao ano**! Para que um investimento termine o ano exatamente com 12,00%, a {{taxa-equivalente}} mensal correta é de **0,9489% ao mês**.',
            ],
            callout: {
              variant: 'formula',
              title: 'Fórmulas de Taxas Equivalentes (Anual ↔ Mensal)',
              content: [
                'Use sempre as taxas em formato decimal (ex: 12% = 0,12; 1% = 0,01) e depois multiplique o resultado por 100 para voltar à porcentagem:',
              ],
              formula:
                'Anual → Mensal:  i_mensal = (1 + i_anual)^(1/12) − 1\nMensal → Anual:  i_anual  = (1 + i_mensal)^12 − 1',
            },
            table: {
              headers: ['Taxa Anual', 'Erro comum (÷ 12)', 'Taxa Mensal Equivalente Real', 'Se fosse o "erro" composto por 12 meses'],
              rows: [
                ['6,00% a.a.', '0,50% a.m.', '0,4868% a.m.', '6,17% a.a.'],
                ['10,00% a.a.', '0,83% a.m.', '0,7974% a.m.', '10,47% a.a.'],
                ['12,00% a.a.', '1,00% a.m.', '0,9489% a.m.', '12,68% a.a.'],
                ['15,00% a.a.', '1,25% a.m.', '1,1715% a.m.', '16,08% a.a.'],
                ['24,00% a.a.', '2,00% a.m.', '1,8088% a.m.', '26,82% a.a.'],
              ],
              caption: 'Quanto maior a taxa, maior a distorção de dividir ou multiplicar por 12.',
            },
          },
          {
            id: 'nominal-vs-real',
            heading: '2. Rentabilidade Nominal vs. Real (Equação de Fisher)',
            paragraphs: [
              'A **{{rentabilidade-nominal}}** é o percentual impresso no contrato ou exibido na tela da corretora — por exemplo, "12% ao ano". Ela não desconta a inflação e, muitas vezes, sequer desconta o Imposto de Renda.',
              'Já a **{{rentabilidade-real}}** revela o único número que realmente aumenta seu padrão de vida: quanto o seu **poder de compra** cresceu depois de vencer a alta dos preços. E atenção: assim como nas taxas equivalentes, subtrair diretamente (`12% − 5% = 7%`) é apenas uma aproximação grosseira que sempre **superestima** seu ganho real.',
              'É exatamente aqui que a **{{ilusao-monetaria}}** (descrita por Jason Zweig no Cap. 2 de *O Investidor Inteligente*) pega a maioria das pessoas: um investimento que rende **+11% líquidos** num ano de **12% de inflação** gera perda real de **−0,89%** (cada R$ 10.000 perde R$ 89,29 de poder de compra), enquanto uma aplicação "modesta" de **+6% líquidos** com **4% de inflação** entrega **+1,92% de ganho real** (+R$ 192,31 reais no bolso)!',
              'O cálculo tecnicamente rigoroso usa a **Equação de Fisher**, dividindo o fator de ganho pelo fator da inflação:',
            ],
            callout: {
              variant: 'formula',
              title: 'Equação de Fisher (Ganho Real Exato)',
              content: [
                'Para saber seu ganho real verdadeiro no bolso, aplique a fórmula sobre a rentabilidade **líquida** (já descontando IR e taxas):',
              ],
              formula: 'r_real = [ (1 + r_nominal) ÷ (1 + inflação) ] − 1',
            },
            toggle: {
              title: 'Por que a subtração simples falha tanto quando a inflação sobe?',
              content: [
                'Imagine um país com inflação de 50% no ano e um investimento que rendeu 50% nominais. Pela subtração, 50% − 50% = 0% (aqui dá certo porque empatou). Agora imagine rendimento nominal de 80% com inflação de 50%:',
                'A subtração diz 80% − 50% = **30%**. Mas faça a conta em reais: você tinha R$ 100, virou R$ 180; o produto de R$ 100 passou a custar R$ 150. Com R$ 180 você compra R$ 180 ÷ R$ 150 = **1,20 produto** — ou seja, seu ganho real exato foi de **20%**, e não 30%! Pela Equação de Fisher: `(1,80 ÷ 1,50) − 1 = 0,20 = 20%`.',
              ],
            },
          },
          {
            id: 'funil-comparacao',
            heading: '3. O funil de 4 etapas para avaliar qualquer investimento',
            paragraphs: [
              'Sempre que você olhar uma taxa na corretora, passe mentalmente por este funil antes de se animar com o número anunciado:',
            ],
            bullets: [
              {
                title: '1. Padronize o prazo',
                text: 'Coloque todas as opções na mesma base (geralmente taxa anual equivalente).',
              },
              {
                title: '2. Desconte custos e taxas',
                text: 'Taxa de administração (fundos), taxa de custódia da B3 (Tesouro Direto acima de R$ 10 mil no Selic ou nos demais títulos).',
              },
              {
                title: '3. Desconte o Imposto de Renda',
                text: 'Aplique a alíquota da {{tabela-regressiva-ir}} conforme o prazo (ou zero, se for ativo isento como LCI/LCA). Agora você tem a **taxa líquida nominal**.',
              },
              {
                title: '4. Desconte a inflação (Fisher)',
                text: 'Divida pelo fator do IPCA do período. Agora você conhece o seu **ganho real líquido**.',
              },
            ],
            callout: {
              variant: 'tip',
              title: 'Aritmética simples vs. fórmulas mirabolantes (Benjamin Graham)',
              content: [
                'No Apêndice 4 de *O Investidor Inteligente*, Benjamin Graham faz um alerta libertador para iniciantes: no mercado financeiro, matemática avançada demais costuma ser usada para dar aparência científica a palpites sobre o futuro.',
                'Você não precisa de cálculos complexos nem planilhas de Wall Street para investir bem. Dominar essas **quatro contas simples e honestas** — taxa equivalente, custos, Imposto de Renda e Equação de Fisher — já coloca você à frente da imensa maioria dos investidores.',
              ],
            },
          },
        ],
        analogy: {
          title: 'O velocímetro do barco contra a correnteza',
          subtitle: 'Número no painel vs. distância realmente percorrida',
          paragraphs: [
            'Imagine navegar rio acima num barco cujo painel marca 12 km/h (sua rentabilidade nominal). Olhar só o painel dá sensação de velocidade — mas se a correnteza do rio empurra 5 km/h na direção contrária (a inflação) e o vento freia mais 2 km/h (impostos e taxas), sua velocidade real em relação à margem é muito menor.',
            'E confundir taxa mensal com taxa anual dividida por 12 é como medir um trecho em milhas e outro em quilômetros e comparar os dois números direto sem converter a unidade.',
          ],
          takeaway:
            'Nunca compare investimentos em unidades de tempo diferentes — e nunca confunda velocidade no painel (nominal) com avanço real na margem.',
        },
        numericalExample: {
          title: 'Comparando taxas e descobrindo o ganho real líquido em R$ 20.000',
          scenario:
            'Parte A: Você precisa escolher entre duas aplicações com risco igual para R$ 20.000 por 2 anos — Oferta A paga 12% ao ano e Oferta B paga 1% ao mês. Parte B: Depois, vamos calcular quanto sobra de ganho real líquido em 1 ano (365 dias) na Oferta A considerando inflação (IPCA) de 4,50% no ano.',
          steps: [
            {
              label: 'Parte A — Oferta A (12% a.a. por 2 anos)',
              calculation: 'R$ 20.000 × (1,12)² = R$ 20.000 × 1,2544 = R$ 25.088,00',
              explanation: 'Rendimento bruto acumulado de R$ 5.088,00 em 24 meses.',
            },
            {
              label: 'Parte A — Oferta B (1% a.m. por 24 meses)',
              calculation: 'Taxa anual equivalente: (1,01)¹² − 1 = 12,6825% a.a.\nMontante: R$ 20.000 × (1,01)²⁴ = R$ 25.394,69',
              explanation:
                'A Oferta B rende R$ 306,69 a mais que a Oferta A! Quem dividiu 12% por 12 achou erroneamente que as duas empatavam.',
            },
            {
              label: 'Parte B — Ganho líquido nominal em 1 ano (365 dias) na Oferta A (12% a.a.)',
              calculation: 'Lucro bruto: R$ 2.400,00 | IR (faixa 361–720 dias = 17,5%): −R$ 420,00\nLucro líquido: R$ 1.980,00 → Saldo: R$ 21.980,00 (+9,90% líquido nominal)',
              explanation:
                'Repare que em 365 dias (1 ano completo), você já caiu para a alíquota de 17,5% da tabela regressiva. Dos 12% brutos, sobraram 9,90% líquidos nominais.',
            },
            {
              label: 'Parte B — Aplicando a Equação de Fisher com IPCA de 4,50%',
              calculation: 'r_real = (1,099 ÷ 1,045) − 1 = 0,05167 → +5,17% reais\nPoder de compra hoje: R$ 21.980,00 ÷ 1,045 = R$ 21.033,49',
              explanation:
                'A subtração simples (9,90% − 4,50%) diria 5,40%, mas o ganho real verdadeiro é 5,17% (+R$ 1.033,49 em poder de compra de hoje). Dos R$ 2.400 brutos anunciados, pouco mais de R$ 1.033 representam aumento real de riqueza!',
            },
          ],
          result:
            '1% a.m. supera 12% a.a. em R$ 306,69 (em 2 anos); e 12% brutos ao ano com IPCA de 4,5% viram 5,17% de ganho real líquido (+R$ 1.033,49 reais).',
          takeaway:
            'Quando você enxerga o ganho real líquido, para de se iludir com taxas nominais chamativas e passa a tomar decisões profissionais.',
        },
        pitfalls: [
          {
            title: 'Subestimar juros de empréstimos anunciados "ao mês"',
            mistake:
              'Ver um empréstimo de "2,5% ao mês" e pensar: "ah, dá 30% ao ano, até que não é tanto".',
            howToAvoid:
              'Converta sempre para anual composto: (1,025)¹² − 1 = 34,49% ao ano! Em taxas maiores (como 8% ao mês), 8 × 12 = 96%, mas a taxa anual real é de assustadores 151,82%!',
          },
          {
            title: 'Achar que "ganhei 12% no ano" significa que ficou 12% mais rico',
            mistake:
              'Esquecer de descontar o IR e o IPCA do período ao avaliar o desempenho da carteira.',
            howToAvoid:
              'Se a inflação foi 9% e o retorno líquido foi 10%, seu ganho real foi de apenas 0,92%. Compare sempre o retorno líquido contra o IPCA.',
          },
          {
            title: 'Comparar investimento isento com tributado pela taxa bruta',
            mistake:
              'Escolher um CDB de 102% do CDI em vez de uma LCI de 90% do CDI sem descontar o Imposto de Renda do CDB.',
            howToAvoid:
              'Sempre traga ambos para a base líquida considerando o prazo exato em que pretende resgatar.',
          },
        ],
        simulatorLinks: [
          {
            tab: 'rates',
            label: 'Abrir Conversor de Taxas Equivalentes & Ganho Real',
            description:
              'Converta qualquer taxa mensal ↔ anual na hora, compare com o erro da divisão por 12 e calcule a Equação de Fisher.',
            preset: {
              nominalRate: 9.9,
              inflationRate: 4.5,
            },
          },
        ],
        quiz: [
          {
            id: 'q1-taxas-1',
            question:
              'Qual taxa rende MAIS ao final de 12 meses sob juros compostos?',
            options: [
              '12,00% ao ano.',
              '1,00% ao mês.',
              'Ambas entregam exatamente o mesmo centavo.',
              'Depende do valor investido.',
            ],
            correctIndex: 1,
            explanation:
              '1,00% ao mês em juros compostos equivale a (1,01)¹² − 1 = 12,68% ao ano — portanto rende mais do que 12,00% ao ano. O resultado percentual independe do valor aplicado.',
          },
          {
            id: 'q1-taxas-2',
            question:
              'Um investimento entregou 15% de rentabilidade líquida nominal em um ano em que a inflação (IPCA) foi de 5%. Qual foi a rentabilidade real exata pela Equação de Fisher?',
            options: [
              'Exatamente 10,00%.',
              'Cerca de 9,52% — calculado por (1,15 ÷ 1,05) − 1.',
              'Cerca de 10,50%.',
              '20,00%, pois soma os dois índices.',
            ],
            correctIndex: 1,
            explanation:
              'Pela Equação de Fisher: (1 + 0,15) ÷ (1 + 0,05) − 1 = 1,15 ÷ 1,05 − 1 = 0,095238 = 9,52%. A subtração simples (10%) superestima o ganho real em quase meio ponto percentual.',
          },
          {
            id: 'q1-taxas-3',
            question:
              'Uma financeira oferece crédito pessoal a 5% ao mês. Qual é a taxa anual equivalente aproximada dessa dívida?',
            options: [
              '60,0% ao ano (5% × 12).',
              '55,0% ao ano.',
              '79,6% ao ano, calculado por (1,05)¹² − 1.',
              '65,0% ao ano.',
            ],
            correctIndex: 2,
            explanation:
              'Nos juros compostos, (1,05)¹² − 1 = 0,795856 = 79,59% ao ano! Quase 20 pontos percentuais acima da conta ingênua de multiplicar por 12.',
          },
        ],
        keyTakeaways: [
          'Nunca divida ou multiplique taxas por 12: use (1 + i_a)^(1/12) − 1 e (1 + i_m)^12 − 1.',
          '1% ao mês equivale a 12,68% ao ano; 12% ao ano equivale a 0,9489% ao mês.',
          'Rentabilidade nominal é vitrine; rentabilidade real líquida é o que aumenta seu patrimônio de verdade.',
          'Use sempre a Equação de Fisher: ((1 + nominal) ÷ (1 + inflação)) − 1.',
        ],
      },
    },
    {
      id: 'tripe-investimentos',
      phaseId: 'fase-1',
      order: 5,
      title: 'O tripé dos investimentos: Liquidez, Segurança e Rentabilidade',
      shortTitle: 'O Tripé dos Investimentos',
      subtitle:
        'A regra de ouro que explica todo ativo financeiro no mundo — e funciona como o melhor detector de golpes e escolhas incompatíveis com seus objetivos.',
      readingTimeMinutes: 14,
      iconName: 'Triangle',
      stage: 1,
      branchLabel: 'Decisão',
      keyTerms: ['liquidez-diaria', 'risco-credito', 'margem-seguranca', 'especulacao', 'fgc', 'tesouro-direto', 'lci-lca', 'cdb'],
      content: {
        lead: 'Existe uma lei física não escrita no mercado financeiro que vale tanto para quem investe R$ 100 quanto para fundos bilionários: nenhum investimento legítimo entrega máxima liquidez, máxima segurança e máxima rentabilidade ao mesmo tempo. Entender esse equilíbrio evita 90% das frustrações de iniciantes.',
        learningGoals: [
          'Definir com clareza os três vértices: Liquidez, Segurança e Rentabilidade.',
          'Reconhecer qual vértice cada investimento brasileiro prioriza e qual ele sacrifica.',
          'Usar o tripé para alinhar cada real investido ao prazo e à função daquele dinheiro.',
          'Identificar promessas financeiras impossíveis e golpes em poucos segundos.',
        ],
        sections: [
          {
            id: 'tres-pilares',
            heading: '1. Os três pilares explicados sem mistério',
            paragraphs: [
              'Sempre que você analisar qualquer produto — do Tesouro Direto a uma ação na bolsa ou um apartamento para alugar — faça três perguntas simples:',
            ],
            bullets: [
              {
                title: 'Segurança (Quanto risco eu corro?)',
                text: 'Envolve dois lados: o {{risco-credito}} (a chance de quem pegou seu dinheiro não pagar de volta) e a volatilidade (quanto o preço oscila no meio do caminho caso você precise vender antes da hora).',
              },
              {
                title: 'Liquidez (Quão rápido vira dinheiro na mão?)',
                text: 'Mede a velocidade e facilidade de transformar o investimento de volta em reais disponíveis sem precisar dar desconto pesado. Vai desde {{liquidez-diaria}} (D+0/D+1) até títulos travados por 3 anos ou imóveis que levam meses para vender.',
              },
              {
                title: 'Rentabilidade (Quanto dinheiro isso gera?)',
                text: 'É o potencial de retorno ao longo do tempo — seja por juros (renda fixa), aluguéis/dividendos ou valorização do ativo (renda variável).',
              },
            ],
          },
          {
            id: 'lei-do-tripe',
            heading: '2. A Lei de Ferro: escolha dois, abra mão de um',
            paragraphs: [
              'Por que é impossível ter os três no máximo? Porque o mercado precifica cada concessão que você aceita fazer. Se um banco pode contar com seu dinheiro preso por 3 anos (você abriu mão da **liquidez**), ele consegue emprestar a prazo mais longo e aceita pagar uma **rentabilidade** maior. Se você compra ações de boas empresas (abre mão da **segurança/estabilidade de curto prazo**), exige em troca um potencial de **rentabilidade** bem maior no longo prazo.',
              'Veja como os principais ativos do mercado brasileiro se posicionam no tripé:',
            ],
            table: {
              headers: ['Investimento', 'Segurança', 'Liquidez', 'Rentabilidade', 'Melhor uso prático'],
              rows: [
                [
                  'Tesouro Selic / CDB 100% CDI (D+0)',
                  'Alta',
                  'Alta (Diária)',
                  'Moderada',
                  'Reserva de emergência e curto prazo',
                ],
                [
                  'LCI/LCA ou CDB travado (2 a 5 anos)',
                  'Alta (com FGC)',
                  'Baixa (travado)',
                  'Moderada a Boa',
                  'Metas com data certa (ex: viagem, imóvel)',
                ],
                [
                  'Ações / ETFs / FIIs na B3',
                  'Baixa no curto prazo (oscila)',
                  'Alta (venda em D+2)',
                  'Alta no longo prazo',
                  'Construção de patrimônio (5 a 20+ anos)',
                ],
                [
                  'Imóvel físico para aluguel',
                  'Média-Alta (ativo real)',
                  'Muito Baixa',
                  'Moderada a Boa',
                  'Diversificação patrimonial de longo prazo',
                ],
                [
                  '"3% a 5% ao mês garantido, sem risco e saque hoje"',
                  'Falsa',
                  'Falsa',
                  'Irreal',
                  'GOLPE / Pirâmide financeira — fuja imediatamente!',
                ],
              ],
              caption: 'Cada objetivo financeiro pede uma combinação diferente do tripé.',
            },
            callout: {
              variant: 'warning',
              title: 'O detector instantâneo de golpes financeiros',
              content: [
                'Se qualquer pessoa, grupo de mensagens, "robô de cripto" ou esquema prometer **retorno muito acima da taxa Selic/CDI + risco zero + saque imediato**, o alerta vermelho deve tocar no mesmo segundo. No mercado regulado, retorno alto exige aceitar menor liquidez, maior prazo ou maior oscilação. Não existe almoço grátis.',
              ],
            },
          },
          {
            id: 'investimento-vs-especulacao',
            heading: '3. Investimento vs. Especulação — e o verdadeiro sentido de Risco (Graham)',
            paragraphs: [
              'Na página de abertura de *O Investidor Inteligente*, Benjamin Graham estabelece a linha divisória mais importante das finanças: **"Uma operação de investimento é aquela que, após análise profunda, promete a segurança do principal e um retorno adequado. Operações que não atendem a esses requisitos são especulativas."**',
              'Isso muda tudo para o iniciante: **{{especulacao}}** não se define por dar prejuízo — muitas apostas dão lucro por pura sorte! Como ilustra Jason Zweig no Capítulo 1, dirigir a **200 km/h numa estrada de 100 km/h** e chegar vivo ao destino não prova que o método "funciona": prova apenas que a sorte ainda não acabou. Se você compra um ativo sem entender de onde vem o retorno, sem proteger o principal e esperando ganhos irreais em semanas, está especulando.',
            ],
            bullets: [
              {
                title: 'Os dois tipos de risco (Graham, Cap. 4)',
                text: 'Não confunda **volatilidade temporária** (o preço de uma boa ação ou título longo oscilar na tela enquanto você não precisa vender) com **risco permanente de perda** (levar calote de um emissor fraco, pagar caro demais por uma bolha ou ser forçado a vender na baixa por falta de liquidez/reserva).',
              },
              {
                title: 'A falácia do "Investimento do Empresário" (Cap. 6)',
                text: 'Graham alerta contra um erro frequentíssimo na renda fixa brasileira: aceitar um risco sério de perder o capital principal apenas para ganhar **+1% ou +2% extras ao ano** (por exemplo, sair de um título seguro para comprar crédito privado frágil sem FGC por poucos pontos extras de taxa). O ganho extra é minúsculo perto do estrago de um calote.',
              },
            ],
            callout: {
              variant: 'info',
              title: 'Margem de Segurança e a Aposta de Pascal (Cap. 20)',
              content: [
                'Em decisões financeiras sob incerteza, o investidor inteligente pensa como na célebre **Aposta de Pascal** citada por Zweig: avalie primeiro as **consequências** de estar errado, e não apenas a chance otimista de acertar.',
                'Se você errar tendo {{margem-seguranca}} (reserva sólida, prazos casados e emissores confiáveis), o erro vira um pequeno arranhão. Se errar sem margem de segurança buscando "o maior retorno possível", o erro pode custar anos de trabalho.',
              ],
            },
          },
          {
            id: 'montando-baldes',
            heading: '4. Como usar o tripé a seu favor: a estratégia dos "baldes"',
            paragraphs: [
              'Você não precisa escolher um único ponto do tripé para todo o seu patrimônio. Investidores experientes dividem o dinheiro em "baldes" conforme o objetivo:',
              'O **balde da tranquilidade** (reserva e curto prazo) prioriza **Segurança + Liquidez**. O **balde das metas datadas** (troca de carro, entrada da casa em 2–4 anos) prioriza **Segurança + Rentabilidade**, aceitando travar a liquidez até a data certa. E o **balde da liberdade financeira** (aposentadoria em 10–30 anos) prioriza **Rentabilidade de longo prazo**, aceitando a oscilação no caminho porque você não vai precisar sacar esse dinheiro amanhã.',
            ],
          },
        ],
        analogy: {
          title: 'Escolher um apartamento para morar',
          subtitle: 'Grande, bem localizado e barato — escolha dois',
          paragraphs: [
            'Quem já procurou apartamento para alugar ou comprar conhece o dilema: se o imóvel é grande e fica no melhor bairro da cidade, ele não é barato. Se é grande e barato, fica longe do centro. Se fica no melhor bairro e é barato, é um estúdio minúsculo.',
            'Com investimentos acontece exatamente a mesma coisa. Não existe um ativo "perfeito" para tudo — existe o ativo certo para a função que aquele dinheiro cumpre na sua vida hoje.',
          ],
          takeaway:
            'Investir bem não é achar o produto perfeito; é aceitar conscientemente a troca (trade-off) que faz sentido para o seu prazo.',
        },
        numericalExample: {
          title: 'O mesmo R$ 30.000 em 3 pontas do tripé por 2 anos',
          scenario:
            'Imagine que você tem R$ 30.000 e analisa três caminhos possíveis durante 2 anos (730 dias), num cenário em que o CDI médio está em 11,0% ao ano. Veja na ponta do lápis o que você ganha e o que cede em cada escolha:',
          steps: [
            {
              label: 'Caminho 1 — Segurança + Liquidez Diária (CDB 100% CDI D+0)',
              calculation: 'Fator bruto 2 anos: (1,11)² = 1,2321 (+23,21% = R$ 6.963,00)\nIR de 15% (>720 dias): −R$ 1.044,45 → Lucro líquido: R$ 5.918,55\nSaldo final líquido: R$ 35.918,55',
              explanation:
                'Você dorme tranquilo e pode resgatar a qualquer momento sem surpresas, mas paga imposto e abre mão de um ganho maior.',
            },
            {
              label: 'Caminho 2 — Segurança + Rentabilidade (LCA 93% CDI travada por 2 anos, isenta de IR)',
              calculation: 'Taxa anual isenta: 0,93 × 11% = 10,23% a.a.\nFator líquido 2 anos: (1,1023)² = 1,215065 (+21,51% líquido)\nLucro líquido: R$ 6.451,96 → Saldo final líquido: R$ 36.451,96',
              explanation:
                'Apenas por abrir mão da liquidez diária (comprometendo-se a esperar 2 anos), você coloca R$ 533,41 líquidos a mais no bolso com o mesmo nível de proteção do FGC.',
            },
            {
              label: 'Caminho 3 — Liquidez + Alta Rentabilidade Potencial (Ações/ETFs na B3)',
              calculation: 'Cenário favorável (+40% em 2 anos): R$ 42.000,00\nCenário de crise (−20% em 2 anos): R$ 24.000,00',
              explanation:
                'Você consegue vender na bolsa e receber em 2 dias úteis (alta liquidez), mas abriu mão da segurança de preço no curto prazo. Se precisar do dinheiro na data exata durante uma queda de mercado, realiza R$ 6.000 de prejuízo!',
            },
          ],
          result:
            'Caminho 1 (R$ 35.918,55) serve para reserva; Caminho 2 (R$ 36.451,96) otimiza metas de 2 anos; Caminho 3 só faz sentido se o horizonte for longo (5+ anos).',
          takeaway:
            'O "melhor investimento" muda completamente dependendo de quando você vai precisar do dinheiro.',
        },
        pitfalls: [
          {
            title: 'Deixar 100% do patrimônio de longo prazo em liquidez diária por medo',
            mistake:
              'Manter dinheiro que só será usado daqui a 15 anos preso em conta remunerada de liquidez diária.',
            howToAvoid:
              'Você está pagando caro por uma liquidez que não vai usar. Depois de completar a reserva, permita-se usar prazos mais longos e diversificação para capturar mais retorno real.',
          },
          {
            title: 'Travar dinheiro de curto prazo por causa de uma taxa "imperdível"',
            mistake:
              'Aplicar o dinheiro do casamento do ano que vem numa LCA travada por 3 anos porque estava pagando bem.',
            howToAvoid:
              'Casamento de prazos é sagrado: o vencimento do título travado nunca pode passar da data em que você precisará do dinheiro.',
          },
          {
            title: 'Acreditar em rentabilidade garantida muito fora da curva',
            mistake:
              'Transferir economias para plataformas não reguladas prometendo 3% a 10% ao mês "sem risco".',
            howToAvoid:
              'Se a taxa Selic está ao redor de ~10%–15% ao ano (~0,8%–1,2% ao mês), qualquer promessa de ganho mensal garantido muito acima disso viola o tripé — é golpe.',
          },
          {
            title: 'Arriscar o capital principal por apenas +1% ou +2% extras ao ano',
            mistake:
              'Emprestar dinheiro para um banco ou empresa financeiramente frágil (muitas vezes sem FGC) só porque a taxa anunciada é ligeiramente superior à de um título seguro.',
            howToAvoid:
              'Siga a regra de Benjamin Graham: jamais aceite risco relevante de perda permanente do principal em troca de um retorno adicional pequeno. Use sempre {{margem-seguranca}}.',
          },
        ],
        simulatorLinks: [
          {
            tab: 'cdb-lci',
            label: 'Comparar CDB 100% CDI vs. LCA 93% CDI no Simulador',
            description:
              'Reproduza o exemplo dos R$ 30.000 em 730 dias e veja o impacto real do IR regressivo na comparação.',
            preset: {
              initialAmount: 30000,
              days: 730,
              cdiRate: 11,
              cdbPctCdi: 100,
              lciPctCdi: 93,
            },
          },
        ],
        quiz: [
          {
            id: 'q1-tripe-1',
            question:
              'Um conhecido oferece um investimento "100% garantido pelo mercado, que paga 4% ao mês fixos e permite sacar tudo via PIX a qualquer momento". À luz do tripé dos investimentos, qual a leitura correta?',
            options: [
              'É uma oportunidade rara de renda fixa privada de alta liquidez.',
              'Viola diretamente o tripé (promete segurança, liquidez e rentabilidade máxima simultaneamente) e tem altíssima probabilidade de ser golpe/pirâmide.',
              'É seguro desde que o valor investido seja menor que R$ 250 mil.',
              'Faz sentido se for para a reserva de emergência.',
            ],
            correctIndex: 1,
            explanation:
              '4% ao mês compostos equivalem a mais de 60% ao ano! Prometer isso com risco zero e liquidez imediata viola a lei básica do tripé financeiro — é o padrão clássico de fraudes.',
          },
          {
            id: 'q1-tripe-2',
            question:
              'Marina já completou sua reserva de emergência e agora está juntando dinheiro especificamente para dar entrada em um apartamento daqui a exatamente 3 anos. Quais dois pilares do tripé ela deve priorizar para esse dinheiro?',
            options: [
              'Liquidez diária e altíssima rentabilidade variável.',
              'Segurança e rentabilidade (aceitando abrir mão da liquidez diária em títulos com vencimento em até 3 anos).',
              'Apenas liquidez, deixando na conta corrente.',
              'Apenas rentabilidade, colocando tudo em ações arriscadas.',
            ],
            correctIndex: 1,
            explanation:
              'Como a data é conhecida (3 anos) e ela já tem reserva de emergência separada, pode abrir mão da liquidez diária para buscar melhor rentabilidade líquida mantendo alta segurança (ex: LCI/LCA, CDB ou Tesouro com vencimento em até 3 anos).',
          },
          {
            id: 'q1-tripe-3',
            question:
              'Qual afirmação descreve corretamente o posicionamento de ações negociadas na B3 dentro do tripé?',
            options: [
              'Têm baixa liquidez, alta segurança e baixa rentabilidade.',
              'Têm liquidez relativamente alta (negociadas diariamente em bolsa) e alto potencial de rentabilidade no longo prazo, mas abrem mão de segurança/estabilidade de preço no curto prazo.',
              'Oferecem garantia do FGC até R$ 250 mil.',
              'Não possuem liquidez antes de completar 5 anos.',
            ],
            correctIndex: 1,
            explanation:
              'Ações líquidas da B3 podem ser vendidas em segundos (liquidação em D+2), mas seu preço oscila diariamente — portanto você abre mão da estabilidade no curto prazo em busca de maior retorno no longo prazo.',
          },
        ],
        keyTakeaways: [
          'Todo investimento equilibrado negocia entre Liquidez, Segurança e Rentabilidade — desconfie de quem promete maximizar os três ao mesmo tempo.',
          'Investimento exige análise, proteção do principal e retorno adequado; fora disso é {{especulacao}} — mesmo que dê sorte uma vez.',
          'Separe volatilidade temporária de perda permanente e jamais arrisque o principal por apenas +1% ou +2% extras ao ano.',
          'Use "baldes" com {{margem-seguranca}}: cada prazo de objetivo pede uma combinação própria do tripé.',
        ],
      },
    },
  ],
};
