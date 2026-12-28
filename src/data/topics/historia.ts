import { FRENCH_REVOLUTION_IMAGE } from '../structure';
import type { Topic } from '../../types/curriculum';

export const HISTORIA_TOPICS: Topic[] = [
  // ===================== 6º ANO =====================
  {
    id: 'ef6-hi-pre-historia-antiguidade',
    gradeId: 'ef-6',
    subjectId: 'historia',
    title: 'Pré-História, Sedentarização e Primeiras Civilizações',
    bnccCodes: ['EF06HI01', 'EF06HI03', 'EF06HI05'],
    estimatedMinutes: 35,
    summary:
      'Como o domínio do fogo, a Revolução Neolítica e o aproveitamento dos grandes rios deram origem às primeiras cidades, à escrita e ao Estado organizado no Crescente Fértil.',
    context:
      'Ao compreender o passado humano antes e depois da invenção da escrita, percebemos que o tempo histórico não é apenas uma linha de datas: ele é construído por transformações tecnológicas, climáticas e sociais que permitiram a grupos nômades formar sociedades complexas.',
    acts: [
      {
        id: 'ef6-hi-1-ato-1',
        label: 'Ato 1',
        period: 'c. 2,5 milhões – 10.000 a.C.',
        title: 'Paleolítico: Nomadismo, Pedra Lascada e Domínio do Fogo',
        subtitle: 'A sobrevivência por coleta e caça',
        paragraphs: [
          'Durante a maior parte da existência humana, os grupos viviam de forma nômade, deslocando-se continuamente em busca de alimentos, água e abrigo. Suas ferramentas eram feitas de pedra lascada, ossos e madeira, o que deu nome ao período Paleolítico (Idade da Pedra Lascada).',
          'O domínio do fogo representou uma revolução biológica e social: permitiu cozinhar alimentos (melhorando a absorção de nutrientes), espantar predadores, aquecer o corpo em regiões frias e iluminar cavernas, onde se multiplicaram as pinturas rupestres como registro simbólico, ritual e educativo.',
        ],
        keyPoint:
          'O domínio do fogo e a arte rupestre já demonstram pensamento simbólico, cooperação e transmissão cultural antes da escrita.',
        keyFiguresOrConcepts: ['Nomadismo', 'Caça e coleta', 'Arte rupestre'],
      },
      {
        id: 'ef6-hi-1-ato-2',
        label: 'Ato 2',
        period: 'c. 10.000 – 4.000 a.C.',
        title: 'Revolução Neolítica: Agricultura, Pecuária e Aldeias Fixas',
        subtitle: 'Da economia coletora à economia produtora',
        paragraphs: [
          'Com o fim da última Era do Gelo, climas mais amenos favoreceram o crescimento de cereais silvestres em regiões férteis. Grupos humanos aprenderam a cultivar sementes (trigo, cevada, arroz, milho) e a domesticar animais (cabras, ovelhas, bois), passando a produzir o próprio alimento.',
          'Essa transformação, chamada Revolução Agrícola ou Neolítica, fixou as populações ao solo (sedentarização). A geração de excedentes alimentares permitiu o aumento populacional, a divisão social do trabalho (artesãos, sacerdotes, guerreiros, governantes) e a invenção da cerâmica para estocar grãos.',
        ],
        keyPoint:
          'Excedente agrícola → crescimento demográfico → especialização do trabalho → surgimento do comércio, da propriedade e das primeiras hierarquias sociais.',
        keyFiguresOrConcepts: ['Sedentarização', 'Excedente agrícola', 'Pedra polida'],
      },
      {
        id: 'ef6-hi-1-ato-3',
        label: 'Ato 3',
        period: 'c. 4.000 – 1.200 a.C.',
        title: 'Crescente Fértil: Mesopotâmia e Egito Antigo',
        subtitle: 'Sociedades hidráulicas, escrita e Estado',
        paragraphs: [
          'Na Mesopotâmia (entre os rios Tigre e Eufrates) e no Egito (às margens do rio Nilo), obras coletivas de irrigação e diques exigiam organização centralizada. Daí nasceram os primeiros Estados com reis, burocracia, impostos e códigos de leis escritas, como o Código de Hamurábi (princípio de talião: "olho por olho, dente por dente").',
          'A necessidade de contabilizar impostos, estoques de grãos e contratos levou à criação da escrita cuneiforme pelos sumérios (em placas de argila) e dos hieróglifos pelos egípcios (em papiro e templos). No Egito, o faraó concentrava poder político e religioso (teocracia).',
        ],
        keyPoint:
          'Mesopotâmia (Tigre e Eufrates, escrita cuneiforme, Hamurábi) e Egito (Nilo, hieróglifos, faraó-deus) são exemplos clássicos de civilizações hidráulicas.',
        keyFiguresOrConcepts: ['Código de Hamurábi', 'Escrita cuneiforme', 'Teocracia egípcia'],
      },
    ],
    glossary: [
      { term: 'Crescente Fértil', definition: 'Região em forma de meia-lua no Oriente Médio banhada pelos rios Nilo, Tigre e Eufrates, onde surgiram as primeiras civilizações agrícolas.' },
      { term: 'Teocracia', definition: 'Forma de governo na qual o poder político é exercido em nome de divindades ou por um governante considerado sagrado.' },
      { term: 'Excedente', definition: 'Produção acima do necessário para o consumo imediato, que possibilita trocas, estocagem e sustentação de grupos não produtores.' },
    ],
    consequences: [
      'Formação das primeiras cidades-Estado e impérios centralizados.',
      'Invenção de sistemas de escrita, calendários lunares e solares e matemática aplicada à agricultura e à arquitetura.',
      'Consolidação de leis escritas e hierarquias sociais baseadas na terra e na função religiosa ou militar.',
    ],
    reviewQuestions: [
      {
        question: 'Qual é a principal diferença entre Paleolítico e Neolítico em relação à alimentação?',
        answer: 'No Paleolítico predominava a economia coletora (caça, pesca e coleta com nomadismo). No Neolítico surge a economia produtora (agricultura e pecuária), levando à sedentarização.',
      },
      {
        question: 'Por que a escrita surgiu ligada à administração econômica?',
        answer: 'Porque o crescimento das cidades e da cobrança de impostos exigia registrar quantidades de grãos, rebanhos, terras e contratos comerciais de forma permanente.',
      },
    ],
  },
  {
    id: 'ef6-hi-grecia-roma',
    gradeId: 'ef-6',
    subjectId: 'historia',
    title: 'Grécia Antiga e Roma: Democracia, República e Império',
    bnccCodes: ['EF06HI09', 'EF06HI10', 'EF06HI11'],
    estimatedMinutes: 40,
    summary:
      'As bases da cidadania ocidental: a polis grega (Atenas e Esparta), a expansão helenística, as leis e instituições romanas e a crise do Império Romano do Ocidente.',
    context:
      'O legado greco-romano moldou o vocabulário político do mundo contemporâneo — palavras como democracia, política, república, senado e cidadão nasceram nesse período, ainda que com limites sociais profundos, como a exclusão de mulheres, estrangeiros e pessoas escravizadas.',
    acts: [
      {
        id: 'ef6-hi-2-ato-1',
        label: 'Ato 1',
        period: 'Séc. VIII – V a.C.',
        title: 'A Pólis Grega: Atenas Democrática e Esparta Militarista',
        paragraphs: [
          'A Grécia Antiga não formava um Estado único, mas centenas de cidades-Estado independentes (pólis) unidas pela língua, mitologia e Jogos Olímpicos. Esparta priorizou a formação militar rígida, o governo oligárquico (Gerúsia) e o trabalho dos hilotas.',
          'Atenas desenvolveu a democracia direta na Ágora: os cidadãos debatiam e votavam diretamente as leis na Eclésia. Contudo, a cidadania era restrita a homens livres, maiores de idade e filhos de pais atenienses — excluindo mulheres, metecos (estrangeiros) e escravizados.',
        ],
        keyPoint:
          'A democracia ateniense era DIRETA e EXCLUDENTE; contrasta com a democracia representativa moderna, que prevê sufrágio universal.',
        keyFiguresOrConcepts: ['Pólis', 'Ágora', 'Eclésia', 'Oligarquia espartana'],
      },
      {
        id: 'ef6-hi-2-ato-2',
        label: 'Ato 2',
        period: '509 – 27 a.C.',
        title: 'República Romana: Patrícios, Plebeus e Expansão Mediterrânea',
        paragraphs: [
          'Após derrubar a monarquia etrusca, Roma instaurou a República, liderada pelo Senado (controlado pelos patrícios, grandes proprietários). As lutas dos plebeus conquistaram direitos fundamentais, como os Tribunos da Plebe e a escrita da Lei das Doze Tábuas.',
          'Com as Guerras Púnicas contra Cartago, Roma dominou o Mar Mediterrâneo (Mare Nostrum). A entrada massiva de riquezas e escravizados arruinou pequenos camponeses, desencadeou guerras civis e abriu caminho para ditadores militares como Júlio César.',
        ],
        keyPoint:
          'A expansão republicana gerou crise agrária e fortalecimento dos generais, levando diretamente ao fim da República e ao início do Império.',
        keyFiguresOrConcepts: ['Senado', 'Patrícios e plebeus', 'Lei das Doze Tábuas', 'Júlio César'],
      },
      {
        id: 'ef6-hi-2-ato-3',
        label: 'Ato 3',
        period: '27 a.C. – 476 d.C.',
        title: 'Império Romano, Pax Romana e Crise do Século III–V',
        paragraphs: [
          'Otávio Augusto tornou-se o primeiro imperador, inaugurando a Pax Romana: período de relativa estabilidade, estradas, aquedutos, direito romano e expansão do cristianismo (inicialmente perseguido, depois oficializado por Teodósio no século IV).',
          'A partir do século III, o fim das grandes conquistas reduziu a oferta de escravizados. A crise econômica, o êxodo urbano (surgimento do colonato), disputas sucessórias e migrações de povos germânicos culminaram na queda de Roma Ocidental em 476 d.C.',
        ],
        keyPoint:
          'O colonato romano (camponeses ligados à terra em troca de proteção) foi a semente direta da servidão medieval.',
        keyFiguresOrConcepts: ['Pax Romana', 'Cristianismo', 'Colonato', 'Queda de 476 d.C.'],
      },
    ],
    glossary: [
      { term: 'Democracia Direta', definition: 'Sistema em que os próprios cidadãos votam as leis em assembleia, sem eleger representantes.' },
      { term: 'Pão e Circo', definition: 'Política imperial romana de distribuir alimentos e promover espetáculos no Coliseu para evitar revoltas populares.' },
    ],
    consequences: [
      'Bases do Direito Ocidental, do latim (origem do português) e da engenharia urbana.',
      'Desenvolvimento da filosofia racional (Sócrates, Platão, Aristóteles), do teatro e da historiografia.',
      'Transição estrutural do escravismo romano para a sociedade feudal na Europa Ocidental.',
    ],
    reviewQuestions: [
      {
        question: 'Por que a democracia ateniense não é considerada universal pelos padrões atuais?',
        answer: 'Porque apenas cerca de 10% a 15% da população (homens livres nascidos em Atenas) participavam das decisões políticas, excluindo mulheres, estrangeiros e pessoas escravizadas.',
      },
    ],
  },

  // ===================== 7º ANO =====================
  {
    id: 'ef7-hi-feudalismo-navegacoes',
    gradeId: 'ef-7',
    subjectId: 'historia',
    title: 'Feudalismo, Renascimento e Grandes Navegações',
    bnccCodes: ['EF07HI01', 'EF07HI04', 'EF07HI06'],
    estimatedMinutes: 40,
    summary:
      'Da Europa descentralizada dos feudos à formação dos Estados Nacionais modernos, do humanismo renascentista e da expansão marítima ibérica.',
    context:
      'Entre os séculos V e XVI, a Europa passou de uma economia rural e fragmentada para uma economia mercantil intercontinental que conectou Europa, África, América e Ásia — muitas vezes por meio de colonização, violência e escravidão.',
    acts: [
      {
        id: 'ef7-hi-1-ato-1',
        label: 'Ato 1',
        period: 'Séc. V – XV',
        title: 'Estrutura Feudal: Suserania, Vassalagem e Servidão',
        paragraphs: [
          'A sociedade feudal era estamental (com pouquíssima mobilidade social) e dividida em três ordens: o clero (os que rezam), a nobreza guerreira (os que lutam) e os servos camponeses (os que trabalham). A terra (feudo) era o centro da riqueza e do poder.',
          'Entre nobres vigoravam os laços de suserania e vassalagem (juramento de fidelidade militar em troca de terras). Já os servos pagavam tributos em trabalho e produção ao senhor feudal — corveia, talha e banalidades — em troca de moradia e proteção.',
        ],
        keyPoint:
          'Não confunda vassalo (nobre que recebe terra) com servo (trabalhador preso à terra que paga impostos feudais).',
        keyFiguresOrConcepts: ['Corveia', 'Talha', 'Banalidades', 'Sociedade estamental'],
      },
      {
        id: 'ef7-hi-1-ato-2',
        label: 'Ato 2',
        period: 'Séc. XIV – XVI',
        title: 'Renascimento Cultural, Humanismo e Reformas Religiosas',
        paragraphs: [
          'O renascimento comercial e urbano fortaleceu a burguesia, especialmente nas cidades italianas (Florença, Veneza). O Renascimento valorizou a razão, a observação científica, o antropocentrismo (ser humano no centro da reflexão) e a herança clássica greco-romana.',
          'Em paralelo, a venda de indulgências e a corrupção clerical levaram Martinho Lutero a afixar as 95 Teses (1517), iniciando a Reforma Protestante. A Igreja Católica reagiu com a Contrarreforma (Concílio de Trento e criação da Companhia de Jesus).',
        ],
        keyPoint:
          'A prensa de Gutenberg acelerou radicalmente tanto a difusão do Renascimento quanto a circulação da Bíblia e dos textos protestantes.',
        keyFiguresOrConcepts: ['Antropocentrismo', 'Mecenato', '95 Teses de Lutero', 'Contrarreforma'],
      },
      {
        id: 'ef7-hi-1-ato-3',
        label: 'Ato 3',
        period: 'Séc. XV – XVI',
        title: 'Expansão Marítima Ibérica e Pacto Colonial',
        paragraphs: [
          'Portugal e Espanha lideraram as Grandes Navegações graças à centralização monárquica precoce, posição geográfica estratégica, apoio burguês e avanços náuticos (bússola, astrolábio, caravelas). O objetivo era contornar o monopólio italiano e otomano nas especiarias orientais.',
          'Em 1492, Cristóvão Colombo chegou à América; em 1498, Vasco da Gama alcançou a Índia; e em 1500, a frota de Pedro Álvares Cabral aportou no atual território brasileiro. O Tratado de Tordesilhas (1494) dividiu as terras descobertas entre Portugal e Espanha.',
        ],
        keyPoint:
          'As Grandes Navegações integraram o planeta sob a lógica do mercantilismo (metalismo, balança comercial favorável e monopólio colonial).',
        keyFiguresOrConcepts: ['Mercantilismo', 'Caravela', 'Tratado de Tordesilhas', 'Especiarias'],
      },
    ],
    glossary: [
      { term: 'Mecenato', definition: 'Financiamento de artistas, cientistas e escritores por burgueses ricos, príncipes ou pela Igreja durante o Renascimento.' },
      { term: 'Corveia', definition: 'Obrigação do servo de trabalhar gratuitamente nas terras exclusivas do senhor feudal durante alguns dias da semana.' },
    ],
    consequences: [
      'Formação do sistema colonial atlântico e início do tráfico transatlântico de africanos escravizados.',
      'Revolução científica inicial e fim do monopólio religioso católico na Europa Ocidental.',
    ],
    reviewQuestions: [
      {
        question: 'Quais fatores explicam o pioneirismo de Portugal nas Grandes Navegações?',
        answer: 'Centralização política precoce (Revolução de Avis), paz interna, posição geográfica voltada para o Atlântico, aliança entre rei e burguesia mercantil e desenvolvimento da Escola Náutica de Sagres.',
      },
    ],
  },
  {
    id: 'ef7-hi-brasil-colonia',
    gradeId: 'ef-7',
    subjectId: 'historia',
    title: 'Brasil Colônia: Açúcar, Escravidão e Mineração',
    bnccCodes: ['EF07HI10', 'EF07HI13', 'EF07HI15'],
    estimatedMinutes: 38,
    summary:
      'Dos povos originários e do pau-brasil ao engenho açucareiro, à resistência quilombola, às entradas e bandeiras e ao ciclo do ouro no século XVIII.',
    context:
      'A colonização portuguesa no Brasil estruturou uma economia voltada para a exportação (plantation), apoiada em latifúndios, monocultura e trabalho escravizado indígena e africano, deixando marcas econômicas e sociais profundas até os dias atuais.',
    acts: [
      {
        id: 'ef7-hi-2-ato-1',
        label: 'Ato 1',
        period: '1500 – 1549',
        title: 'Povos Originários, Escambo e Capitanias Hereditárias',
        paragraphs: [
          'Antes de 1500, milhões de indígenas de diversas etnias (Tupi-Guarani, Macro-Jê, Arawak, Karib) habitavam o território com sistemas próprios de organização social, agricultura de coivara e trocas culturais.',
          'Inicialmente os portugueses exploraram o pau-brasil via escambo. Diante das ameaças de corsários franceses e holandeses, D. João III criou as Capitanias Hereditárias (1534) e, diante do fracasso da maioria delas, instituiu o Governo-Geral (1549) com sede em Salvador.',
        ],
        keyPoint:
          'Apenas as capitanias de São Vicente e Pernambuco prosperaram inicialmente, justamente pelo sucesso da cana-de-açúcar e bom relacionamento inicial com elites locais.',
        keyFiguresOrConcepts: ['Escambo', 'Capitanias Hereditárias', 'Governo-Geral'],
      },
      {
        id: 'ef7-hi-2-ato-2',
        label: 'Ato 2',
        period: 'Séc. XVI – XVII',
        title: 'Economia Açucareira, Engenhos e Resistência Negra',
        paragraphs: [
          'O açúcar tornou-se o principal produto da colônia no modelo plantation: grande propriedade (latifúndio), monocultura, trabalho escravizado e produção voltada ao mercado externo europeu.',
          'Os africanos escravizados resistiram de múltiplas formas: sabotagens, preservação cultural e religiosa, revoltas e fugas que originaram os quilombos. O maior foi o Quilombo dos Palmares, na Serra da Barriga (Alagoas), liderado por Ganga Zumba e Zumbi.',
        ],
        keyPoint:
          'O tráfico atlântico de pessoas escravizadas foi um dos maiores e mais lucrativos negócios do mercantilismo europeu e sustentou o engenho e a mineração.',
        keyFiguresOrConcepts: ['Plantation', 'Casa-grande e senzala', 'Quilombo dos Palmares', 'Zumbi'],
      },
      {
        id: 'ef7-hi-2-ato-3',
        label: 'Ato 3',
        period: 'Séc. XVIII',
        title: 'Ciclo do Ouro, Urbanização e Transferência da Capital',
        paragraphs: [
          'Descobertas de ouro e diamantes em Minas Gerais, Goiás e Mato Grosso deslocaram o eixo econômico do Nordeste para o Sudeste. A capital foi transferida de Salvador para o Rio de Janeiro em 1763 para facilitar o controle da saída do metal.',
          'Diferentemente do mundo rural dos engenhos, a mineração estimulou a urbanização, o mercado interno (tropeiros, pecuária sulista), uma camada média urbana e o Barroco Mineiro (Aleijadinho e Mestre Ataíde).',
        ],
        keyPoint:
          'A pesada tributação portuguesa (Quinto, Derrama) sobre as minas alimentou revoltas como a Guerra dos Emboabas, a Revolta de Vila Rica e a Inconfidência Mineira.',
        keyFiguresOrConcepts: ['Quinto e Derrama', 'Tropeiros', 'Barroco Mineiro', 'Rio de Janeiro (1763)'],
      },
    ],
    glossary: [
      { term: 'Plantation', definition: 'Sistema agrícola colonial baseado em latifúndio, monocultura, trabalho escravizado e exportação para a metrópole.' },
      { term: 'Derrama', definition: 'Cobrança forçada dos impostos atrasados (Quinto do ouro) sobre a população das regiões mineradoras.' },
    ],
    consequences: [
      'Concentração fundiária e herança estrutural do racismo e da desigualdade social no Brasil.',
      'Expansão territorial para além da linha de Tordesilhas e interiorização do povoamento brasileiro.',
    ],
    reviewQuestions: [
      {
        question: 'Qual mudança social diferenciou a sociedade mineradora da sociedade açucareira?',
        answer: 'A sociedade mineradora era mais urbana, possuía maior mobilidade social relativa (pequenos mineradores, comerciantes, artistas) e incentivou a integração de um mercado interno.',
      },
    ],
  },

  // ===================== 8º ANO =====================
  {
    id: 'ef8-hi-iluminismo-industrial',
    gradeId: 'ef-8',
    subjectId: 'historia',
    title: 'Iluminismo, Revolução Industrial e Independências',
    bnccCodes: ['EF08HI01', 'EF08HI03', 'EF08HI04', 'EF08HI08'],
    estimatedMinutes: 42,
    summary:
      'A razão iluminista contra o Absolutismo, o nascimento da fábrica a vapor na Inglaterra e as independências dos EUA, Haiti e América Espanhola.',
    context:
      'No século XVIII, ideias de liberdade individual, divisão dos poderes e soberania popular desafiaram reis absolutistas e sistemas coloniais inteiros. Ao mesmo tempo, máquinas a vapor redefiniram o trabalho e a paisagem urbana.',
    acts: [
      {
        id: 'ef8-hi-1-ato-1',
        label: 'Ato 1',
        period: 'Séc. XVIII',
        title: 'O Iluminismo e a Crítica ao Antigo Regime',
        paragraphs: [
          'Filósofos iluministas defenderam o uso da razão científica para combater o fanatismo, os privilégios de nascimento e o poder absoluto dos reis. John Locke formulou os direitos naturais (vida, liberdade e propriedade) e o direito de resistência à tirania.',
          'Montesquieu propôs a separação dos três poderes (Executivo, Legislativo e Judiciário); Voltaire defendeu a liberdade de expressão e a tolerância religiosa; Rousseau teorizou a soberania popular; e Adam Smith formulou o liberalismo econômico.',
        ],
        keyPoint:
          'Guarde a tríade: Locke (direitos naturais), Montesquieu (três poderes) e Rousseau (soberania popular / contrato social).',
        keyFiguresOrConcepts: ['Montesquieu', 'Voltaire', 'Rousseau', 'Adam Smith'],
      },
      {
        id: 'ef8-hi-1-ato-2',
        label: 'Ato 2',
        period: '1760 – 1840',
        title: 'Primeira Revolução Industrial na Inglaterra',
        paragraphs: [
          'A Inglaterra reuniu condições únicas: acumulação de capital comercial, cercamentos de terras (enclosures) que criaram mão de obra livre e barata nas cidades, grandes reservas de carvão mineral e ferro, além de estabilidade política após a Revolução Gloriosa.',
          'O tear mecânico e a máquina a vapor de James Watt substituíram a manufatura doméstica pela fábrica. Surgiram a burguesia industrial e o proletariado urbano, marcado por jornadas de até 16 horas, trabalho infantil e péssimas condições sanitárias.',
        ],
        keyPoint:
          'Os cercamentos expulsaram camponeses para as cidades, gerando o exército de trabalhadores necessário às fábricas inglesas.',
        keyFiguresOrConcepts: ['Máquina a vapor', 'Cercamentos', 'Proletariado', 'Ludismo e cartismo'],
      },
      {
        id: 'ef8-hi-1-ato-3',
        label: 'Ato 3',
        period: '1776 – 1822',
        title: 'Independências: EUA, Haiti e Brasil',
        paragraphs: [
          'Em 1776, as Treze Colônias proclamaram a independência dos EUA inspiradas no Iluminismo. No Haiti (1791–1804), uma revolta liderada por ex-escravizados (Toussaint Louverture) fundou a primeira república negra livre das Américas — causando pânico nas elites escravistas vizinhas.',
          'No Brasil, a vinda da Corte Portuguesa (1808) abriu os portos às nações amigas e elevou o Brasil a Reino Unido. Após a Revolução Liberal do Porto (1820), que tentava recolonizar o país, D. Pedro proclamou a Independência em 7 de setembro de 1822, mantendo a monarquia e a escravidão.',
        ],
        keyPoint:
          'A Independência do Haiti foi radical (abolição imediata e república negra), enquanto a do Brasil foi conservadora (manteve unidade territorial, monarquia e escravidão).',
        keyFiguresOrConcepts: ['Revolução do Haiti', 'Abertura dos Portos (1808)', 'Independência de 1822'],
      },
    ],
    glossary: [
      { term: 'Antigo Regime', definition: 'Estrutura política e social europeia marcada pelo absolutismo monárquico, privilégios da nobreza e do clero e economia mercantilista.' },
      { term: 'Cercamentos (Enclosures)', definition: 'Privatização de terras comunais inglesas para criação de ovelhas (lã), empurrando camponeses para as cidades.' },
    ],
    consequences: [
      'Aceleração da urbanização, do capitalismo industrial e dos movimentos trabalhistas.',
      'Difusão do constitucionalismo e da divisão de poderes nas repúblicas e monarquias constitucionais.',
    ],
    reviewQuestions: [
      {
        question: 'Qual a relação entre a Revolução Industrial e o surgimento das primeiras leis trabalhistas?',
        answer: 'As condições extremas de exploração nas fábricas (longas jornadas, salários baixos e trabalho infantil) provocaram greves e movimentos como ludismo, cartismo e sindicatos, pressionando o Estado a regulamentar o trabalho.',
      },
    ],
  },

  // ===================== 9º ANO — DESTAQUE: REVOLUÇÃO FRANCESA =====================
  {
    id: 'ef9-hi-revolucao-francesa',
    gradeId: 'ef-9',
    subjectId: 'historia',
    title: 'Revolução Francesa',
    bnccCodes: ['EF08HI04', 'EF09HI01', 'EF09HI02'],
    estimatedMinutes: 55,
    featured: true,
    bannerImage: FRENCH_REVOLUTION_IMAGE,
    bannerCaption:
      'Gravura histórica: a fortaleza-prisão da Bastilha em Paris, símbolo do absolutismo monárquico derrubado em 14 de julho de 1789.',
    summary:
      'O processo revolucionário de dez anos (1789–1799) que derrubou o absolutismo e os privilégios feudais na França, proclamou os Direitos do Homem e do Cidadão e redefiniu a política mundial contemporânea — detalhado ato por ato, da Queda da Bastilha ao Golpe de 18 de Brumário.',
    context:
      'Embora a BNCC posicione as bases da Revolução Francesa na transição do 8º para o 9º ano, ela é o marco inaugural da Idade Contemporânea: seus princípios de liberdade, igualdade e fraternidade, assim como o embate entre girondinos, jacobinos e o povo urbano (sans-culottes), explicam até hoje as categorias políticas de "esquerda" e "direita" e a formação das repúblicas democráticas.',
    acts: [
      {
        id: 'rev-fr-prologo',
        label: 'Prólogo',
        period: '1788 – Maio/Junho de 1789',
        title: 'A Crise do Antigo Regime e os Três Estados',
        subtitle: 'Por que a França entrou em colapso econômico e político',
        paragraphs: [
          'A sociedade francesa pré-revolucionária era rigidamente estamental e dividida em três Estados: o Primeiro Estado (clero, cerca de 1% da população), o Segundo Estado (nobreza, cerca de 2%) e o Terceiro Estado (97% da população — burguesia rica, trabalhadores urbanos chamados sans-culottes e camponeses). Apenas o Terceiro Estado pagava impostos diretos, enquanto clero e nobreza detinham terras e privilégios legais.',
          'Em 1788, o país mergulhou em falência fiscal por três motivos somados: os gastos luxuosos da corte de Versalhes (Luís XVI e Maria Antonieta), os custos astronômicos do apoio militar francês à Independência dos EUA e secas severas que destruíram as colheitas, fazendo o preço do pão disparar.',
          'Pressionado, Luís XVI convocou a Assembleia dos Estados Gerais em maio de 1789. O impasse surgiu imediatamente no sistema de votação: nobreza e clero exigiam voto por Estado (vencendo sempre por 2 a 1), enquanto o Terceiro Estado exigia voto por cabeça (onde sua bancada numérica faria diferença). Diante da recusa real, o Terceiro Estado rompeu com a assembleia, proclamou-se Assembleia Nacional Constituinte e fez o Juramento da Sala do Jogo da Pela.',
        ],
        keyPoint:
          'O estopim político não foi apenas a fome, mas a recusa do rei em aceitar o voto por cabeça nos Estados Gerais — o que expôs a injustiça estrutural dos privilégios.',
        keyFiguresOrConcepts: ['Três Estados', 'Voto por cabeça vs. por Estado', 'Juramento da Sala do Jogo da Pela', 'Luís XVI'],
      },
      {
        id: 'rev-fr-ato-1',
        label: 'Ato 1',
        period: '14 de julho de 1789',
        title: 'A Queda da Bastilha e o Grande Medo',
        subtitle: 'A invasão popular que transformou a crise política em revolução',
        paragraphs: [
          'Em julho de 1789, circulou em Paris o rumor de que Luís XVI reunira tropas estrangeiras ao redor da cidade para fechar a Assembleia Nacional pela força. Demissões de ministros reformistas como Jacques Necker ampliaram o temor de um golpe absolutista imediato.',
          'Na manhã de 14 de julho de 1789, milhares de artesãos, trabalhadores e milícias populares (os futuros sans-culottes) invadiram o Hôtel des Invalides em busca de armas e marcharam até a Bastilha — uma imponente fortaleza medieval usada como prisão real para inimigos políticos e depósito de pólvora. Mesmo contendo apenas sete prisioneiros naquele dia, a Bastilha era o maior símbolo concreto da tirania do rei.',
          'Após horas de combate e cerco, a população tomou a fortaleza, matou o governador Bernard-René de Launay e começou a demolir o prédio pedra por pedra. A revolta espalhou-se rapidamente para o campo no chamado "Grande Medo": camponeses invadiram castelos, queimaram registros de dívidas feudais e obrigaram a nobreza a recuar. O 14 de julho tornou-se a data nacional da França e o marco simbólico da queda do absolutismo.',
        ],
        keyPoint:
          'A Queda da Bastilha não aconteceu para libertar centenas de presos, mas para conseguir pólvora e destruir o símbolo máximo do poder arbitrário do rei absolutista.',
        keyFiguresOrConcepts: ['14 de julho de 1789', 'Sans-culottes', 'O Grande Medo', 'Demolição dos privilégios'],
      },
      {
        id: 'rev-fr-ato-2',
        label: 'Ato 2',
        period: 'Agosto de 1789 – Setembro de 1791',
        title: 'Declaração dos Direitos do Homem e do Cidadão e Monarquia Constitucional',
        subtitle: 'O desmonte jurídico do feudalismo e o nascimento de uma nova ordem',
        paragraphs: [
          'Pressionada pelo levante urbano e camponês, a Assembleia Nacional aboliu formalmente os privilégios feudais na noite de 4 de agosto de 1789 (dízimos, impostos servis e tribunais senhoriais). Dias depois, em 26 de agosto, aprovou a histórica Declaração dos Direitos do Homem e do Cidadão.',
          'Inspirada diretamente no Iluminismo, a Declaração estabeleceu que "os homens nascem e permanecem livres e iguais em direitos", consagrando a liberdade individual, a propriedade privada, a igualdade perante a lei, a presunção de inocência e a soberania nacional. Pouco depois, a ativista Olympe de Gouges denunciou a exclusão feminina ao escrever a Declaração dos Direitos da Mulher e da Cidadã (1791).',
          'Em 1791 foi promulgada a primeira Constituição da França, transformando o país em uma Monarquia Constitucional: o rei perdia o poder absoluto e passava a obedecer às leis votadas pela Assembleia Legislativa. Entretanto, o voto era censitário (exigia renda mínima), favorecendo a alta burguesia e frustrando os sans-culottes. No mesmo ano, Luís XVI tentou fugir disfarçado para a Áustria (Fuga de Varennes), foi reconhecido e perdeu definitivamente a confiança popular.',
        ],
        keyPoint:
          'A primeira fase revolucionária foi burguesa e moderada: derrubou o absolutismo e os direitos feudais, mas criou o voto censitário e manteve o rei sob Constituição.',
        keyFiguresOrConcepts: ['Declaração de 26/08/1789', 'Olympe de Gouges', 'Voto censitário', 'Fuga de Varennes'],
      },
      {
        id: 'rev-fr-ato-3',
        label: 'Ato 3',
        period: '1792 – Janeiro de 1793',
        title: 'Convenção Nacional, Proclamação da República e Execução do Rei',
        subtitle: 'A guerra contra as monarquias europeias e a origem de direita e esquerda',
        paragraphs: [
          'Monarquias absolutistas vizinhas (Áustria e Prússia) temiam que os ideais franceses incendiassem seus próprios povos e passaram a ameaçar militarmente a França. A Assembleia declarou guerra em abril de 1792. Derrotas iniciais e suspeitas de que o rei colaborava secretamente com o inimigo provocaram a insurreição de 10 de agosto de 1792: o Palácio das Tulherias foi invadido e Luís XVI foi preso.',
          'Em setembro de 1792, após a vitória francesa em Valmy, instalou-se a Convenção Nacional (eleita por sufrágio universal masculino), que aboliu a monarquia e proclamou a Primeira República Francesa. Na sala da Convenção consolidaram-se os grupos políticos: à direita sentavam-se os girondinos (alta burguesia, moderados e defensores da propriedade), à esquerda os jacobinos ou montanheses (pequena burguesia radical apoiada pelos sans-culottes) e ao centro a Planície (indecisos).',
          'Julgado por alta traição contra a nação por conspirar com potências estrangeiras, Luís XVI foi condenado à morte por uma pequena margem de votos e guilhotinado em 21 de janeiro de 1793 (Maria Antonieta seria executada em outubro do mesmo ano). A execução chocou a Europa monárquica e motivou a formação da Primeira Coligação contra a França.',
        ],
        keyPoint:
          'Os termos políticos "esquerda" e "direita" nasceram literalmente da posição física ocupada por jacobinos (esquerda) e girondinos (direita) na Convenção Nacional.',
        keyFiguresOrConcepts: ['Girondinos vs. Jacobinos', 'Planície (Pântano)', 'Sufrágio universal masculino', 'Execução de Luís XVI'],
      },
      {
        id: 'rev-fr-ato-4',
        label: 'Ato 4',
        period: 'Junho de 1793 – Julho de 1794',
        title: 'A Fase do Terror e a República Jacobina de Robespierre',
        subtitle: 'Medidas sociais radicais combinadas com vigilância e guilhotina',
        paragraphs: [
          'Cercada por exércitos estrangeiros, revoltas contrarrevolucionárias internas (como a Guerra da Vendeia) e escassez de alimentos, a Revolução radicalizou-se. Com apoio dos sans-culottes, os jacobinos — liderados por Maximilien de Robespierre, Saint-Just e Jean-Paul Marat — assumiram o poder e criaram o Comitê de Salvação Pública e o Tribunal Revolucionário.',
          'O governo jacobino combinou reformas sociais avançadas com repressão extrema. Entre as reformas: abolição definitiva dos restos feudais sem indenização, Lei do Preço Máximo (congelando preços do pão e alimentos essenciais), ensino público gratuito, reforma agrária com terras de nobres emigrados e abolição da escravidão nas colônias francesas (1794).',
          'Por outro lado, a "Lei dos Suspeitos" permitia prender e julgar sumariamente qualquer pessoa acusada de faltar com entusiasmo revolucionário. Cerca de 17 mil pessoas foram oficialmente guilhotinadas (incluindo girondinos, nobres, camponeses, Olympe de Gouges e até revolucionários dissidentes como Danton), além de milhares mortos em prisões e conflitos internos. A perda de apoio popular e o medo dos próprios deputados de se tornarem os próximos alvos isolaram Robespierre.',
        ],
        keyPoint:
          'O Terror não foi apenas violência irracional: foi um estado de emergência que tentou salvar a República da invasão externa e da fome ao mesmo tempo em que perseguiu opositores internos.',
        keyFiguresOrConcepts: ['Robespierre', 'Comitê de Salvação Pública', 'Lei do Preço Máximo', 'Guilhotina e Lei dos Suspeitos'],
      },
      {
        id: 'rev-fr-ato-5',
        label: 'Ato 5',
        period: 'Julho de 1794 – Novembro de 1799',
        title: 'Reação Termidoriana, Diretório e o Golpe de 18 de Brumário',
        subtitle: 'O retorno da alta burguesia e a ascensão de Napoleão Bonaparte',
        paragraphs: [
          'Em 27 de julho de 1794 (9 de Termidor no calendário revolucionário), uma coalizão de deputados moderados e ex-aliados deu um golpe contra Robespierre, que foi preso e guilhotinado no dia seguinte. A chamada Reação Termidoriana encerrou o Terror, extinguiu o congelamento de preços e restabeleceu o predomínio político da alta burguesia.',
          'A Constituição de 1795 criou o Diretório — um poder executivo colegiado formado por cinco diretores — e restaurou o voto censitário. O período do Diretório foi marcado por profunda instabilidade: sofria pressões tanto da esquerda radical (como a Conjuração dos Iguais de Graco Babeuf) quanto dos monarquistas, além de crises econômicas e corrupção.',
          'Para garantir a ordem interna, defender as conquistas burguesas (especialmente o direito de propriedade) e derrotar as potências estrangeiras, a burguesia apoiou a intervenção de um jovem general vitorioso e extremamente popular: Napoleão Bonaparte. Em 9 de novembro de 1799 (18 de Brumário do ano VIII), Napoleão liderou um golpe de Estado, dissolveu o Diretório e instaurou o Consulado — encerrando formalmente a Revolução Francesa e iniciando a Era Napoleônica.',
        ],
        keyPoint:
          'O Golpe de 18 de Brumário consolidou as conquistas burguesas da Revolução (fim dos privilégios feudais e segurança jurídica da propriedade) sob a autoridade militar de Napoleão.',
        keyFiguresOrConcepts: ['9 de Termidor (1794)', 'Diretório', 'Conjuração dos Iguais', '18 de Brumário / Napoleão'],
      },
    ],
    glossary: [
      { term: 'Sans-culottes', definition: 'Trabalhadores urbanos de Paris (artesãos, aprendizes, pequenos lojistas) que usavam calças compridas em vez dos culotes curtos da nobreza; foram a base popular da radicalização revolucionária.' },
      { term: 'Girondinos', definition: 'Facção política da alta burguesia ligada ao comércio e à propriedade, defensora de reformas moderadas e do voto censitário.' },
      { term: 'Jacobinos', definition: 'Facção ligada à pequena burguesia e setores populares, centralizadora e radical, que comandou a República durante a Fase do Terror.' },
      { term: 'Guilhotina', definition: 'Instrumento de execução padronizado adotado pela Revolução sob a justificativa iluminista de tornar a pena capital rápida e igual para todas as classes sociais.' },
      { term: 'Calendário Revolucionário', definition: 'Novo calendário criado em 1793 para romper com a influência cristã e monárquica, renomeando meses segundo as estações da natureza (ex.: Termidor = calor; Brumário = nevoeiro).' },
    ],
    consequences: [
      'Abolição definitiva da servidão feudal e do absolutismo na França, inspirando o fim do Antigo Regime em toda a Europa.',
      'Difusão global da Declaração dos Direitos do Homem e do Cidadão, base dos direitos humanos e das constituições modernas.',
      'Expansão das ideias liberais e nacionalistas através das guerras napoleônicas, influenciando diretamente a vinda da Família Real ao Brasil (1808) e os movimentos de independência na América Latina.',
      'Nascimento das categorias políticas modernas (esquerda, direita, cidadania, laicidade estatal e código civil igualitário).',
    ],
    reviewQuestions: [
      {
        question: 'Por que a Queda da Bastilha em 14 de julho de 1789 é considerada o ato inaugural da Revolução se havia poucos prisioneiros dentro dela?',
        answer: 'Porque a Bastilha era o símbolo concreto do arbítrio absolutista real e armazenava grande quantidade de pólvora. Sua tomada pelo povo armado mostrou que o rei havia perdido o monopólio da força e legitimou a Assembleia Nacional Constituinte.',
      },
      {
        question: 'Qual é a diferença fundamental entre a Fase da Monarquia Constitucional (1791) e a Fase da Convenção Jacobina (1793–1794)?',
        answer: 'A Monarquia Constitucional manteve o rei, estabeleceu voto censitário e priorizou interesses da alta burguesia. A Convenção Jacobina proclamou a República, adotou sufrágio universal masculino, congelou preços (Lei do Máximo) e recorreu ao Terror para conter ameaças internas e externas.',
      },
      {
        question: 'Qual foi o papel do Golpe de 18 de Brumário (1799) no desfecho da Revolução Francesa?',
        answer: 'Liderado por Napoleão Bonaparte com apoio da burguesia, o golpe derrubou o instável Diretório para impedir tanto o retorno do absolutismo feudal quanto uma nova radicalização popular, preservando as conquistas burguesas em um governo centralizado.',
      },
    ],
  },
  {
    id: 'ef9-hi-guerras-guerra-fria',
    gradeId: 'ef-9',
    subjectId: 'historia',
    title: 'Guerras Mundiais, Totalitarismos e Guerra Fria',
    bnccCodes: ['EF09HI10', 'EF09HI13', 'EF09HI15', 'EF09HI28'],
    estimatedMinutes: 65,
    summary:
      'Estudo completo do século XX: Imperialismo e Paz Armada, Primeira Guerra Mundial, Revolução Russa de 1917, Crise de 1929, Nazifascismo, Segunda Guerra Mundial, Holocausto, FEB e toda a ordem bipolar da Guerra Fria até a dissolução da URSS em 1991.',
    context:
      'O século XX concentrou as maiores rupturas tecnológicas, ideológicas e militares da história humana — duas guerras totais, regimes totalitários, armas nucleares — e também a criação das instituições internacionais de direitos humanos (como a ONU e a Declaração Universal de 1948) que ainda tentam evitar novas catástrofes. Esse é um dos eixos mais cobrados em provas escolares e no ENEM.',
    acts: [
      {
        id: 'ef9-hi-2-ato-1',
        label: 'Ato 1',
        period: '1880 – 1919',
        title: 'Imperialismo, Primeira Guerra Mundial e Tratado de Versalhes',
        subtitle: 'Da "Paz Armada" às trincheiras e à punição da Alemanha',
        paragraphs: [
          'Entre o final do século XIX e 1914, a Segunda Revolução Industrial levou potências europeias (Inglaterra, França, Alemanha, Itália) a disputar colônias, mercados consumidores e matérias-primas na África e na Ásia — fase chamada **Imperialismo ou Neocolonialismo** (formalizada na Conferência de Berlim de 1884–1885). A rivalidade gerou uma corrida armamentista conhecida como **"Paz Armada"** e dividiu a Europa em dois blocos militares: a **Tríplice Aliança** (Alemanha, Império Austro-Húngaro e Itália, que depois mudou de lado) e a **Tríplice Entente** (Reino Unido, França e Rússia).',
          'O estopim da guerra ocorreu em **28 de junho de 1914**, em Sarajevo (Bósnia), com o assassinato do arquiduque Francisco Ferdinando (herdeiro do trono austro-húngaro) pelo nacionalista sérvio Gavrilo Princip. O sistema rígido de alianças transformou um conflito regional em guerra global em poucas semanas.',
          'Após uma curta fase de movimentação, o conflito estabilizou-se na brutal **Guerra de Trincheiras** (1915–1917): soldados viviam sob lama, ratos, doenças e bombardeios constantes em valas cavadas por centenas de quilômetros, enfrentando armas inéditas como metralhadoras, gás venenoso, tanques e aviões. Em **1917**, dois fatos mudaram o rumo da guerra: a **saída da Rússia** (devido à Revolução Russa liderada pelos bolcheviques de Lênin, que assinou o Tratado de Brest-Litovsk) e a **entrada dos Estados Unidos** ao lado da Entente, trazendo tropas frescas, armas e crédito financeiro decisivos.',
          'Com o colapso militar e econômico dos Impérios Centrais em novembro de 1918, foi assinado o **Tratado de Versalhes (1919)**. Pressionada pela França, a Alemanha foi declarada única culpada pela guerra, perdendo colônias e territórios estratégicos (como Alsácia-Lorena), tendo seu exército reduzido a 100 mil homens e obrigada a pagar indenizações bilionárias impagáveis. Essa humilhação alimentarou ressentimento, crise econômica e o desejo de revanche que o nazismo exploraria na década seguinte.',
        ],
        keyPoint:
          'Guarde a cadeia causal para provas: Imperialismo + Nacionalismos + Sistema de Alianças → Assassinato de Francisco Ferdinando (1914) → Trincheiras → 1917 (saída da Rússia / entrada dos EUA) → **Tratado de Versalhes (1919)**, cuja punição severa à Alemanha ajudou a preparar o terreno para a Segunda Guerra Mundial.',
        keyFiguresOrConcepts: ['Paz Armada', 'Tríplice Entente vs. Aliança', 'Guerra de Trincheiras', 'Revolução Russa (1917)', 'Tratado de Versalhes (1919)'],
      },
      {
        id: 'ef9-hi-2-ato-2',
        label: 'Ato 2',
        period: '1929 – 1945',
        title: 'Crise de 1929, Nazifascismo, Segunda Guerra e Holocausto',
        subtitle: 'Do colapso liberal à derrota do Eixo e à criação da ONU',
        paragraphs: [
          'Em **24 de outubro de 1929**, a quebra da Bolsa de Nova York desencadeou a **Grande Depressão**. A crise de superprodução industrial e especulação financeira nos EUA espalhou-se pelo mundo capitalista (inclusive derrubando as exportações de café brasileiro), gerando desemprego em massa e desacreditando o liberalismo econômico clássico. Nos EUA, Franklin D. Roosevelt respondeu com o **New Deal** (intervenção estatal e obras públicas, inspirado em Keynes); na Europa em desespero, milhões aderiram a regimes autoritários que prometiam ordem, empregos e grandeza nacional.',
          'O **fascismo** (liderado por Benito Mussolini na Itália a partir de 1922) e o **nazismo** (liderado por Adolf Hitler na Alemanha a partir de 1933) eram regimes **totalitários** com características centrais comuns: partido único, culto ao líder, militarismo expansionista, anticomunismo, propaganda estatal maciça, supressão das liberdades individuais e perseguição violenta a opositores. O nazismo somou a isso uma ideologia pseudocientífica racista e antissemita, pregando a superioridade da suposta "raça ariana" e responsabilizando os judeus pela derrota e pela crise alemãs.',
          'A política de "apaziguamento" das democracias europeias fracassou quando Hitler invadiu a **Polônia em 1º de setembro de 1939**, dando início à **Segunda Guerra Mundial (1939–1945)** entre o **Eixo** (Alemanha, Itália e Japão) e os **Aliados** (Reino Unido, França, URSS a partir de 1941, EUA a partir de dezembro de 1941 após Pearl Harbor, além do Brasil, que enviou cerca de 25 mil pracinhas da **FEB** à Itália em 1944). Os pontos de virada foram a derrota alemã na **Batalha de Stalingrado (1942–1943)** e o **Dia D (6 de junho de 1944)**, desembarque aliado na Normandia.',
          'Sob a ocupação nazista foi executado o **Holocausto (Shoah)** — o genocídio industrializado e sistemático de cerca de **6 milhões de judeus**, além de milhões de ciganos, pessoas com deficiência, homossexuais, testemunhas de Jeová, poloneses e opositores políticos em campos de extermínio como Auschwitz. A guerra terminou na Europa em **maio de 1945** (rendição alemã e suicídio de Hitler) e na Ásia em **agosto de 1945**, após os EUA lançarem duas bombas atômicas sobre **Hiroshima e Nagasaki**. Como resposta às atrocidades, em 1945 nasceu a **ONU** e, em 1948, a **Declaração Universal dos Direitos Humanos**.',
        ],
        keyPoint:
          'Diferencie fascismo e nazismo: ambos são totalitários, ultranacionalistas e anticomunistas, mas o **nazismo alemão** tem o racismo biológico e o **antissemitismo** (que culminou no Holocausto) como pilar central de Estado.',
        keyFiguresOrConcepts: ['Crack de 1929 e New Deal', 'Nazifascismo', 'Stalingrado e Dia D', 'FEB (Brasil na guerra)', 'Holocausto', 'Hiroshima, Nagasaki e ONU (1945)'],
      },
      {
        id: 'ef9-hi-2-ato-3',
        label: 'Ato 3',
        period: '1947 – 1991',
        title: 'Guerra Fria: Mundo Bipolar, Corrida Nuclear e Queda da URSS',
        subtitle: 'A disputa indireta entre Estados Unidos e União Soviética',
        paragraphs: [
          'Ao final da Segunda Guerra Mundial, o mundo dividiu-se em dois blocos ideológicos liderados pelas novas superpotências: os **Estados Unidos** (bloco capitalista, democracia liberal, economia de mercado) e a **União Soviética (URSS)** (bloco socialista, partido único, economia planificada). Como ambas possuíam arsenais nucleares capazes de destruir o planeta (conceito de Destruição Mútua Assegurada), evitaram o confronto militar direto — daí o nome **Guerra Fria**.',
          'A disputa ocorreu em múltiplas frentes: **econômica** (os EUA lançaram o **Plano Marshall** para reconstruir a Europa Ocidental e conter o comunismo; a URSS criou o COMECON), **militar** (**OTAN** de um lado, **Pacto de Varsóvia** de outro), **tecnológica e espacial** (corrida armamentista e espacial: o satélite Sputnik em 1957, Yuri Gagarin em 1961 e a chegada da Apollo 11 à Lua em 1969) e **propagandística**. Na Europa, o símbolo físico da divisão foi o **Muro de Berlim** (erguido em 1961).',
          'Nos países periféricos ocorreram as chamadas **guerras por procuração (proxy wars)**: Guerra da Coreia (1950–1953), Revolução Cubana (1959) e a **Crise dos Mísseis de 1962** (momento de maior risco de guerra nuclear), Guerra do Vietnã (1955–1975) e Guerra do Afeganistão (1979–1989). Na América Latina, a influência norte-americana apoiou golpes e ditaduras civil-militares anticomunistas entre os anos 1960 e 1980 (incluindo o Brasil em 1964, Chile em 1973 e Argentina em 1976).',
          'Na década de 1980, a economia soviética estagnou devido aos gastos militares gigantescos, atraso tecnológico e falta de bens de consumo. O líder **Mikhail Gorbachev** iniciou duas reformas para salvar o sistema: a **Glasnost** (abertura/transparência política) e a **Perestroika** (reestruturação econômica). As reformas aceleraram demandas por independência e democracia no Leste Europeu, culminando na **queda do Muro de Berlim (9 de novembro de 1989)** e na **dissolução formal da URSS em dezembro de 1991** — encerrando a Guerra Fria.',
        ],
        keyPoint:
          'Guarde a dupla de Gorbachev: **Glasnost** = transparência/abertura **política** (liberdade de expressão); **Perestroika** = reestruturação **econômica**. E lembre das alianças: OTAN + Plano Marshall (EUA) vs. Pacto de Varsóvia + COMECON (URSS).',
        keyFiguresOrConcepts: ['Plano Marshall e OTAN', 'Pacto de Varsóvia', 'Muro de Berlim (1961–1989)', 'Crise dos Mísseis (1962)', 'Guerra do Vietnã', 'Glasnost e Perestroika'],
      },
    ],
    glossary: [
      { term: 'Imperialismo / Neocolonialismo', definition: 'Expansão econômica e militar das potências industriais sobre África e Ásia entre os séculos XIX e XX em busca de matérias-primas e mercados.' },
      { term: 'Totalitarismo', definition: 'Regime de partido único que controla Estado, mídia, educação, economia e vida privada por meio de propaganda e terror policial.' },
      { term: 'Holocausto (Shoah)', definition: 'Genocídio sistemático planejado pelo Estado nazista que exterminou cerca de 6 milhões de judeus e milhões de outras vítimas.' },
      { term: 'Plano Marshall', definition: 'Programa de ajuda financeira norte-americana para reconstruir a Europa Ocidental e conter o avanço socialista após 1945.' },
      { term: 'Glasnost e Perestroika', definition: 'Reformas de Mikhail Gorbachev na URSS (anos 1980): transparência política (Glasnost) e reestruturação econômica (Perestroika).' },
    ],
    consequences: [
      'Criação da ONU (1945) e da Declaração Universal dos Direitos Humanos (1948) como pilares do direito internacional contemporâneo.',
      'Descolonização afro-asiática entre as décadas de 1950 e 1970, redesenhando o mapa político mundial.',
      'Apoio externo a ditaduras autoritárias na América Latina durante a Guerra Fria.',
      'Transição da ordem bipolar (EUA x URSS) para uma ordem global multipolar após 1991.',
    ],
    reviewQuestions: [
      {
        question: 'Qual a relação direta entre o Tratado de Versalhes (1919) e a ascensão do nazismo na Alemanha?',
        answer: 'Ao responsabilizar exclusivamente a Alemanha pela Primeira Guerra e impor indenizações impagáveis, perda de territórios e redução militar, o tratado alimentou crise econômica severa e humilhação nacional — argumentos explorados por Adolf Hitler para conquistar apoio popular nos anos 1930.',
      },
      {
        question: 'Por que o conflito entre EUA e URSS ficou conhecido como Guerra Fria se houve guerras sangrentas na Coreia e no Vietnã?',
        answer: 'Porque não houve guerra militar direta entre as duas superpotências nucleares em seus próprios territórios (devido ao medo de destruição mútua); as disputas armadas ocorreram de modo indireto em conflitos regionais (guerras por procuração).',
      },
      {
        question: 'O que foram a Glasnost e a Perestroika e qual foi seu efeito inesperado?',
        answer: 'Foram reformas de Mikhail Gorbachev para modernizar a URSS (abertura política e reestruturação econômica). Em vez de fortalecer o regime soviético, elas estimularam críticas ao partido único e movimentos de independência nas repúblicas soviéticas, acelerando a dissolução da URSS em 1991.',
      },
    ],
  },
  {
    id: 'ef9-hi-brasil-republica',
    gradeId: 'ef-9',
    subjectId: 'historia',
    title: 'Brasil República: Da República Velha ao Governo João Goulart (1889–1964)',
    bnccCodes: ['EF09HI05', 'EF09HI06', 'EF09HI08', 'EF09HI09'],
    estimatedMinutes: 60,
    summary:
      'Estudo aprofundado da Primeira República (coronelismo, café com leite, Canudos, Vacina e Chibata), da Era Vargas (Revolução de 1930, voto feminino, Estado Novo, CLT e indústria de base) e do período democrático de 1946–1964 (Dutra, segundo Vargas, Plano de Metas de JK, Jânio e Jango).',
    context:
      'Compreender os primeiros 75 anos da República brasileira é indispensável para explicar como se formaram os partidos modernos, a indústria nacional, os direitos trabalhistas e as tensões políticas e sociais que desembocaram no golpe civil-militar de 1964. Este capítulo serve como base direta para o capítulo completo sobre a Ditadura Civil-Militar, as Diretas Já e a Constituição de 1988.',
    acts: [
      {
        id: 'ef9-hi-3-ato-1',
        label: 'Ato 1',
        period: '1889 – 1930',
        title: 'Primeira República: Coronelismo, Café com Leite e Revoltas Populares',
        subtitle: 'O controle das oligarquias agrárias e a resistência da população excluída',
        paragraphs: [
          'Proclamada em 15 de novembro de 1889 por um movimento militar liderado pelo Marechal Deodoro da Fonseca (com apoio de republicanos históricos e grandes fazendeiros paulistas), a República brasileira nasceu com baixa participação popular — episódio descrito por Aristides Lobo como um povo que assistiu "bestializado" à mudança de regime. A Constituição de 1891 instituiu o presidencialismo, o federalismo, a separação entre Igreja e Estado e o voto aberto (não secreto), excluindo analfabetos, mulheres, mendigos e praças militares.',
          'Após o período inicial da República da Espada (Deodoro da Fonseca e Floriano Peixoto, marcado por crises como o Encilhamento e a Revolta da Armada), consolidou-se a chamada República Oligárquica ou República Velha. O poder político nacional era controlado pelas elites agrárias de São Paulo (grandes cafeicultores) e Minas Gerais (setores agropecuários e laticínios), arranjo conhecido como "Política do Café com Leite". No plano econômico, o Convênio de Taubaté (1906) socializou os prejuízos do café: o governo comprava e estocava sacas excedentes para manter o preço internacional alto.',
          'A estabilidade das oligarquias dependia de uma engrenagem de poder chamada Política dos Governadores (criada por Campos Sales): o presidente apoiava os governadores estaduais e, em troca, eles garantiam deputados fiéis no Congresso por meio da Comissão Verificadora de Poderes (a "degola" de opositores). Na ponta local agiam os coronéis — grandes proprietários que controlavam empregos, terras e violência — impondo o "voto de cabresto", no qual o eleitor era vigiado e coagido a votar no candidato do chefe local.',
          'A exclusão social, a fome no campo, o autoritarismo urbano e o racismo pós-abolição provocaram grandes revoltas populares e militares: a Guerra de Canudos (BA, 1896–1897, comunidade messiânica liderada por Antônio Conselheiro e destruída pelo Exército); a Guerra do Contestado (SC/PR, 1912–1916); a Revolta da Vacina (RJ, 1904, contra a vacinação obrigatória e as reformas urbanas excludentes do "bota-abaixo" de Pereira Passos); a Revolta da Chibata (RJ, 1910, liderada por João Cândido contra castigos corporais na Marinha); além do Movimento Operário (greve geral de 1917) e do Tenentismo (Revolta dos 18 do Forte, Coluna Prestes), que exigia voto secreto e moralização da política.',
        ],
        keyPoint:
          'A Primeira República combinava aparência constitucional (eleições periódicas) com fraudes sistemáticas: voto aberto ("de cabresto"), coronelismo e alternância SP–MG ("café com leite"). Na prova, diferencie revoltas rurais (Canudos e Contestado), urbanas (Vacina), militares (Chibata e Tenentismo) e operárias (greve de 1917).',
        keyFiguresOrConcepts: ['Constituição de 1891', 'Voto de cabresto', 'Política dos Governadores', 'Canudos e Contestado', 'Revolta da Vacina (1904)', 'Revolta da Chibata (1910)'],
      },
      {
        id: 'ef9-hi-3-ato-2',
        label: 'Ato 2',
        period: '1930 – 1945',
        title: 'Era Vargas: Governo Provisório, Estado Novo, Indústria de Base e CLT',
        subtitle: 'A ruptura com as oligarquias rurais e a construção do Estado trabalhista',
        paragraphs: [
          'A crise econômica de 1929 derrubou as exportações de café e rachou o pacto oligárquico: o presidente paulista Washington Luís quebrou o acordo do "café com leite" ao indicar outro paulista (Júlio Prestes). Em resposta, Minas Gerais, Rio Grande do Sul e Paraíba formaram a Aliança Liberal com Getúlio Vargas. Mesmo derrotado nas eleições (marcadas por denúncias de fraude), o assassinato de João Pessoa (vice de Vargas) serviu de estopim para o movimento armado de 1930, que depôs Washington Luís e levou Vargas ao poder.',
          'No Governo Provisório (1930–1934), Vargas dissolveu o Congresso, nomeou interventores fiéis para os estados e enfrentou a Revolução Constitucionalista de 1932, em São Paulo, que exigia nova Constituição. Apesar da derrota militar paulista, Vargas convocou a Constituinte. Em 1932 o novo Código Eleitoral garantiu duas conquistas históricas: o voto secreto e o voto feminino (fruto da luta de sufragistas como Bertha Lutz). A Constituição de 1934 consolidou direitos trabalhistas iniciais e elegeu Vargas indiretamente para o Governo Constitucional (1934–1937).',
          'Os anos de 1934–1937 foram polarizados entre a Ação Integralista Brasileira (AIB, de Plínio Salgado, inspirada no fascismo) e a Aliança Nacional Libertadora (ANL, frente antifascista com presença comunista, liderada por Luís Carlos Prestes). Após a tentativa armada da chamada Intentona Comunista (1935) e usando um documento falso forjado para simular um golpe comunista — o Plano Cohen —, Vargas fechou o Congresso e outorgou a Constituição de 1937 ("Polaca"), instalando a ditadura do Estado Novo (1937–1945), marcada por censura e propaganda oficial através do DIP (Departamento de Imprensa e Propaganda).',
          'Mesmo autoritário, o Estado Novo transformou profundamente a economia e o trabalho no Brasil. Impulsionou a substituição de importações e a indústria de base criando estatais estratégicas como a Companhia Siderúrgica Nacional (CSN, 1941) e a Companhia Vale do Rio Doce (1942), negociadas em troca do apoio brasileiro aos Aliados na Segunda Guerra Mundial (envio da FEB à Itália em 1944). Em 1943, reuniu leis trabalhistas na Consolidação das Leis do Trabalho (CLT) — salário mínimo, jornada de 8h, férias remuneradas e carteira assinada —, combinando proteção social com forte controle estatal sobre os sindicatos (peleguismo e corporativismo trabalhista).',
        ],
        keyPoint:
          'A Era Vargas é marcada por uma dualidade clássica cobrada em provas: autoritarismo político e censura (sobretudo no Estado Novo, via DIP e Plano Cohen) somados à modernização industrial (CSN, Vale) e à institucionalização dos direitos trabalhistas (CLT de 1943 e voto feminino em 1932).',
        keyFiguresOrConcepts: ['Aliança Liberal (1930)', 'Voto feminino e secreto (1932)', 'Plano Cohen e DIP', 'Estado Novo (1937–1945)', 'CSN e Vale do Rio Doce', 'CLT (1943)'],
      },
      {
        id: 'ef9-hi-3-ato-3',
        label: 'Ato 3',
        period: '1945 – 1964',
        title: 'Experiência Democrática: Dutra, Segundo Vargas, JK e Jango',
        subtitle: 'Do nacional-desenvolvimentismo às Reformas de Base antes do golpe de 1964',
        paragraphs: [
          'A contradição de lutar contra ditaduras nazifascistas na Europa mantendo uma ditadura no Brasil acelerou a queda de Vargas em outubro de 1945. A Constituição de 1946 restabeleceu a democracia liberal, a liberdade partidária e o direito de greve (ainda mantendo restrições aos analfabetos). No governo Eurico Gaspar Dutra (1946–1951), o Brasil alinhou-se aos Estados Unidos na Guerra Fria, rompeu relações com a URSS e pôs o PCB na ilegalidade em 1947.',
          'Em 1951, Vargas retornou à Presidência eleito pelo voto direto ("nos braços do povo"). Defendendo um projeto nacionalista de desenvolvimento, enfrentou oposição feroz da UDN (liderada por Carlos Lacerda) e de setores liberais e militares. Em meio à campanha "O petróleo é nosso!", criou a Petrobras (1953) e o BNDE (hoje BNDES). Pressionado por uma grave crise política após o atentado da Rua Tonelero, suicidou-se em 24 de agosto de 1954 deixando a Carta-Testamento, cujo impacto popular adiou em uma década uma intervenção militar.',
          'Juscelino Kubitschek (1956–1961) governou com o slogan "50 anos em 5" e o Plano de Metas, concentrado em energia, transportes, alimentação, indústria de base e educação. Diferentemente de Vargas, JK abriu o país ao capital estrangeiro (instalando montadoras de automóveis no ABC paulista) e promoveu a construção da nova capital, Brasília (inaugurada em 21 de abril de 1960), símbolo da integração do interior e do modernismo arquitetônico de Lúcio Costa e Oscar Niemeyer — mas deixando inflação alta e aumento da dívida externa.',
          'Após o curto e polêmico governo de Jânio Quadros (que renunciou em agosto de 1961 após sete meses no poder), assumiu seu vice, João Goulart ("Jango"), ligado ao trabalhismo varguista. Sob intensa pressão militar e da Guerra Fria, Jango só tomou posse após a implantação temporária do parlamentarismo (revertido pelo plebiscito de 1963). Ao propor as Reformas de Base (agrária, urbana, bancária, educacional e tributária), enfrentou forte reação de setores conservadores, empresariais e militares — abrindo diretamente o cenário do capítulo seguinte: a Ditadura Civil-Militar de 1964–1985.',
        ],
        keyPoint:
          'Compare os modelos econômicos de Vargas e JK: ambos eram desenvolvimentistas, mas Vargas priorizava empresas estatais nacionais (Petrobras, CSN), enquanto JK combinava Estado forte com forte entrada de capital estrangeiro (indústria automobilística) e construção de Brasília.',
        keyFiguresOrConcepts: ['Constituição de 1946', 'Petrobras (1953)', 'Carta-Testamento (1954)', 'Plano de Metas (JK)', 'Brasília (1960)', 'Reformas de Base (Jango)'],
      },
      {
        id: 'ef9-hi-3-ato-4',
        label: 'Ato 4',
        period: '1964 – 1988',
        title: 'Transição para a Ditadura Civil-Militar e Redemocratização',
        subtitle: 'Resumo de conexão com o capítulo completo e aprofundado',
        paragraphs: [
          'Em 31 de março / 1º de abril de 1964, um golpe civil-militar depôs João Goulart e iniciou 21 anos de regime autoritário sob cinco generais-presidentes: Castelo Branco, Costa e Silva, Emílio Garrastazu Médici, Ernesto Geisel e João Baptista Figueiredo. O regime suprimiu eleições diretas para presidente, cassou mandatos políticos e endureceu a repressão a partir do AI-5 (dezembro de 1968), mantendo censura prévia, prisões arbitrárias e tortura sistemática contra opositores.',
          'Entre 1974 e 1985, o desgaste econômico após o fim do "Milagre Econômico" e a crescente pressão social (greves operárias, movimentos estudantis, OAB, ABI, CNBB e a gigantesca campanha das Diretas Já em 1984) forçaram a abertura política e a eleição indireta de Tancredo Neves (com posse de José Sarney em 1985). O ciclo se encerrou com a promulgação da Constituição Cidadã de 5 de outubro de 1988. Abra o capítulo dedicado "Ditadura Civil-Militar, Diretas Já e Constituição de 1988" logo abaixo para estudar cada ato, lei, presidente e consequência em profundidade completa.',
        ],
        keyPoint:
          'Este ato é apenas uma ponte: o conteúdo completo da Ditadura (Prólogo + 6 Atos, AI-1 ao AI-5, DOI-CODI, Milagre Econômico, Anistia, Diretas Já e Constituição de 1988) está no capítulo em destaque logo em seguida!',
        keyFiguresOrConcepts: ['Golpe de 1964', 'AI-5 (1968)', 'Diretas Já (1984)', 'Constituição de 1988'],
      },
    ],
    glossary: [
      { term: 'Coronelismo', definition: 'Sistema político da Primeira República baseado no poder local de grandes proprietários de terras (coronéis) que trocavam favores e coação por votos.' },
      { term: 'Voto de Cabresto', definition: 'Prática de coerção e fraude eleitoral viabilizada pelo voto aberto, na qual o eleitor era obrigado a seguir a indicação do coronel local.' },
      { term: 'Estado Novo', definition: 'Período ditatorial da Era Vargas (1937–1945), instituído sob o pretexto do falso Plano Cohen, com censura (DIP), fechamento do Congresso e fortes investimentos estatais.' },
      { term: 'Corporativismo / Peleguismo', definition: 'Controle estatal dos sindicatos iniciado por Vargas: os sindicatos recebiam reconhecimento oficial, mas perdiam autonomia política e dependiam do Ministério do Trabalho.' },
      { term: 'Nacional-desenvolvimentismo', definition: 'Projeto econômico que defende o papel ativo do Estado na industrialização, infraestrutura e criação de estatais estratégicas (como CSN e Petrobras).' },
    ],
    consequences: [
      'A industrialização urbana acelerada entre 1930 e 1964 transformou o Brasil de país agrário em sociedade majoritariamente urbana.',
      'Os direitos trabalhistas da CLT e o voto feminino/secreto moldaram a cidadania social e política brasileira do século XX.',
      'A instabilidade institucional e a polarização da Guerra Fria no início dos anos 1960 abriram espaço para o golpe civil-militar de 1964.',
    ],
    reviewQuestions: [
      {
        question: 'Explique como funcionava a engrenagem política que mantinha as oligarquias no poder durante a Primeira República.',
        answer: 'No plano federal, São Paulo e Minas Gerais alternavam a presidência (Política do Café com Leite); o presidente apoiava governadores estaduais em troca de bancadas fiéis no Congresso (Política dos Governadores); e, nos municípios, os coronéis controlavam o voto aberto da população por meio de favores, empregos ou ameaças (voto de cabresto), reforçados por fraudes na apuração.',
      },
      {
        question: 'Qual é a principal diferença entre o modelo desenvolvimentista de Getúlio Vargas (1951–1954) e o de Juscelino Kubitschek (1956–1961)?',
        answer: 'Vargas priorizou o nacionalismo econômico e empresas estatais financiadas por capital público brasileiro (ex.: Petrobras e BNDE). JK adotou o desenvolvimentismo associado ao capital estrangeiro, abrindo o mercado para multinacionais (sobretudo automobilísticas) e recorrendo a empréstimos externos para executar o Plano de Metas e construir Brasília.',
      },
      {
        question: 'Por que o Estado Novo de Getúlio Vargas é descrito como um regime paradoxal?',
        answer: 'Porque combinou forte autoritarismo político (fechamento do Congresso, censura, prisão de opositores e propaganda oficial via DIP) com importantes avanços na industrialização de base (CSN, Vale) e na consolidação de direitos trabalhistas urbanos (CLT de 1943).',
      },
    ],
  },

  // ===================== 9º ANO — DESTAQUE COMPLETO: DITADURA CIVIL-MILITAR =====================
  {
    id: 'ef9-hi-ditadura-redemocratizacao',
    gradeId: 'ef-9',
    subjectId: 'historia',
    title: 'Ditadura Civil-Militar, Diretas Já e Constituição de 1988',
    bnccCodes: ['EF09HI19', 'EF09HI20', 'EF09HI21', 'EF09HI22', 'EF09HI23'],
    estimatedMinutes: 75,
    featured: true,
    summary:
      'Guia completo e aprofundado dos 21 anos de Ditadura Civil-Militar no Brasil (1964–1985) e da redemocratização: do golpe contra João Goulart e os Atos Institucionais (AI-1 ao AI-5) ao DOI-CODI, Guerrilha do Araguaia, Milagre Econômico, censura e resistência cultural, Lei da Anistia, campanha das Diretas Já e promulgação da Constituição Cidadã de 1988.',
    context:
      'A Ditadura Civil-Militar e a redemocratização formam um dos temas mais cobrados em provas escolares, vestibulares e ENEM — além de serem essenciais para compreender o funcionamento atual da democracia brasileira, da liberdade de imprensa, do SUS, dos direitos humanos e do papel constitucional das Forças Armadas. Os historiadores utilizam o termo "civil-militar" porque o golpe de 1964 e a sustentação do regime não envolveram apenas militares: contaram com apoio ativo de grandes empresários, setores da classe média, entidades religiosas conservadoras, parte significativa da imprensa e políticos civis.',
    acts: [
      {
        id: 'dit-prologo',
        label: 'Prólogo',
        period: '1961 – 1º de abril de 1964',
        title: 'Crise de Jânio e Jango, Reformas de Base e o Golpe de 1964',
        subtitle: 'Por que a democracia de 1946 colapsou em meio à Guerra Fria',
        paragraphs: [
          'As raízes do golpe de 1964 estão ligadas ao contexto internacional da Guerra Fria (especialmente após a Revolução Cubana de 1959, que aumentou o temor norte-americano de expansão socialista na América Latina) e à profunda polarização política interna. Nos Estados Unidos e em escolas militares brasileiras como a Escola Superior de Guerra (ESG), consolidou-se a Doutrina de Segurança Nacional, que tratava opositores políticos e movimentos sociais como "inimigos internos" a serem combatidos para defender o bloco capitalista.',
          'Em agosto de 1961, após apenas sete meses de governo errático e impopularidade no Congresso, o presidente Jânio Quadros renunciou inesperadamente. O vice-presidente constitucional era João Goulart ("Jango"), trabalhista herdeiro político de Vargas e acusado pelos setores conservadores de simpatizar com o comunismo. Ministros militares tentaram impedir sua posse, provocando uma grave crise institucional. A resistência liderada pelo governador gaúcho Leonel Brizola (Campanha da Legalidade) levou a um acordo de emergência: Jango assumiu a presidência, mas sob o regime parlamentarista, com poderes reduzidos. Em janeiro de 1963, um plebiscito popular restaurou o presidencialismo por ampla maioria.',
          'Com plenos poderes e enfrentando inflação crescente e crise econômica, Jango defendeu as Reformas de Base: reforma agrária (desapropriação de terras improdutivas às margens de rodovias e ferrovias), reforma tributária, bancária, urbana, eleitoral (voto para analfabetos) e educacional. Setores ligados à agricultura latifundiária, ao empresariado nacional e internacional (organizados no IPES e no IBAD), à UDN e à alta hierarquia militar interpretaram essas reformas como uma ameaça à propriedade privada e uma possível aproximação com o socialismo.',
          'Dois eventos em março de 1964 precipitaram a ruptura: em 13 de março, no Comício da Central do Brasil (RJ), Jango assinou decretos de reforma agrária e nacionalização de refinarias de petróleo diante de cerca de 150 mil pessoas; seis dias depois, em 19 de março, setores conservadores organizaram a "Marcha da Família com Deus pela Liberdade" (SP), reunindo centenas de milhares de manifestantes pedindo a defesa da ordem e contra o "avanço comunista". Somou-se a isso a quebra da hierarquia militar na Revolta dos Marinheiros (25/03). Na madrugada de 31 de março para 1º de abril de 1964, tropas do general Olympio Mourão Filho partiram de Juiz de Fora (MG) rumo ao Rio de Janeiro. Com apoio logístico previsto pelos EUA (Operação Brother Sam) e sem resistência armada organizada pelo governo, o Congresso declarou vaga a presidência na madrugada de 2 de abril — mesmo com Jango ainda em território nacional —, consolidando o golpe civil-militar.',
        ],
        keyPoint:
          'O golpe de 1964 é chamado de "civil-militar" porque articulou militares (ESG, Doutrina de Segurança Nacional), elites empresariais (IPES/IBAD), políticos da UDN/setores do PSD, parte da imprensa e setores sociais conservadores (Marcha da Família), além do apoio estratégico do governo dos Estados Unidos (Operação Brother Sam).',
        keyFiguresOrConcepts: ['João Goulart (Jango)', 'Reformas de Base', 'Doutrina de Segurança Nacional', 'Comício da Central (13/03/1964)', 'Marcha da Família (19/03/1964)', 'Operação Brother Sam'],
      },
      {
        id: 'dit-ato-1',
        label: 'Ato 1',
        period: '1964 – 1967',
        title: 'Castelo Branco: AI-1 ao AI-4, Bipartidarismo e Constituição de 1967',
        subtitle: 'A institucionalização jurídica do autoritarismo e a ilusão de "transição rápida"',
        paragraphs: [
          'Os militares justificavam o golpe como uma "revolução" temporária para restaurar a ordem e combater a corrupção e a subversão. O primeiro presidente do regime, Marechal Humberto de Alencar Castelo Branco (1964–1967), representava o grupo militar chamado "castelista" ou "Sorbonne" (mais tecnocrático e favorável a uma eventual volta futura dos civis), mas logo cedeu à pressão da chamada "linha dura" militar, que desejava um regime autoritário prolongado e repressão severa.',
          'O principal instrumento jurídico da ditadura foram os Atos Institucionais (AIs) — decretos do Executivo que se sobrepunham à Constituição de 1946. Em 9 de abril de 1964, o AI-1 permitiu ao governo suspender direitos políticos por 10 anos, cassar mandatos parlamentares, demitir funcionários públicos e servidores das Forças Armadas sem direito de defesa, além de determinar eleição indireta para presidente pelo Congresso. Essa "Operação Limpeza" atingiu ex-presidentes (Juscelino Kubitschek, Jânio Quadros, João Goulart), líderes sindicais, professores, estudantes e militares nacionalistas. Ainda em 1964 foram criados o SNI (Serviço Nacional de Informações, órgão de espionagem interna comandado por Golbery do Couto e Silva) e a restritiva Lei de Greve.',
          'Quando candidatos de oposição venceram eleições estaduais importantes em 1965 (em Minas Gerais e na Guanabara), a linha dura exigiu endurecimento. Em outubro de 1965 foi decretado o AI-2, que extinguiu todos os partidos políticos existentes (PTB, UDN, PSD etc.) e impôs o bipartidarismo artificial: a ARENA (Aliança Renovadora Nacional), partido de apoio ao governo, e o MDB (Movimento Democrático Brasileiro), oposição legal controlada — sistema ironicamente apelidado de "partido do sim e partido do sim, senhor". O AI-2 também tornou definitivas as eleições indiretas para presidente. Em 1966, o AI-3 eliminou eleições diretas para governadores e prefeitos de capitais e cidades consideradas de "segurança nacional".',
          'Para dar aparência legal definitiva ao regime, o governo editou o AI-4 (dezembro de 1966), convocando o Congresso esvaziado para aprovar a Constituição de 1967 (concentrando enormes poderes no Executivo), seguida pela rígida Lei de Segurança Nacional (LSN) e pela Lei de Imprensa. Na economia, os ministros Roberto Campos e Octávio Gouveia de Bulhões lançaram o PAEG (Plano de Ação Econômica do Governo), que controlou parte da inflação por meio de cortes nos gastos públicos, contenção de salários ("arrocho salarial") e reformas estruturais: criação do Banco Central, do BNH (Banco Nacional da Habitação), do FGTS (em substituição à estabilidade decenal no emprego) e modernização tributária.',
        ],
        keyPoint:
          'Entenda a escada dos AIs: AI-1 (1964) = cassações + eleição indireta inicial; AI-2 (1965) = fim dos partidos + bipartidarismo (ARENA x MDB); AI-3 (1966) = fim do voto direto para governadores e capitais; AI-4 (1966) = impôs a Constituição autoritária de 1967.',
        keyFiguresOrConcepts: ['AI-1, AI-2, AI-3 e AI-4', 'ARENA e MDB (Bipartidarismo)', 'SNI (1964)', 'Constituição de 1967', 'PAEG e FGTS', 'Castelistas vs. Linha dura'],
      },
      {
        id: 'dit-ato-2',
        label: 'Ato 2',
        period: '1968 – 1973',
        title: 'Costa e Silva, Médici, o AI-5 e os "Anos de Chumbo"',
        subtitle: 'O fechamento total do regime, censura prévia, DOI-CODI e luta armada',
        paragraphs: [
          'Em março de 1967 assumiu o general Artur da Costa e Silva (1967–1969), ligado à linha dura. O ano de 1968 foi marcado por intensa mobilização social no Brasil e no mundo: formou-se a Frente Ampla (reunindo até antigos rivais como JK, Carlos Lacerda e João Goulart pela redemocratização); trabalhadores promoveram greves pioneiras em Contagem (MG) e Osasco (SP); e o movimento estudantil ocupou as ruas após a morte do estudante secundarista Edson Luís de Lima Souto, baleado pela polícia no restaurante Calabouço (RJ) em março de 1968. O funeral e protestos culminaram na gigantesca Passeata dos Cem Mil no Rio de Janeiro (junho de 1968), reunindo estudantes, artistas, intelectuais e famílias.',
          'Em setembro de 1968, o deputado do MDB Márcio Moreira Alves fez um discurso na Câmara sugerindo que a população boicotasse os desfiles de 7 de setembro e que as namoradas não saíssem com oficiais favoráveis à violência militar. Os militares exigiram que o Congresso suspendesse a imunidade do deputado para processá-lo — mas a Câmara recusou o pedido em 12 de dezembro. No dia seguinte, **13 de dezembro de 1968**, o governo decretou o **Ato Institucional nº 5 (AI-5)**, considerado o "golpe dentro do golpe". Sem prazo de validade, o AI-5 autorizava o presidente a fechar o Congresso Nacional, assembleias estaduais e câmaras municipais por tempo indeterminado; intervir em estados e municípios; cassar mandatos e direitos políticos sem apreciação judicial; institucionalizar a **censura prévia** à imprensa, música, teatro, cinema e livros; e **suspender o habeas corpus** para crimes políticos — abrindo caminho legal para prisões arbitrárias, desaparecimentos e tortura sistemática.',
          'Após o derrame de Costa e Silva (agosto de 1969) e um breve governo de junta militar, assumiu o general Emílio Garrastazu Médici (1969–1974), inaugurando o período mais repressivo da história republicana, conhecido como os **"Anos de Chumbo"**. Para reprimir toda oposição, o Estado estruturou um aparato secreto e articulado de inteligência e tortura: a OBAN (Operação Bandeirante, financiada inclusive por empresários em São Paulo), que serviu de modelo aos **DOI-CODI** (Destacamento de Operações de Informações – Centro de Operações de Defesa Interna), atuando ao lado dos **DOPS** estaduais e do CENIMAR (Marinha). Técnicas brutais como pau de arara, choques elétricos, afogamento e espancamentos eram empregadas regularmente em interrogatórios.',
          'Com os canais legais e pacíficos completamente fechados pelo AI-5, pequenos grupos de esquerda optaram pela luta armada urbana e rural, buscando derrubar a ditadura e implantar um regime socialista. Nas cidades atuaram organizações como a ALN (Ação Libertadora Nacional, de Carlos Marighella), a VPR (Vanguarda Popular Revolucionária, de Carlos Lamarca), o MR-8 e a VAR-Palmares — realizando expropriações bancárias e sequestros de diplomatas estrangeiros (como o embaixador norte-americano Charles Elbrick em setembro de 1969) para trocar por presos políticos banidos. No campo, o PCdoB organizou a **Guerrilha do Araguaia** (PA/TO/MA, 1972–1975), totalmente cercada e aniquilada pelas Forças Armadas. Em âmbito continental, o regime colaborou com outras ditaduras sul-americanas na **Operação Condor**. Segundo o relatório final da **Comissão Nacional da Verdade (CNV, 2014)**, a ditadura deixou ao menos **434 mortos e desaparecidos políticos** identificados, milhares de presos e torturados e ao menos 8.350 indígenas mortos em decorrência direta da violência ou omissão estatal.',
        ],
        keyPoint:
          'O AI-5 (13/12/1968) é o marco central de qualquer prova sobre a ditadura: ele NÃO tem prazo de validade, fecha o Congresso, impõe censura prévia e suspende o habeas corpus para crimes políticos — inaugurando os Anos de Chumbo (governo Médici) e o auge da tortura no DOI-CODI.',
        keyFiguresOrConcepts: ['AI-5 (13/12/1968)', 'Passeata dos Cem Mil (1968)', 'Suspensão do habeas corpus', 'OBAN / DOI-CODI / DOPS', 'Guerrilha do Araguaia', 'Operação Condor e CNV (2014)'],
      },
      {
        id: 'dit-ato-3',
        label: 'Ato 3',
        period: '1969 – 1974',
        title: 'O "Milagre Econômico", Propaganda Oficial e Resistência Cultural',
        subtitle: 'Crescimento recorde do PIB ao lado de dívida externa, desigualdade e censura',
        paragraphs: [
          'Enquanto a repressão atingia o auge no governo Médici, a economia brasileira viveu um ciclo de expansão acelerada conhecido como **"Milagre Econômico" (1969–1973)**, conduzido pelo ministro da Fazenda Antônio Delfim Netto. O PIB cresceu em média cerca de 10% ao ano (chegando a 14% em 1973), impulsionado pela conjuntura internacional favorável (crédito barato e juros baixos no exterior), pelos efeitos das reformas do PAEG, pela entrada maciça de empresas multinacionais, pelo arrocho salarial e pela expansão da indústria de bens duráveis (automóveis, eletrodomésticos) voltada às classes média e alta.',
          'O regime investiu pesado em grandes obras de infraestrutura e integração territorial ("obras faraônicas"), muitas delas financiadas por empréstimos externos: a rodovia Transamazônica (acompanhada do lema "integrar para não entregar", sem considerar devidamente impactos ambientais e povos indígenas), a Ponte Rio-Niterói, o início da Usina Hidrelétrica de Itaipu e o programa nuclear (Angra I). No entanto, o crescimento teve um custo social e macroeconômico gravíssimo: a renda concentrou-se drasticamente (enquanto os salários reais dos trabalhadores caíam, Delfim Netto popularizou a justificativa de que era preciso "primeiro fazer o bolo crescer para depois dividir" — divisão que nunca ocorreu), aumentaram a mortalidade infantil e o déficit em saúde/educação pública, e a **dívida externa disparou** de cerca de US$ 3 bilhões (1964) para mais de US$ 12 bilhões (1973) e depois US$ 90+ bilhões no início dos anos 1980.',
          'Para legitimar o regime e ocultar a tortura e a desigualdade, a ditadura manteve uma poderosa máquina de propaganda por meio da **AERP** (Assessoria Especial de Relações Públicas). Slogans ufanistas como *"Brasil: ame-o ou deixe-o"*, *"Ninguém segura este país"* e *"Pra frente Brasil"* inundavam TVs, rádios e escolas (com a introdução obrigatória das disciplinas Educação Moral e Cívica e Organização Social e Política Brasileira — OSPB). A conquista do tricampeonato mundial de futebol na **Copa de 1970** no México foi amplamente explorada pelo governo Médici como símbolo de sucesso do regime.',
          'Mesmo sob censura prévia (cortes em jornais como *O Estado de S. Paulo*, que publicava receitas de bolo e versos de Camões nos espaços censurados, e em revistas alternativas como *O Pasquim*), a cultura brasileira viveu uma explosão criativa de resistência. Na música, compositores recorreram a metáforas, ironias e duplo sentido para burlar os censores — caso de *"Cálice"* e *"Apesar de Você"* (Chico Buarque e Gilberto Gil), *"Pra não dizer que não falei das flores"* (Geraldo Vandré, censurada por convocar o povo à ação) e o movimento **Tropicália** (Caetano Veloso, Gilberto Gil, Gal Costa, Tom Zé, Os Mutantes), que misturava vanguarda pop, rock e cultura popular. No teatro e cinema destacaram-se o Teatro de Arena, o Teatro Opinião e o Cinema Novo. Muitos artistas foram presos, torturados ou obrigados ao exílio na Europa.',
        ],
        keyPoint:
          'O "Milagre Econômico" (1969–1973) é uma das pegadinhas favoritas do ENEM: houve crescimento real do PIB (~10% a.a.) e modernização de infraestrutura, MAS às custas de brutal concentração de renda, arrocho salarial, aumento exponencial da dívida externa e supressão de liberdades.',
        keyFiguresOrConcepts: ['Delfim Netto', 'Fazer o bolo crescer', 'Obras faraônicas (Itaipu, Transamazônica)', 'AERP e Copa de 1970', 'Receitas de bolo na censura', 'Tropicália e Chico Buarque'],
      },
      {
        id: 'dit-ato-4',
        label: 'Ato 4',
        period: '1974 – 1982',
        title: 'Geisel, Figueiredo, Abertura "Lenta, Gradual e Segura" e Lei da Anistia',
        subtitle: 'O colapso do modelo econômico, a reação da sociedade civil e o retorno dos exilados',
        paragraphs: [
          'Em 1973, o **Primeiro Choque do Petróleo** quadruplicou o preço do barril no mercado mundial. Como o Brasil importava cerca de 80% do petróleo que consumia, a balança comercial desabou, a inflação acelerou e os juros internacionais subiram nos anos seguintes, inviabilizando o pagamento da dívida externa. O fim do "Milagre Econômico" corroeu o principal argumento de apoio da ditadura entre a classe média e os próprios empresários.',
          'Nesse cenário assumiu o general Ernesto Geisel (1974–1979), que retomou o controle do grupo "castelista" e prometeu uma **abertura política "lenta, gradual e segura"** (ou distensão). O governo tentou manter o controle total do calendário de transição para evitar revanchismos ou derrotas eleitorais. Contudo, já nas eleições legislativas de 1974, o MDB obteve uma vitória esmagadora no Senado, transformando a eleição em um plebiscito contra o regime. Em reação, a linha dura promoveu ataques repressivos brutais, como os assassinatos do jornalista **Vladimir Herzog** (outubro de 1975) e do operário **Manoel Fiel Filho** (janeiro de 1976) nas dependências do DOI-CODI em São Paulo — ambos falsamente divulgados como "suicídios". A comoção nacional (com o histórico culto ecumênico na Catedral da Sé liderado por Dom Paulo Evaristo Arns) forçou Geisel a demitir o comandante do II Exército e enfraquecer a autonomia dos porões da tortura.',
          'Para frear o avanço eleitoral da oposição sem voltar ao AI-5 pleno, Geisel criou casuísmos legais: a **Lei Falcão (1976)** (proibia discursos e debates na TV/rádio, deixando apenas foto e currículo do candidato) e o **Pacote de Abril de 1977** (fechou temporariamente o Congresso, aumentou o mandato presidencial para 6 anos e criou os chamados "senadores biônicos", eleitos indiretamente). Ao mesmo tempo, negociou a **Emenda Constitucional nº 11 (1978)**, que **revogou o AI-5** a partir de janeiro de 1979.',
          'Em março de 1979 assumiu o último presidente militar, João Baptista Figueiredo (1979–1985), sob intensa mobilização popular: ressurgiram as **greves do ABC paulista** (lideradas por metalúrgicos e por Luiz Inácio Lula da Silva) e entidades como a **OAB, ABI, CNBB e o Comitê Brasileiro pela Anistia (CBA)** pressionaram pelo fim da repressão. Em 28 de agosto de 1979, foi sancionada a **Lei da Anistia (Lei nº 6.683/1979)**, permitindo o retorno de exilados políticos e a libertação da maioria dos presos políticos. Porém, ela incluiu os chamados **"crimes conexos"**, garantindo impunidade ("autoanistia") também aos agentes do Estado que praticaram tortura, sequestro e assassinato — tema que continua gerando debates jurídicos até hoje (incluindo decisões do STF e da Corte Interamericana de Direitos Humanos). No mesmo ano, a **reforma partidária** extinguiu o bipartidarismo (visando dividir a oposição), originando PDS, PMDB, PT, PDT e PTB. Setores extremistas ainda tentaram sabotar a abertura com atentados a bomba, culminando no fracassado **Atentado do Riocentro (1981)**.',
        ],
        keyPoint:
          'A Lei da Anistia de 1979 teve caráter dúbio e negociado: por um lado permitiu a volta dos exilados e a libertação de presos políticos; por outro, ao perdoar "crimes conexos", impediu a punição judicial imediata de torturadores do Estado.',
        keyFiguresOrConcepts: ['Choque do Petróleo (1973)', 'Vladimir Herzog (1975)', 'Lei Falcão e Pacote de Abril', 'Revogação do AI-5 (1978)', 'Lei da Anistia (1979)', 'Greves do ABC e Riocentro (1981)'],
      },
      {
        id: 'dit-ato-5',
        label: 'Ato 5',
        period: '1983 – 1985',
        title: 'Diretas Já, Emenda Dante de Oliveira e o Fim da Ditadura',
        subtitle: 'A maior mobilização popular cívica da história brasileira até então',
        paragraphs: [
          'No início dos anos 1980, a economia brasileira entrou em colapso severo (a chamada "Década Perdida"): a hiperinflação ultrapassava os 200% ao ano, o desemprego disparava e o governo Figueiredo foi obrigado a recorrer ao FMI (Fundo Monetário Internacional). A insatisfação social extrapolou os partidos e sindicatos e tomou as ruas exigindo o direito básico de escolher o presidente da República pelo voto direto.',
          'Entre 1983 e abril de 1984 nasceu o movimento das **Diretas Já**, a maior mobilização cívica e popular da história do Brasil até aquele momento. Apoiada por partidos de oposição (PMDB, PT, PDT, PCB), entidades da sociedade civil (OAB, CNBB, ABI, UNE), artistas, atletas (como Sócrates, da Democracia Corintiana), jornalistas e milhões de cidadãos vestidos de amarelo, a campanha defendeu a aprovação da **Emenda Constitucional Dante de Oliveira** (PEC nº 5/1983), que restabelecia eleições diretas para presidente já em 1985. Os comícios reuniram multidões históricas: mais de 300 mil pessoas na Praça da Sé (SP), 1 milhão na Candelária (RJ) e cerca de 1,5 milhão no Vale do Anhangabaú (SP).',
          'Em **25 de abril de 1984**, sob forte pressão popular e cobertura televisiva tensa, a Câmara dos Deputados votou a Emenda Dante de Oliveira. Como se tratava de emenda constitucional, eram necessários dois terços dos votos (320 deputados). O placar final registrou **298 votos a favor, 65 contra, 3 abstenções e 112 ausências** (muitas articuladas pela base governista do PDS). **Faltaram apenas 22 votos** para que as eleições diretas ocorressem imediatamente — uma derrota parlamentar amarga que, no entanto, inviabilizou politicamente a continuidade do regime militar.',
          'Diante da rejeição da emenda, a sucessão presidencial foi disputada indiretamente no **Colégio Eleitoral em 15 de janeiro de 1985**. Uma dissidência do próprio PDS (a Frente Liberal, liderada por José Sarney, Aureliano Chaves e Marco Maciel) rachou o partido do governo e uniu-se ao PMDB formando a **Aliança Democrática**. A chapa **Tancredo Neves (presidente) e José Sarney (vice)** derrotou o candidato situacionista Paulo Maluf por **480 votos a 180**. Porém, na véspera da posse marcada para 15 de março de 1985, Tancredo Neves foi internado às pressas com uma grave infecção abdominal e faleceu em **21 de abril de 1985** (simbolicamente no Dia de Tiradentes) sem chegar a assumir o cargo. **José Sarney** tomou posse efetivamente como o primeiro presidente civil em 21 anos, encerrando formalmente a Ditadura Militar e iniciando a **Nova República** — mas ainda sob a Constituição autoritária de 1967, que precisava ser substituída.',
        ],
        keyPoint:
          'Guarde os números e datas essenciais: a Emenda Dante de Oliveira (25/04/1984) teve 298 votos a favor e **faltaram 22 votos** para aprovar as eleições diretas. A eleição de 1985 (Tancredo Neves / José Sarney) ainda foi **indireta** no Colégio Eleitoral; o primeiro presidente eleito diretamente pós-ditadura só seria escolhido em **1989**.',
        keyFiguresOrConcepts: ['Diretas Já (1983–1984)', 'Emenda Dante de Oliveira', 'Faltaram 22 votos', 'Aliança Democrática', 'Tancredo Neves e José Sarney', 'Colégio Eleitoral (15/01/1985)'],
      },
      {
        id: 'dit-ato-6',
        label: 'Ato 6',
        period: '1987 – 5 de outubro de 1988',
        title: 'Assembleia Constituinte e a "Constituição Cidadã" de 1988',
        subtitle: 'O pacto democrático, os direitos fundamentais do Art. 5º e o nascimento do SUS',
        paragraphs: [
          'Instalada em 1º de fevereiro de 1987 e presidida pelo deputado **Ulysses Guimarães** (PMDB), a **Assembleia Nacional Constituinte** trabalhou por cerca de 20 meses para redigir a sétima Constituição da história do Brasil. Embora formada pelos próprios parlamentares eleitos em 1986 (não sendo uma Constituinte exclusiva), foi a mais participativa da história nacional: recebeu mais de 122 emendas populares assinadas por cerca de 12 milhões de cidadãos, envolvendo sindicatos, movimentos negros, feministas, indígenas, ambientalistas, trabalhadores rurais e entidades de saúde.',
          'Promulgada em **5 de outubro de 1988**, a nova Carta Magna ficou eternizada pelo discurso de Ulysses Guimarães como a **"Constituição Cidadã"** (*"Temos ódio à ditadura. Ódio e nojo!"*). Seu núcleo mais famoso é o **Artigo 5º**, que consagra direitos e garantias individuais invioláveis: igualdade de todos perante a lei, liberdade de expressão e imprensa, **proibição expressa da censura prévia e da tortura**, inviolabilidade da intimidade e da residência, presunção de inocência, direito de habeas corpus e mandado de segurança, além de tornar o **racismo e a ação de grupos armados contra a ordem constitucional crimes inafiançáveis e imprescritíveis**.',
          'Na dimensão social (Artigos 6º e 7º), a Constituição de 1988 inaugurou um Estado de Bem-Estar Social sem precedentes no país: criou o tripé da **Seguridade Social** (Saúde, Previdência e Assistência Social), dando origem ao **SUS (Sistema Único de Saúde)** — universal, integral e gratuito para toda a população. Ampliou direitos trabalhistas (jornada máxima de 44h semanais, férias remuneradas acrescidas de 1/3, 13º salário estendido a aposentados, licença-maternidade de 120 dias, licença-paternidade, seguro-desemprego e direito irrestrito de greve) e estabeleceu a educação pública como direito de todos e dever do Estado.',
          'A Constituição também transformou profundamente a cidadania política, cultural e ambiental: restabeleceu o **voto direto e secreto** para todos os níveis (presidente, governadores, prefeitos e parlamentares), tornando-o **obrigatório dos 18 aos 70 anos e facultativo para jovens de 16–17 anos, maiores de 70 e analfabetos** (estes finalmente reconhecidos como cidadãos plenos). Pela primeira vez reconheceu de forma ampla os **direitos originários dos povos indígenas** às terras que tradicionalmente ocupam (dever de demarcação pela União), garantiu a titulação definitiva das terras remanescentes de **quilombos**, criou proteção específica ao **meio ambiente** (Art. 225) e pavimentou leis fundamentais posteriores como o **ECA (Estatuto da Criança e do Adolescente, 1990)** e o **Código de Defesa do Consumidor (1990)**. Em 1989, o Brasil finalmente realizou a primeira eleição presidencial direta desde 1960.',
        ],
        keyPoint:
          'Os 5 pilares da Constituição de 1988 que mais caem em prova: (1) Art. 5º (fim da censura/tortura + racismo imprescritível); (2) Seguridade Social e **SUS universal e gratuito**; (3) **Voto facultativo para analfabetos e jovens de 16–17 anos**; (4) Direitos indígenas (demarcação) e quilombolas; (5) Direitos trabalhistas ampliados (1/3 de férias, 120 dias de licença-maternidade, direito de greve).',
        keyFiguresOrConcepts: ['Ulysses Guimarães', '5 de outubro de 1988', 'Artigo 5º (Racismo imprescritível)', 'SUS e Seguridade Social', 'Voto para analfabetos e 16–17 anos', 'Direitos indígenas e quilombolas'],
      },
    ],
    glossary: [
      { term: 'Ato Institucional (AI)', definition: 'Decreto de exceção editado pelo Poder Executivo militar que possuía força superior à Constituição e não podia ser revisado pelo Judiciário.' },
      { term: 'AI-5 (1968)', definition: 'Ato Institucional nº 5, decretado em 13 de dezembro de 1968. Fechou o Congresso, suspendeu o habeas corpus para crimes políticos, impôs censura prévia e deu início aos Anos de Chumbo.' },
      { term: 'ARENA e MDB', definition: 'Únicos dois partidos permitidos entre 1965 e 1979 após o AI-2: ARENA (governista) e MDB (oposição consentida).' },
      { term: 'Habeas Corpus', definition: 'Garantia constitucional que protege o cidadão contra prisão ilegal ou abuso de poder; sua suspensão pelo AI-5 facilitou prisões arbitrárias e tortura.' },
      { term: 'DOI-CODI', definition: 'Órgão de repressão, espionagem e interrogatório ligado ao Exército durante a ditadura, responsável por centenas de casos documentados de tortura, morte e desaparecimento.' },
      { term: 'Arrocho Salarial', definition: 'Política econômica de contenção dos reajustes salariais abaixo da inflação real, reduzindo o poder de compra dos trabalhadores para baratear custos industriais e atrair investimentos.' },
      { term: 'Senador Biônico', definition: 'Senador eleito indiretamente por colégios estaduais controlados pelo regime (Pacote de Abril de 1977) para assegurar maioria governista no Senado.' },
      { term: 'Crimes Conexos (Anistia 1979)', definition: 'Cláusula da Lei da Anistia que estendeu o perdão também a agentes do Estado acusados de tortura, sequestro e assassinato durante o regime militar.' },
      { term: 'Emenda Dante de Oliveira', definition: 'Proposta de emenda constitucional votada em 25/04/1984 que restabelecia eleições diretas imediatas para presidente; recebeu 298 votos, faltando 22 para aprovação.' },
      { term: 'Constituição Cidadã (1988)', definition: 'Sétima Constituição do Brasil, promulgada em 05/10/1988 após participação popular recorde, restabelecendo o Estado Democrático de Direito, o Art. 5º e o SUS.' },
    ],
    consequences: [
      'A violência institucional e a censura deixaram marcas profundas na memória social e política brasileira, investigadas oficialmente pela Comissão Nacional da Verdade (2011–2014).',
      'O endividamento externo explosivo e a hiperinflação herdados do regime desencadearam a grave crise econômica da "Década Perdida" (anos 1980), só estabilizada em 1994 com o Plano Real.',
      'O movimento pelas Diretas Já fortaleceu a cultura de mobilização cidadã e o multipartidarismo que estruturam a democracia atual.',
      'A Constituição de 1988 consolidou garantias individuais, criou o SUS, reconheceu o voto dos analfabetos e garantiu direitos originários de povos indígenas e quilombolas.',
      'O debate sobre a Lei da Anistia de 1979 e a justiça de transição (memória, verdade e responsabilização) permanece ativo na jurisprudência brasileira e internacional.',
    ],
    reviewQuestions: [
      {
        question: 'Por que a historiografia contemporânea prefere utilizar a expressão "Ditadura Civil-Militar" em vez de apenas "Ditadura Militar"?',
        answer: 'Porque o golpe de 1964 e a sustentação do regime não foram obra isolada das Forças Armadas: tiveram participação ativa de setores civis organizados, como grandes empresários (IPES/IBAD), políticos conservadores (UDN e parte do PSD), entidades que organizaram a Marcha da Família com Deus pela Liberdade e parte importante da imprensa.',
      },
      {
        question: 'Quais foram as quatro principais medidas do AI-5 (13 de dezembro de 1968) e por que ele é considerado o ponto de maior endurecimento do regime?',
        answer: 'Sem prazo de validade, o AI-5 permitia: (1) fechar o Congresso Nacional e casas legislativas estaduais/municipais; (2) cassar mandatos e direitos políticos sem revisão judicial; (3) impor censura prévia à imprensa e às artes; e (4) suspender o habeas corpus para crimes políticos. Ele eliminou as últimas proteções legais do cidadão contra prisões arbitrárias e tortura.',
      },
      {
        question: 'Por que o período do "Milagre Econômico" (1969–1973) é considerado contraditório do ponto de vista social e econômico?',
        answer: 'Porque, apesar do crescimento médio do PIB próximo a 10% ao ano e de grandes obras de infraestrutura (Itaipu, Ponte Rio-Niterói, Transamazônica), ele se sustentou em arrocho salarial, violenta concentração de renda ("fazer o bolo crescer para depois dividir") e endividamento externo acelerado, que mergulhou o Brasil em crise após o Choque do Petróleo de 1973.',
      },
      {
        question: 'Qual foi o caráter negociado e polêmico da Lei da Anistia de 1979?',
        answer: 'Ela garantiu a libertação da maioria dos presos políticos e o retorno de exilados (atendendo a uma reivindicação histórica da oposição), mas também incluiu os chamados "crimes conexos", estendendo o perdão aos agentes estatais envolvidos em tortura, sequestro e assassinato — configurando uma anistia bilateral ou "autoanistia" do regime.',
      },
      {
        question: 'O que aconteceu com a Emenda Dante de Oliveira (1984) e como se deu, na prática, a transição para o primeiro presidente civil em 1985?',
        answer: 'Mesmo com as gigantescas manifestações das Diretas Já, a Emenda Dante de Oliveira foi derrotada na Câmara em 25/04/1984: obteve 298 votos a favor, mas precisava de 320 (faltaram 22 votos). Assim, a eleição de 1985 ainda ocorreu indiretamente no Colégio Eleitoral, vencida pela Aliança Democrática (Tancredo Neves / José Sarney). Com a doença e morte de Tancredo antes da posse, José Sarney assumiu a presidência em 1985.',
      },
      {
        question: 'Cite pelo menos quatro avanços concretos trazidos pela Constituição Cidadã de 1988 em comparação ao período autoritário.',
        answer: '(1) Artigo 5º garantindo fim da censura prévia, proibição da tortura, habeas corpus e racismo como crime inafiançável e imprescritível; (2) Criação da Seguridade Social e do SUS universal e gratuito; (3) Voto direto e secreto estendido como facultativo aos analfabetos e jovens de 16–17 anos; (4) Reconhecimento dos direitos territoriais de povos indígenas e quilombolas e ampliação de direitos trabalhistas (1/3 de férias, 120 dias de licença-maternidade, greve).',
      },
    ],
  },

  // ===================== 1ª SÉRIE EM =====================
  {
    id: 'em1-hi-antiguidade-feudalismo',
    gradeId: 'em-1',
    subjectId: 'historia',
    title: 'Da Antiguidade Clássica à Formação da Modernidade',
    bnccCodes: ['EM13CHS101', 'EM13CHS102', 'EM13CHS204'],
    estimatedMinutes: 45,
    summary:
      'Análise crítica das noções de cidadania, trabalho e tempo histórico entre Grécia, Roma, África Antiga (Cuxe e Axum), Islã medieval e formação da Europa moderna.',
    context:
      'No Ensino Médio, a BNCC amplia o olhar para além do eurocentrismo: estuda simultaneamente civilizações africanas, islâmicas e pré-colombianas (maias, astecas e incas), comparando suas formas de Estado, ciência e comércio.',
    acts: [
      {
        id: 'em1-hi-1-ato-1',
        label: 'Ato 1',
        period: 'Antiguidade',
        title: 'Tempo Histórico, Fontes e Civilizações Não Europeias',
        paragraphs: [
          'A história não estuda apenas fatos oficiais: analisa múltiplas fontes (documentais, orais, arqueológicas, iconográficas) e questiona visões eurocêntricas. Na África Antiga destacam-se os reinos de Cuxe (Núbia), Axum e os impérios comerciais de Gana, Mali e Songai (como a Universidade de Timbuktu).',
          'Na América pré-colombiana, maias (astronomia e escrita), astecas (engenharia hidráulica em Tenochtitlán) e incas (estradas andinas e quipus) desenvolveram sociedades altamente complexas séculos antes da chegada europeia.',
        ],
        keyPoint:
          'Desconstruir o eurocentrismo significa reconhecer que África, Ásia e América possuíam redes comerciais, ciência e Estados sofisticados antes do século XV.',
        keyFiguresOrConcepts: ['Fontes históricas', 'Império do Mali', 'Astecas, Maias e Incas'],
      },
      {
        id: 'em1-hi-1-ato-2',
        label: 'Ato 2',
        period: 'Séc. VII – XV',
        title: 'Expansão Islâmica, Cruzadas e Crise do Século XIV',
        paragraphs: [
          'O surgimento do Islã no século VII unificou a Península Arábica e promoveu intenso florescimento científico, médico e matemático (álgebra, preservação de textos gregos). As Cruzadas reabriram o comércio mediterrâneo europeu.',
          'No século XIV, a Grande Fome, a Peste Negra (que dizimou cerca de um terço da Europa) e revoltas camponesas aceleraram a crise do feudalismo e abriram espaço à monarquia centralizada.',
        ],
        keyPoint:
          'A preservação do saber grego pelos estudiosos islâmicos foi decisiva para o Renascimento europeu dos séculos XV e XVI.',
        keyFiguresOrConcepts: ['Hégira', 'Ciência islâmica', 'Peste Negra', 'Crise do século XIV'],
      },
    ],
    glossary: [
      { term: 'Eurocentrismo', definition: 'Visão de mundo que coloca a Europa como centro e medida superior da história e da cultura humana.' },
      { term: 'Quipu', definition: 'Sistema inca de cordas coloridas com nós utilizado para registros contábeis, demográficos e administrativos.' },
    ],
    consequences: [
      'Ampliação da leitura crítica de fontes históricas para o ENEM e vestibulares.',
      'Compreensão da interculturalidade na formação do mundo atlântico.',
    ],
    reviewQuestions: [
      {
        question: 'Como os impérios de Gana e Mali contradizem o estereótipo de uma África isolada antes da colonização?',
        answer: 'Eles controlavam sofisticadas rotas comerciais transaarianas de ouro e sal, mantinham grandes cidades como Timbuktu e centros universitários reconhecidos no mundo islâmico.',
      },
    ],
  },

  // ===================== 2ª SÉRIE EM =====================
  {
    id: 'em2-hi-imperio-abolicao',
    gradeId: 'em-2',
    subjectId: 'historia',
    title: 'Brasil Império: Constituição de 1824, Regências e Abolição',
    bnccCodes: ['EM13CHS201', 'EM13CHS401', 'EM13CHS502'],
    estimatedMinutes: 45,
    summary:
      'O Primeiro Reinado e o Poder Moderador, as revoltas regenciais, a economia cafeeira, a Guerra do Paraguai e o longo processo abolicionista culminando na Lei Áurea de 1888.',
    context:
      'Entender o Império brasileiro é essencial para compreender a origem do Estado nacional, a centralização política em torno do imperador e a transição incompleta do trabalho escravizado para o trabalho assalariado.',
    acts: [
      {
        id: 'em2-hi-1-ato-1',
        label: 'Ato 1',
        period: '1822 – 1831',
        title: 'Primeiro Reinado e o Poder Moderador',
        paragraphs: [
          'Em 1824, D. Pedro I outorgou (impôs) a primeira Constituição brasileira, criando um quarto poder exclusivo do imperador — o Poder Moderador — que se sobrepunha ao Executivo, Legislativo e Judiciário. O voto era censitário.',
          'A insatisfação regional gerou a Confederação do Equador (1824). Somada à derrota na Guerra da Cisplatina e à crise sucessória em Portugal, D. Pedro I abdicou em 1831 em favor de seu filho de 5 anos.',
        ],
        keyPoint:
          'A Constituição de 1824 foi OUTORGADA (imposta) e instituiu o Poder Moderador, instrumento jurídico da centralização monárquica.',
        keyFiguresOrConcepts: ['Constituição outorgada', 'Poder Moderador', 'Confederação do Equador'],
      },
      {
        id: 'em2-hi-1-ato-2',
        label: 'Ato 2',
        period: '1831 – 1840',
        title: 'Período Regencial e Revoltas Regionais',
        paragraphs: [
          'Sem imperador maior de idade, o Brasil foi governado por regentes e viveu grande instabilidade: Cabanagem (Pará), Sabinada (Bahia), Balaiada (Maranhão), Revolta dos Malês (salvador, liderada por africanos escravizados muçulmanos) e Revolução Farroupilha (RS/SC).',
          'Temendo a fragmentação territorial, liberais promoveram o Golpe da Maioridade (1840), coroando D. Pedro II aos 14 anos.',
        ],
        keyPoint:
          'Diferencie revoltas populares (Cabanagem, Balaiada, Malês) das revoltas elitistas/separatistas (Farroupilha).',
        keyFiguresOrConcepts: ['Cabanagem', 'Revolta dos Malês', 'Farroupilha', 'Golpe da Maioridade'],
      },
      {
        id: 'em2-hi-1-ato-3',
        label: 'Ato 3',
        period: '1850 – 1889',
        title: 'Café, Leis Abolicionistas e Queda da Monarquia',
        paragraphs: [
          'O café tornou-se o motor econômico do Segundo Reinado. Sob pressão inglesa e resistência negra, foram aprovadas leis graduais: Eusébio de Queirós (1850, fim do tráfico), Ventre Livre (1871), Sexagenários (1885) e, finalmente, a Lei Áurea (13 de maio de 1888) — sem reforma agrária, indenização ou políticas de inserção para a população liberta.',
          'A tríplice crise — questão religiosa (conflito com bispos), questão militar (fortalecimento do Exército após a Guerra do Paraguai) e questão abolicionista (perda de apoio dos fazendeiros) — abriu caminho para a Proclamação da República em 15 de novembro de 1889.',
        ],
        keyPoint:
          'A Lei de Terras (1850) impediu o acesso gratuito à terra por compra/posse, garantindo que ex-escravizados e imigrantes continuassem dependentes dos grandes latifundiários.',
        keyFiguresOrConcepts: ['Lei de Terras (1850)', 'Lei Áurea (1888)', 'Guerra do Paraguai', 'Proclamação da República'],
      },
    ],
    glossary: [
      { term: 'Poder Moderador', definition: 'Quarto poder da Constituição de 1824 que permitia ao imperador dissolver a Câmara e nomear ministros.' },
      { term: 'Lei de Terras (1850)', definition: 'Lei que determinou que terras só poderiam ser adquiridas mediante compra, dificultando o acesso de pobres, imigrantes e libertos.' },
    ],
    consequences: [
      'Abolição formal da escravidão sem reparação social ou acesso à terra, gerando desigualdades históricas.',
      'Implantação da República federalista em 1889.',
    ],
    reviewQuestions: [
      {
        question: 'Qual o significado histórico da Lei de Terras de 1850 no mesmo ano da Lei Eusébio de Queirós?',
        answer: 'Antecipando o fim da escravidão, a elite agrária restringiu o acesso à terra à compra monetária, assegurando mão de obra barata para as lavouras de café.',
      },
    ],
  },

  // ===================== 3ª SÉRIE EM =====================
  {
    id: 'em3-hi-mundo-contemporaneo',
    gradeId: 'em-3',
    subjectId: 'historia',
    title: 'Mundo Contemporâneo, Nova Ordem e Desafios do Século XXI',
    bnccCodes: ['EM13CHS202', 'EM13CHS206', 'EM13CHS603'],
    estimatedMinutes: 45,
    summary:
      'Síntese ENEM: descolonização afro-asiática, queda do bloco soviético, multipolaridade, neoliberalismo, revolução digital e movimentos sociais no Brasil recente.',
    context:
      'Na 3ª série do Ensino Médio, a história integra economia, política e direitos humanos para analisar o mundo pós-1991: crises financeiras globais, migrações, emergência climática e o papel das redes digitais na democracia.',
    acts: [
      {
        id: 'em3-hi-1-ato-1',
        label: 'Ato 1',
        period: '1955 – 1994',
        title: 'Descolonização Afro-Asiática e Fim do Apartheid',
        paragraphs: [
          'Enfraquecidas após a Segunda Guerra, potências europeias enfrentaram lutas anticoloniais em duas vias: negociação pacífica (como na Índia de Mahatma Gandhi) e guerras de libertação armada (Argélia, Angola e Moçambique). A Conferência de Bandung (1955) deu origem ao movimento dos Não Alinhados.',
          'Na África do Sul, o regime oficial de segregação racial (Apartheid) durou até o início dos anos 1990, sendo encerrado sob forte pressão internacional e pela resistência liderada por Nelson Mandela.',
        ],
        keyPoint:
          'A descolonização não apagou fronteiras artificiais traçadas na Conferência de Berlim (1884–1885), originando vários conflitos étnicos e políticos contemporâneos.',
        keyFiguresOrConcepts: ['Conferência de Bandung', 'Mahatma Gandhi', 'Nelson Mandela', 'Apartheid'],
      },
      {
        id: 'em3-hi-1-ato-2',
        label: 'Ato 2',
        period: '1991 – Atualidade',
        title: 'Nova Ordem Mundial, Globalização e Multipolaridade',
        paragraphs: [
          'Com a dissolução da URSS, os EUA despontaram como superpotência militar nos anos 1990, mas a ascensão econômica da China, a consolidação da União Europeia e blocos como os BRICS desenharam uma ordem cada vez mais multipolar.',
          'A terceira e quarta revoluções industriais (informática, internet, inteligência artificial) aceleraram fluxos financeiros e culturais, mas também aprofundaram desigualdades regionais, precarização do trabalho e crises de desinformação.',
        ],
        keyPoint:
          'No ENEM, a globalização aparece como processo paradoxal: integra mercados e comunicação, mas pode ampliar exclusão social e tensões geopolíticas.',
        keyFiguresOrConcepts: ['Multipolaridade', 'Neoliberalismo', 'BRICS', 'Terceira Revolução Industrial'],
      },
    ],
    glossary: [
      { term: 'Apartheid', definition: 'Regime legalizado de segregação racial imposto na África do Sul entre 1948 e o início da década de 1990.' },
      { term: 'Multipolaridade', definition: 'Configuração geopolítica na qual diversos polos de poder econômico e militar compartilham influência global.' },
    ],
    consequences: [
      'Aprofundamento do debate sobre cidadania digital, soberania de dados e transição energética.',
      'Revalorização dos direitos humanos e das pautas de diversidade e memória histórica.',
    ],
    reviewQuestions: [
      {
        question: 'Qual é a diferença entre a ordem mundial da Guerra Fria e a Nova Ordem Mundial pós-1991?',
        answer: 'A Guerra Fria era bipolar (EUA x URSS, disputa ideológica e militar). A Nova Ordem combina hegemonia militar variada com multipolaridade econômica (EUA, China, UE, potências emergentes) e forte interdependência global.',
      },
    ],
  },
];
