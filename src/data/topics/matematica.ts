import type { Topic } from '../../types/curriculum';

export const MATEMATICA_TOPICS: Topic[] = [
  {
    id: 'ef6-mat-fracoes-decimais',
    gradeId: 'ef-6',
    subjectId: 'matematica',
    title: 'Frações, Números Decimais e Geometria Básica',
    bnccCodes: ['EF06MA07', 'EF06MA11', 'EF06MA24'],
    estimatedMinutes: 35,
    summary:
      'Operações com frações, equivalência, conversão entre fração/decimal/porcentagem e cálculo de perímetro e área de polígonos simples.',
    context:
      'Frações e porcentagens são a espinha dorsal da Matemática aplicada: aparecem em receitas, descontos, gráficos e em todo o Ensino Médio.',
    acts: [
      {
        id: 'ef6-mat-1-ato-1',
        label: 'Ato 1',
        title: 'Equivalência e Operações com Frações',
        paragraphs: [
          'Uma fração a/b representa "a" partes de um todo dividido em "b" partes iguais (b ≠ 0). Para somar ou subtrair frações com denominadores diferentes, primeiro igualamos os denominadores usando o MMC.',
          'Para multiplicar frações, multiplicamos numerador por numerador e denominador por denominador. Para dividir, mantemos a primeira e multiplicamos pelo inverso da segunda.',
        ],
        keyPoint:
          'Conversão rápida: 1/2 = 0,5 = 50% · 1/4 = 0,25 = 25% · 3/4 = 0,75 = 75% · 1/5 = 0,2 = 20%.',
        keyFiguresOrConcepts: ['MMC', 'Frações equivalentes', 'Área e perímetro'],
      },
    ],
    glossary: [
      { term: 'Perímetro vs. Área', definition: 'Perímetro é a soma das medidas do contorno (m, cm); Área é a medida da superfície interna (m², cm²).' },
    ],
    consequences: ['Segurança em razão, proporção e matemática financeira básica.'],
    reviewQuestions: [
      {
        question: 'Quanto é 2/3 + 1/6?',
        answer: 'Como o MMC(3,6) = 6, convertemos 2/3 em 4/6. Logo, 4/6 + 1/6 = 5/6.',
      },
    ],
  },
  {
    id: 'ef7-mat-inteiros-proporcao',
    gradeId: 'ef-7',
    subjectId: 'matematica',
    title: 'Números Inteiros, Equação do 1º Grau e Regra de Três',
    bnccCodes: ['EF07MA04', 'EF07MA17', 'EF07MA18'],
    estimatedMinutes: 35,
    summary:
      'Operações com números negativos, linguagem algébrica, resolução de equações do 1º grau e grandezas direta ou inversamente proporcionais.',
    context:
      'Quando uma quantidade desconhecida vira a letra "x", ganhamos uma ferramenta poderosa para modelar problemas financeiros, físicos e geométricos.',
    acts: [
      {
        id: 'ef7-mat-1-ato-1',
        label: 'Ato 1',
        title: 'Regra de Três Direta e Inversa',
        paragraphs: [
          'Duas grandezas são diretamente proporcionais quando aumentam ou diminuem na mesma razão (ex.: litros de combustível e distância percorrida). Resolvemos multiplicando cruzado.',
          'São inversamente proporcionais quando aumentar uma reduz a outra na mesma proporção (ex.: velocidade e tempo de viagem). Nesse caso, multiplicamos em linha reta ou invertemos uma das frações.',
        ],
        keyPoint:
          'Antes de multiplicar cruzado, sempre pergunte: "Se dobrar a grandeza A, a grandeza B dobra ou cai pela metade?"',
        keyFiguresOrConcepts: ['Sinais (+ / −)', 'Equação do 1º grau', 'Proporcionalidade'],
      },
    ],
    glossary: [
      { term: 'Incógnita', definition: 'Valor desconhecido representado por uma letra (x, y, t) em uma equação.' },
    ],
    consequences: ['Aplica-se diretamente a escalas, porcentagem, química e física.'],
    reviewQuestions: [
      {
        question: 'Um carro a 60 km/h faz um percurso em 4 horas. A 80 km/h, quanto tempo levará?',
        answer: 'São inversamente proporcionais: 60 × 4 = 80 × t → t = 240 / 80 = 3 horas.',
      },
    ],
  },
  {
    id: 'ef8-mat-sistemas-potencias',
    gradeId: 'ef-8',
    subjectId: 'matematica',
    title: 'Potenciação, Notação Científica e Sistemas Lineares',
    bnccCodes: ['EF08MA01', 'EF08MA08', 'EF08MA19'],
    estimatedMinutes: 36,
    summary:
      'Propriedades de potências e raízes, notação científica para números gigantes/minúsculos e resolução de sistemas de equações do 1º grau.',
    context:
      'A notação científica permite escrever a distância da Terra ao Sol (1,5 × 10⁸ km) ou o tamanho de um vírus com clareza e sem zeros excessivos.',
    acts: [
      {
        id: 'ef8-mat-1-ato-1',
        label: 'Ato 1',
        title: 'Propriedades de Potência e Notação Científica',
        paragraphs: [
          'Multiplicação de mesma base: conserva-se a base e soma-se os expoentes (a^m · a^n = a^(m+n)). Divisão: subtrai-se os expoentes. Expoente negativo inverte a base: a^(−n) = 1 / a^n.',
          'Em notação científica, todo número é escrito como N × 10^k, com 1 ≤ N < 10 e k inteiro.',
        ],
        keyPoint:
          'Qualquer número diferente de zero elevado a 0 é igual a 1 (ex.: 7⁰ = 1).',
        keyFiguresOrConcepts: ['Potenciação', 'Notação científica', 'Método da substituição e adição'],
      },
    ],
    glossary: [
      { term: 'Sistema Linear', definition: 'Conjunto de duas ou mais equações que devem ser satisfeitas simultaneamente pelos mesmos valores das incógnitas.' },
    ],
    consequences: ['Ferramenta central em Química (mol), Física e Astronomia.'],
    reviewQuestions: [
      {
        question: 'Como escrever 0,00045 em notação científica?',
        answer: '4,5 × 10⁻⁴ (a vírgula desloca 4 casas para a direita).',
      },
    ],
  },
  {
    id: 'ef9-mat-pitagoras-bhaskara',
    gradeId: 'ef-9',
    subjectId: 'matematica',
    title: 'Equação do 2º Grau, Teorema de Pitágoras e Semelhança',
    bnccCodes: ['EF09MA09', 'EF09MA13', 'EF09MA14'],
    estimatedMinutes: 55,
    summary:
      'Fórmula de Bhaskara, análise completa do discriminante delta (Δ), soma e produto das raízes, equações incompletas, Teorema de Pitágoras, relações métricas e Teorema de Tales.',
    context:
      'Equações do 2º grau e relações geométricas de triângulos aparecem em praticamente todas as provas do 9º ano ao ENEM: desde calcular a diagonal de uma tela ou a altura de um prédio pela sombra até determinar o tempo em que um projétil atinge o solo.',
    acts: [
      {
        id: 'ef9-mat-1-ato-1',
        label: 'Ato 1',
        title: 'Equação do 2º Grau: Bhaskara, Delta (Δ) e Equações Incompletas',
        paragraphs: [
          'Uma equação do 2º grau tem a forma geral **ax² + bx + c = 0**, sendo **a ≠ 0** (se a = 0, volta a ser do 1º grau). Antes de aplicar Bhaskara, verifique se ela é **incompleta**: quando falta c (ex.: x² − 5x = 0), coloque x em evidência → x(x − 5) = 0 → raízes x₁ = 0 e x₂ = 5; quando falta b (ex.: x² − 9 = 0), isole x² → x² = 9 → x = ±3.',
          'Para a equação completa, calculamos primeiro o **discriminante Δ = b² − 4ac**. Ele funciona como um detector de raízes reais: **Δ > 0** indica duas raízes reais e distintas; **Δ = 0** indica uma única raiz real (raiz dupla, em que a parábola apenas toca o eixo X); **Δ < 0** indica que **não existem raízes reais** (em números reais).',
          '**Exemplo resolvido:** resolva **x² − 5x + 6 = 0**. Identificamos a = 1, b = −5, c = 6. Calculamos Δ = (−5)² − 4·1·6 = 25 − 24 = **1**. Aplicando **x = (−b ± √Δ) / (2a)**: x = (5 ± 1) / 2 → **x₁ = 3** e **x₂ = 2**. Dica de ouro: atenção redobrada ao sinal negativo de b! Se b = −5, então −b = +5.',
          'Atalho rápido — **Soma e Produto (Relações de Girard)**: sempre que a = 1 (ou dividindo toda a equação por a), **S = x₁ + x₂ = −b/a** e **P = x₁ · x₂ = c/a**. No exemplo x² − 5x + 6 = 0, procuramos dois números cuja soma é **+5** e cujo produto é **+6**: imediatamente encontramos **2 e 3**, sem nem calcular o delta.',
        ],
        keyPoint:
          'Equação incompleta? NÃO perca tempo com Bhaskara! Falta c → evidência; falta b → isola x². Em completa com a = 1, teste primeiro **Soma (−b)** e **Produto (c)**.',
        keyFiguresOrConcepts: ['ax² + bx + c = 0', 'Δ = b² − 4ac', 'Soma (−b/a) e Produto (c/a)', 'Equações incompletas'],
      },
      {
        id: 'ef9-mat-1-ato-2',
        label: 'Ato 2',
        title: 'Teorema de Pitágoras, Ternos Pitagóricos e Teorema de Tales',
        paragraphs: [
          'O **Teorema de Pitágoras** vale **exclusivamente para triângulos retângulos** (aqueles que possuem um ângulo reto de **90°**). O lado oposto ao ângulo de 90° é sempre o maior e se chama **hipotenusa (a)**; os outros dois são os **catetos (b e c)**. A relação é: **a² = b² + c²** ("o quadrado da hipotenusa é igual à soma dos quadrados dos catetos").',
          '**Ternos pitagóricos** economizam minutos preciosos na prova: memorize **(3, 4, 5)** e seus múltiplos **(6, 8, 10)**, **(9, 12, 15)**, **(12, 16, 20)**; além de **(5, 12, 13)** e **(8, 15, 17)**. **Aplicação clássica:** a diagonal de um quadrado de lado L é **d = L√2**, e a altura de um triângulo equilátero de lado L é **h = (L√3)/2** — ambas saem direto de Pitágoras.',
          '**Exemplo resolvido:** uma escada de **13 m** está apoiada em um muro, com a base afastada **5 m** da parede. Qual altura ela atinge? A escada é a hipotenusa (13² = 169) e a distância da base é um cateto (5² = 25). Logo, h² + 25 = 169 → h² = 144 → **h = 12 m** (exatamente o terno 5-12-13!).',
          'Já o **Teorema de Tales** trata de **feixes de retas paralelas cortadas por transversais**: os segmentos determinados em uma transversal são **diretamente proporcionais** aos segmentos correspondentes na outra (**AB/BC = DE/EF**). Esse princípio sustenta a **semelhança de triângulos** — usado em provas para medir a altura de uma árvore ou prédio comparando o comprimento de sua sombra com o de um bastão vertical no mesmo instante.',
        ],
        keyPoint:
          'Duas armadilhas fatais: (1) usar Pitágoras em triângulo que NÃO tem ângulo de 90°; (2) esquecer de tirar a **raiz quadrada** no final do cálculo.',
        keyFiguresOrConcepts: ['a² = b² + c²', 'Terno 3-4-5 e 5-12-13', 'Diagonal = L√2', 'Teorema de Tales'],
      },
    ],
    glossary: [
      { term: 'Hipotenusa', definition: 'Maior lado de um triângulo retângulo, sempre oposto ao ângulo reto de 90°.' },
      { term: 'Discriminante (Delta)', definition: 'Expressão Δ = b² − 4ac que determina a quantidade de raízes reais de uma equação do 2º grau.' },
      { term: 'Raiz ou Zero', definition: 'Valor de x que torna a equação verdadeira (anula a expressão, fazendo y = 0).' },
      { term: 'Semelhança de Triângulos', definition: 'Propriedade de dois triângulos que têm ângulos correspondentes iguais e lados homólogos proporcionais (razão k).' },
    ],
    consequences: [
      'Abertura direta para Função Quadrática, Trigonometria no triângulo retângulo e Geometria Analítica.',
      'Garante agilidade em questões de distâncias, sombras, escadas e dimensões máximas no ENEM.',
    ],
    reviewQuestions: [
      {
        question: 'Um triângulo retângulo tem catetos de 6 cm e 8 cm. Quanto mede a hipotenusa?',
        answer: 'a² = 6² + 8² = 36 + 64 = 100 → a = 10 cm (múltiplo do triângulo pitagórico 3-4-5).',
      },
      {
        question: 'Sem usar Bhaskara, encontre as raízes de x² − 7x + 12 = 0 e classifique o delta.',
        answer: 'Por Soma e Produto: S = 7 e P = 12 → os números são 3 e 4 (raízes x₁ = 3 e x₂ = 4). Como há duas raízes reais distintas, Δ > 0 (de fato, Δ = 49 − 48 = 1).',
      },
      {
        question: 'Um poste projeta sombra de 6 m no mesmo instante em que uma pessoa de 1,80 m projeta sombra de 1,20 m. Qual é a altura do poste?',
        answer: 'Por semelhança de triângulos (Tales): H / 6 = 1,80 / 1,20 → H / 6 = 1,5 → H = 9 metros.',
      },
    ],
  },
  {
    id: 'em1-mat-funcoes',
    gradeId: 'em-1',
    subjectId: 'matematica',
    title: 'Funções Afim, Quadrática, Exponencial e Logarítmica',
    bnccCodes: ['EM13MAT301', 'EM13MAT302', 'EM13MAT305'],
    estimatedMinutes: 60,
    summary:
      'Leitura e construção de gráficos, taxa de variação (coeficiente angular), vértice e problemas de máximo/mínimo da parábola, crescimento exponencial, meia-vida e propriedades dos logaritmos.',
    context:
      'Funções representam o coração algébrico do Ensino Médio e do ENEM: modelam tarifas de táxi e planos de celular, lucro máximo de uma empresa, juros compostos, propagação viral, decaimento radioativo e escala Richter de terremotos.',
    acts: [
      {
        id: 'em1-mat-1-ato-1',
        label: 'Ato 1',
        title: 'Função Afim (1º Grau): Reta, Taxa de Variação e Interpretação Gráfica',
        paragraphs: [
          'A **função afim** tem forma **f(x) = ax + b** (a ≠ 0) e seu gráfico é sempre uma **reta**. O coeficiente **b** (linear) é o **valor inicial** — ponto exato onde a reta corta o eixo Y (x = 0). O coeficiente **a** (angular) é a **taxa de variação constante**: **a = Δy / Δx = (y₂ − y₁) / (x₂ − x₁)**.',
          'Se **a > 0**, a função é **crescente** (reta sobe da esquerda para a direita); se **a < 0**, é **decrescente**. A **raiz da função** é o ponto onde a reta corta o eixo X, obtido fazendo f(x) = 0 → **x = −b/a**.',
          '**Exemplo resolvido (estilo ENEM):** uma corrida de aplicativo cobra **R$ 6,00 de bandeirada** (fixo) mais **R$ 2,50 por km** rodado. A função é **P(x) = 2,5x + 6**. Para saber a distância percorrida com R$ 31,00, fazemos 2,5x + 6 = 31 → 2,5x = 25 → **x = 10 km**. Repare que a variação é sempre constante: cada +1 km soma sempre +R$ 2,50.',
        ],
        keyPoint:
          'Viu "valor fixo + valor por unidade/hora/km"? É **Função Afim (ax + b)**. Se dois planos se igualam em custo, basta fazer **f(x) = g(x)**.',
        keyFiguresOrConcepts: ['f(x) = ax + b', 'Taxa a = Δy/Δx', 'Valor inicial (b)', 'Raiz = −b/a'],
      },
      {
        id: 'em1-mat-1-ato-2',
        label: 'Ato 2',
        title: 'Função Quadrática (2º Grau): Parábola, Vértice e Lucro Máximo',
        paragraphs: [
          'A **função quadrática** tem lei **f(x) = ax² + bx + c** (a ≠ 0) e seu gráfico é uma **parábola**. O sinal de **a** define a concavidade: **a > 0** abre para cima (formato de "U", possui **ponto de mínimo**); **a < 0** abre para baixo (formato de "∩", possui **ponto de máximo**). O termo **c** continua sendo o corte no eixo Y.',
          'As **coordenadas do vértice V(x_v, y_v)** resolvem quase todas as questões de otimização: **x_v = −b / (2a)** (o valor de entrada que gera o extremo, ex.: preço ou tempo) e **y_v = −Δ / (4a)** (o valor máximo ou mínimo propriamente dito, ex.: lucro ou altura máxima). Dica rápida: x_v é exatamente a **média das raízes** → **(x₁ + x₂) / 2**!',
          '**Exemplo resolvido:** uma bola é chutada com altura **h(t) = −t² + 6t** (em metros, t em segundos). Como a = −1 < 0, há altura máxima. Calculamos **t_v = −6 / (2 · −1) = 3 s**. Substituindo na fórmula: **h_max = −(3)² + 6·3 = −9 + 18 = 9 metros**. Substituir t_v na função costuma ser mais rápido e evita errar sinal na fórmula de y_v!',
        ],
        keyPoint:
          'Leia o enunciado com atenção: se pedir "QUAL o preço/tempo para atingir o máximo", quer **x_v**. Se pedir "QUAL é o lucro/área/altura máxima", quer **y_v**.',
        keyFiguresOrConcepts: ['Parábola', 'x_v = −b/(2a)', 'y_v = −Δ/(4a)', 'Máximo vs. Mínimo'],
      },
      {
        id: 'em1-mat-1-ato-3',
        label: 'Ato 3',
        title: 'Função Exponencial e Logaritmos: Escalas Gigantes e Juros',
        paragraphs: [
          'A **função exponencial** tem a variável no **expoente**: **f(x) = C · b^x** (com b > 0 e b ≠ 1). Se **b > 1**, há **crescimento acelerado** (ex.: juros compostos M = C(1+i)^t ou colônia de bactérias que dobra a cada hora). Se **0 < b < 1**, há **decaimento** (ex.: meia-vida radioativa e depreciação de um carro).',
          'O **logaritmo** nasce exatamente como a **operação inversa da potência**: **log_b(a) = x ⇔ b^x = a**, respeitando as condições de existência (**a > 0**, **b > 0** e **b ≠ 1**). Quando a base não aparece escrita, ela é **10** (log decimal). Ele transforma multiplicações gigantes em somas simples — por isso governa o **pH químico**, a **Escala Richter** (cada +1 ponto equivale a 10× mais amplitude!) e os **decibéis sonoros**.',
          '**As 4 propriedades indispensáveis do logaritmo:** (1) **Produto**: log(A · B) = log A + log B; (2) **Quociente**: log(A / B) = log A − log B; (3) **Potência ("regra do tombo")**: log(A^n) = n · log A; (4) **Mudança de base**: log_b(a) = log a / log b.',
          '**Exemplo resolvido:** sabendo que log 2 ≈ 0,30 e log 3 ≈ 0,48, em quanto tempo um capital **dobra** a juros de 10% ao ano? Queremos 2 = (1,1)^t. Ou usando log 12 = log(2² · 3) = 2·log 2 + log 3 = 2(0,30) + 0,48 = **1,08**.',
        ],
        keyPoint:
          'Guarde as 3 regras que mais caem: **soma vira multiplicação**, **subtração vira divisão**, e **expoente cai multiplicando na frente** (regra do tombo).',
        keyFiguresOrConcepts: ['M = C(1+i)^t', 'log_b(a) = x ⇔ b^x = a', 'Regra do tombo', 'Escala Richter e pH'],
      },
    ],
    glossary: [
      { term: 'Domínio e Imagem', definition: 'Domínio são os valores válidos de entrada (x); Imagem é o conjunto de valores efetivamente obtidos na saída (y).' },
      { term: 'Taxa de Variação', definition: 'Medida de quanto y varia para cada unidade de aumento em x; na função afim é constante e igual ao coeficiente a.' },
      { term: 'Meia-Vida', definition: 'Intervalo de tempo necessário para que a quantidade de uma substância radioativa (ou medicamento no sangue) caia exatamente pela metade.' },
      { term: 'Condição de Existência do Log', definition: 'Em log_b(a), o logaritmando a deve ser positivo (a > 0), e a base b deve ser positiva e diferente de 1.' },
    ],
    consequences: [
      'Corresponde a grande parte das questões contextualizadas e de gráficos de Matemática no ENEM.',
      'Integra diretamente Matemática com Física (MRU/MRUV), Química (pH e meia-vida) e Biologia (crescimento populacional).',
    ],
    reviewQuestions: [
      {
        question: 'Quanto vale log₂(32) e qual a forma exponencial equivalente?',
        answer: 'Vale 5, pois a forma exponencial equivalente é 2⁵ = 32.',
      },
      {
        question: 'O lucro diário de uma loja é L(x) = −2x² + 40x − 50. Quantas unidades vendidas maximizam o lucro e qual é esse lucro máximo?',
        answer: 'x_v = −40 / (2 · −2) = 10 unidades. Substituindo na função: L(10) = −2(100) + 40(10) − 50 = −200 + 400 − 50 = R$ 150,00.',
      },
      {
        question: 'Se um terremoto tem magnitude 7 na Escala Richter e outro tem magnitude 5, quantas vezes maior é a amplitude das ondas sísmicas do primeiro?',
        answer: 'Como a escala é logarítmica de base 10, a diferença de 2 graus (7 − 5 = 2) representa 10² = 100 vezes maior amplitude.',
      },
    ],
  },
  {
    id: 'em2-mat-trigonometria-espacial',
    gradeId: 'em-2',
    subjectId: 'matematica',
    title: 'Trigonometria, Geometria Espacial e Matrizes',
    bnccCodes: ['EM13MAT308', 'EM13MAT309'],
    estimatedMinutes: 42,
    summary:
      'Razões trigonométricas (sen, cos, tg), ciclo trigonométrico, cálculo de área e volume de prismas, cilindros, cones e esferas.',
    context:
      'Do volume de uma caixa d’água cilíndrica à inclinação de uma rampa acessível, geometria espacial e trigonometria resolvem problemas físicos reais.',
    acts: [
      {
        id: 'em2-mat-1-ato-1',
        label: 'Ato 1',
        title: 'Volumes Clássicos em Geometria Espacial',
        paragraphs: [
          'Prismas e cilindros têm volume igual à área da base vezes a altura: V = A_b · h.',
          'Pirâmides e cones "que afinam até um vértice" têm um terço do volume do prisma/cilindro correspondente: V = (A_b · h) / 3. Já a esfera tem volume V = (4/3) · π · R³.',
        ],
        keyPoint:
          'Dica visual ENEM: 1 m³ = 1.000 litros e 1 dm³ = 1 litro.',
        keyFiguresOrConcepts: ['SOH-CAH-TOA', 'V = A_b · h', 'Cone = Cilindro / 3', '1 m³ = 1.000 L'],
      },
    ],
    glossary: [
      { term: 'Radiano', definition: 'Unidade angular em que uma volta completa (360°) equivale a 2π radianos.' },
    ],
    consequences: ['Acesso direto a problemas de arquitetura, reservatórios e projeções ortogonais.'],
    reviewQuestions: [
      {
        question: 'Um reservatório em forma de cubo com aresta de 2 m comporta quantos litros?',
        answer: 'Volume = 2³ = 8 m³. Como 1 m³ = 1.000 L, comporta 8.000 litros.',
      },
    ],
  },
  {
    id: 'em3-mat-combinatoria-probabilidade',
    gradeId: 'em-3',
    subjectId: 'matematica',
    title: 'Análise Combinatória, Probabilidade e Estatística',
    bnccCodes: ['EM13MAT310', 'EM13MAT311', 'EM13MAT316'],
    estimatedMinutes: 60,
    summary:
      'Princípio Fundamental da Contagem, permutações (inclusive com repetição), diferença definitiva entre Arranjo e Combinação, probabilidade condicional e estatística descritiva completa (média, mediana, moda, variância e desvio padrão).',
    context:
      'No mundo dos dados, inteligência artificial e pesquisas eleitorais, dominar contagem, probabilidade e dispersão evita interpretações enganosas e garante um dos blocos de maior peso no ENEM e vestibulares.',
    acts: [
      {
        id: 'em3-mat-1-ato-1',
        label: 'Ato 1',
        title: 'Análise Combinatória: PFC, Permutação, Arranjo vs. Combinação',
        paragraphs: [
          'Antes de decorar fórmulas, comece pelo **Princípio Fundamental da Contagem (PFC)**: se uma decisão ocorre em etapas independentes, **multiplique as possibilidades** (regra do "E"). Se forem casos excludentes, **some as possibilidades** (regra do "OU"). Exemplo: 3 camisas **E** 2 calças = 3 × 2 = **6 looks**.',
          'A pergunta decisiva para escolher o método é: **"A ordem dos elementos importa?"**. Para testar, **troque dois elementos escolhidos de lugar** e pergunte se o resultado mudou! Se **SIM**, é **Arranjo** (ex.: pódio 1º/2º/3º, senhas, placas) → **A(n,p) = n! / (n−p)!**. Se **NÃO**, é **Combinação** (ex.: comissão de 3 alunos, salada de frutas, jogos de loteria) → **C(n,p) = n! / [p! · (n−p)!]**.',
          'Na **Permutação simples**, usamos **todos** os n elementos: **P_n = n!** (ex.: anagramas de **SOL** = 3! = 6). Havendo letras repetidas (**Permutação com repetição**), dividimos pelo fatorial de cada repetição: **BANANA** tem 6 letras (3 A’s e 2 N’s) → **6! / (3! · 2!) = 720 / 12 = 60 anagramas**.',
          '**Exemplo comparativo:** de 5 alunos, quantas **chapas (presidente e vice)** existem? Trocar Ana e Bia muda os cargos → **Arranjo**: 5 × 4 = **20**. E quantas **duplas de trabalho**? A dupla {Ana, Bia} é igual a {Bia, Ana} → **Combinação**: (5 × 4) / 2! = **10**.',
        ],
        keyPoint:
          'Teste prático infalível: **inverta a ordem de dois nomes**. Mudou o resultado? **Arranjo** (ou PFC direto). Ficou igual? **Combinação** (divide por p! para eliminar repetições).',
        keyFiguresOrConcepts: ['PFC (E = × / OU = +)', 'Arranjo (ordem importa)', 'Combinação (ordem NÃO importa)', 'Permutação com repetição'],
      },
      {
        id: 'em3-mat-1-ato-2',
        label: 'Ato 2',
        title: 'Probabilidade, Complementar e Probabilidade Condicional',
        paragraphs: [
          'A definição clássica é **P(A) = nº de casos favoráveis / nº de casos possíveis**, resultando sempre em um valor entre **0** (evento impossível) e **1** (evento certo, 100%).',
          'Três regras resolvem 90% das provas: (1) **União ("OU")**: **P(A ∪ B) = P(A) + P(B) − P(A ∩ B)** (nunca esqueça de subtrair a intersecção para não contar duas vezes!); (2) **Independentes ("E")**: **P(A ∩ B) = P(A) · P(B)**; (3) **Complementar ("pelo menos um")**: quase sempre é mais fácil fazer **1 − P(nenhum)**!',
          'Na **Probabilidade Condicional P(A | B)** ("qual a chance de A sabendo que B ocorreu?"), a condição B **reduz o espaço amostral** (o novo denominador passa a ser apenas os casos de B). **Exemplo:** em uma urna com 4 bolas azuis e 6 verdes, retirando duas sem reposição, qual a chance de ambas serem azuis? **(4/10) × (3/9) = 12/90 = 2/15 ≈ 13,3%**.',
        ],
        keyPoint:
          'Leu **"pelo menos um"** em questão de probabilidade? Pense imediatamente em **100% − P(nenhum)** — transforma uma conta enorme em uma multiplicação de uma linha.',
        keyFiguresOrConcepts: ['P = favoráveis / possíveis', 'Pelo menos um = 1 − P(nenhum)', 'Condicional reduz o denominador', 'Sem reposição'],
      },
      {
        id: 'em3-mat-1-ato-3',
        label: 'Ato 3',
        title: 'Estatística: Média, Mediana, Moda, Variância e Desvio Padrão',
        paragraphs: [
          'As **medidas de tendência central** resumem onde os dados se concentram: **Média aritmética** (soma ÷ quantidade; ponderada quando cada nota tem um peso); **Mediana** (termo central do conjunto **obrigatoriamente ordenado** — se a quantidade for par, faz-se a média dos dois centrais); **Moda** (valor mais frequente — pode ser bimodal ou amodal).',
          '**Cuidado com outliers (valores extremos)!** Se 4 salários são R$ 2.000 e 1 salário é R$ 42.000, a **média** sobe para R$ 10.000 (distorcida!), enquanto a **mediana** continua R$ 2.000 — retratando muito melhor a realidade da maioria.',
          'As **medidas de dispersão** avaliam quão espalhados ou regulares são os dados em torno da média. A **Variância (σ²)** é a média dos quadrados das distâncias de cada dado até a média; o **Desvio Padrão (σ)** é a raiz quadrada da variância. **Quanto menor o desvio padrão, mais homogêneo, regular e previsível é o grupo** (por exemplo, um atleta com notas 8, 8, 8 é mais regular que outro com 10, 8, 6, embora ambos tenham média 8).',
        ],
        keyPoint:
          'Regra de ouro em Estatística: **SEMPRE ordene os números** antes de calcular a Mediana! E lembre: **menor desvio padrão = mais regularidade**.',
        keyFiguresOrConcepts: ['Média vs. Ponderada', 'Mediana (ordenar!)', 'Outliers', 'Desvio padrão (regularidade)'],
      },
    ],
    glossary: [
      { term: 'Moda', definition: 'Valor que aparece com maior frequência em um conjunto de dados.' },
      { term: 'Fatorial (n!)', definition: 'Produto de todos os inteiros positivos de 1 até n (ex.: 4! = 4×3×2×1 = 24). Por definição, 0! = 1.' },
      { term: 'Espaço Amostral (Ω)', definition: 'Conjunto de todos os resultados possíveis de um experimento aleatório.' },
      { term: 'Outlier', definition: 'Valor extremo muito acima ou abaixo dos demais, capaz de distorcer a média aritmética sem alterar significativamente a mediana.' },
    ],
    consequences: [
      'Prepara você para o bloco estatístico e combinatório de maior recorrência na prova de Matemática do ENEM.',
      'Desenvolve leitura crítica de pesquisas, gráficos jornalísticos, riscos e indicadores sociais.',
    ],
    reviewQuestions: [
      {
        question: 'Qual é a mediana dos números {12, 2, 9, 4, 20, 7}?',
        answer: 'Primeiro ordenamos: {2, 4, 7, 9, 12, 20}. Como há 6 termos (par), a mediana é a média dos dois centrais: (7 + 9) / 2 = 8.',
      },
      {
        question: 'Uma turma tem 6 pessoas e precisa escolher uma comissão de 2 representantes. Quantas comissões distintas podem ser formadas?',
        answer: 'Como a ordem não importa, usamos Combinação: C(6,2) = (6 × 5) / 2! = 15 comissões.',
      },
      {
        question: 'Ao lançar uma moeda 3 vezes seguidas, qual é a probabilidade de sair PELO MENOS UMA cara?',
        answer: 'Usando o complementar: P(nenhuma cara) = P(3 coroas) = (1/2)³ = 1/8. Logo, P(pelo menos uma cara) = 1 − 1/8 = 7/8 = 87,5%.',
      },
    ],
  },
];
