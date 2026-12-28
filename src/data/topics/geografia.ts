import type { Topic } from '../../types/curriculum';

export const GEOGRAFIA_TOPICS: Topic[] = [
  {
    id: 'ef6-geo-cartografia-espaco',
    gradeId: 'ef-6',
    subjectId: 'geografia',
    title: 'Orientação, Cartografia e Paisagens Terrestres',
    bnccCodes: ['EF06GE01', 'EF06GE08', 'EF06GE09'],
    estimatedMinutes: 30,
    summary:
      'Conceitos fundamentais da Geografia (paisagem, lugar, território e espaço geográfico), coordenadas geográficas, escalas e fusos horários.',
    context:
      'Ler um mapa corretamente vai muito além de decorar capitais: significa interpretar escalas, projeções, altitudes e a relação dinâmica entre sociedade e natureza.',
    acts: [
      {
        id: 'ef6-geo-1-ato-1',
        label: 'Ato 1',
        title: 'Paisagem Natural, Paisagem Cultural e Lugar',
        paragraphs: [
          'Paisagem é tudo aquilo que a visão e os demais sentidos alcançam em determinado instante. Pode ser predominantemente natural (florestas, montanhas, rios) ou humanizada/cultural (cidades, pontes, lavouras).',
          'Já o conceito de "lugar" envolve vínculo afetivo e experiência cotidiana (sua casa, escola, bairro), enquanto o "espaço geográfico" é o resultado histórico da transformação da natureza pelo trabalho humano.',
        ],
        keyPoint:
          'Toda paisagem que passou por intervenção humana (mesmo uma plantação rural ou trilha) é considerada uma paisagem cultural ou modificada.',
        keyFiguresOrConcepts: ['Paisagem', 'Lugar', 'Espaço geográfico', 'Território'],
      },
      {
        id: 'ef6-geo-1-ato-2',
        label: 'Ato 2',
        title: 'Coordenadas Geográficas, Escala e Projeções',
        paragraphs: [
          'Latitude (0° a 90° Norte/Sul a partir da Linha do Equador) e Longitude (0° a 180° Leste/Oeste a partir de Greenwich) formam uma rede precisa para localizar qualquer ponto do planeta.',
          'A escala cartográfica indica quantas vezes a realidade foi reduzida: quanto maior o denominador (ex.: 1:1.000.000), menor o nível de detalhe e maior a área representada.',
        ],
        keyPoint:
          'Escala grande (ex.: 1:10.000) mostra MAIS detalhes de uma área menor; escala pequena (ex.: 1:50.000.000) mostra MENOS detalhes de uma área imensa.',
        keyFiguresOrConcepts: ['Latitude e Longitude', 'Escala numérica e gráfica', 'Meridiano de Greenwich'],
      },
    ],
    glossary: [
      { term: 'Rosa dos Ventos', definition: 'Representação dos pontos cardeais (N, S, L, O) e colaterais (NE, NO, SE, SO) para orientação no espaço.' },
      { term: 'Escala Cartográfica', definition: 'Razão matemática entre a distância medida no mapa e a distância real no terreno.' },
    ],
    consequences: [
      'Autonomia para interpretar mapas temáticos, plantas urbanas e aplicativos de navegação por GPS.',
    ],
    reviewQuestions: [
      {
        question: 'Qual escala mostra mais detalhes de um bairro: 1:5.000 ou 1:500.000?',
        answer: 'A escala 1:5.000, pois reduz a realidade menos vezes (cada 1 cm no mapa equivale a apenas 50 metros reais, contra 5 km na outra).',
      },
    ],
  },
  {
    id: 'ef7-geo-brasil-regioes-biomas',
    gradeId: 'ef-7',
    subjectId: 'geografia',
    title: 'Território Brasileiro, Biomas e Regionalização',
    bnccCodes: ['EF07GE01', 'EF07GE09', 'EF07GE11'],
    estimatedMinutes: 55,
    summary:
      'Formação territorial do Brasil, comparação entre as três principais regionalizações (IBGE, Complexos Regionais de Geiger e Quatro Brasis de Milton Santos) e estudo detalhado dos seis grandes biomas brasileiros.',
    context:
      'Com 8,5 milhões de km², o Brasil abriga cerca de 20% da biodiversidade conhecida do planeta e profundos contrastes socioeconômicos e climáticos. Entender como o território é regionalizado e como funcionam os biomas é essencial tanto no 7º ano quanto em questões interdisciplinares de Geografia e Biologia no ENEM.',
    acts: [
      {
        id: 'ef7-geo-1-ato-1',
        label: 'Ato 1',
        title: 'As Três Regionalizações do Brasil: IBGE, Geiger e Milton Santos',
        subtitle: 'Por que existem mapas diferentes dividindo o mesmo país?',
        paragraphs: [
          'A regionalização oficial do **IBGE (Instituto Brasileiro de Geografia e Estatística)**, consolidada na versão atual após a Constituição de 1988, divide o Brasil em **5 macrorregiões** respeitando rigorosamente os limites estaduais: **Norte, Nordeste, Centro-Oeste, Sudeste e Sul**. Ela combina critérios naturais, sociais e econômicos e é usada para estatísticas oficiais e políticas públicas.',
          'Em 1967, o geógrafo **Pedro Pinchas Geiger** propôs os **3 Complexos Regionais Geoeconômicos**: **Amazônia, Nordeste e Centro-Sul**. O critério principal é o processo histórico-econômico de ocupação e industrialização — por isso, **não obedece exatamente às divisas estaduais**: o norte de Minas Gerais integra o Nordeste (por causa da seca e da semelhança socioeconômica), enquanto o oeste do Maranhão e o norte do Mato Grosso integram a Amazônia.',
          'Mais recentemente, **Milton Santos e Maria Laura Silveira** propuseram a regionalização dos **"Quatro Brasis"**: **Região Concentrada** (Sul + Sudeste, onde se concentram indústrias, finanças, universidades e infraestrutura de transporte/comunicação), **Centro-Oeste** (expansão do agronegócio moderno), **Nordeste** (ocupação antiga, fortes contrastes e crescimento recente de energias renováveis) e **Amazônia** (baixa densidade demográfica e grandes desafios ambientais e de infraestrutura).',
        ],
        keyPoint:
          'Regra de ouro para provas: **IBGE** = 5 regiões e **respeita fronteiras estaduais**. **Geiger** = 3 complexos e **corta estados**. **Milton Santos** = 4 regiões baseadas no meio técnico-científico-informacional (**Região Concentrada** = Sul + Sudeste).',
        keyFiguresOrConcepts: ['IBGE (5 regiões)', 'Geiger (3 complexos)', 'Quatro Brasis (Milton Santos)', 'Amazônia Legal'],
      },
      {
        id: 'ef7-geo-1-ato-2',
        label: 'Ato 2',
        title: 'Florestas e Savanas: Amazônia, Mata Atlântica e Cerrado',
        subtitle: 'Clima, vegetação, importância hídrica e principais ameaças',
        paragraphs: [
          '**Amazônia:** maior bioma brasileiro (~49% do território). Possui clima **equatorial úmido** (quente e chuvoso o ano todo), vegetação florestal densa, heterogênea e latifoliada (folhas largas), dividida em mata de igapó (sempre alagada), várzea (alagada nas cheias) e terra firme. Graças à imensa evapotranspiração das árvores, gera os **"rios voadores"** — massas de umidade que levam chuvas ao Centro-Oeste, Sudeste e Sul. Principais ameaças: desmatamento ilegal, queimadas, grilagem, garimpo ilegal e avanço da agropecuária sem controle.',
          '**Mata Atlântica:** floresta tropical litorânea que originalmente se estendia do Rio Grande do Norte ao Rio Grande do Sul. Por concentrar a maior parte da população, das grandes cidades e dos ciclos históricos (pau-brasil, açúcar, café, industrialização), hoje restam menos de 13% de sua cobertura original em fragmentos preservados. É um **hotspot mundial de biodiversidade** e protege encostas íngremes contra deslizamentos e nascentes que abastecem grandes metrópoles.',
          '**Cerrado:** segundo maior bioma do país (~23%), com clima **tropical típico** (duas estações bem definidas: verão chuvoso e inverno seco). Apresenta árvores de troncos retorcidos, casca grossa (adaptação ao fogo natural) e raízes muito profundas para buscar água no lençol freático. É chamado de **"berço das águas"** ou **"caixa d’água do Brasil"** por abrigar nascentes de três grandes bacias hidrográficas (São Francisco, Tocantins-Araguaia e Paraná/Prata). É o bioma com maior perda absoluta de vegetação nativa pela expansão da soja, milho e pastagens.',
        ],
        keyPoint:
          'Lembre das funções estratégicas: **Amazônia** = rios voadores e clima continental; **Cerrado** = caixa d’água / raízes profundas e solo ácido corrigido por **calagem**; **Mata Atlântica** = hotspot mais devastado pela urbanização histórica.',
        keyFiguresOrConcepts: ['Rios voadores', 'Igapó, várzea e terra firme', 'Cerrado (berço das águas)', 'Hotspot de biodiversidade'],
      },
      {
        id: 'ef7-geo-1-ato-3',
        label: 'Ato 3',
        title: 'Biomas Únicos e Sazonalidade: Caatinga, Pantanal e Pampa',
        subtitle: 'Adaptações extremas ao semiárido, às cheias e aos campos frios',
        paragraphs: [
          '**Caatinga:** é o **único bioma exclusivamente brasileiro** (~10% do território), presente no interior do Nordeste e norte de MG. Possui clima **semiárido**, com chuvas escassas e irregulares e solos geralmente rasos e pedregosos. Sua vegetação é **xerófila** (adaptada à seca): cactos como mandacaru e xique-xique (espinhos reduzem perda de água) e árvores caducifólias (perdem as folhas na seca). Apesar do estereótipo de "deserto pobre", possui altíssima biodiversidade endêmica. Principal ameaça: desmatamento para lenha e sobrepastoreio, levando à **desertificação**.',
          '**Pantanal:** menor bioma em área (~1,8%), localizado em Mato Grosso e Mato Grosso do Sul, mas é a **maior planície alagável continental do mundo**. Funciona como uma gigantesca esponja natural regulada pelo regime de cheias e vazantes do rio Paraguai e seus afluentes, concentrando imensa variedade de aves, peixes, jacarés, onças-pintadas e araras-azuis. Principais ameaças: queimadas severas agravadas por secas prolongadas, assoreamento de rios originados nas nascentes do Cerrado e avanço do agronegócio nas bordas da bacia.',
          '**Pampa (Campos Sulinos):** localizado exclusivamente no Rio Grande do Sul (~2%), caracterizado por relevo suavemente ondulado ("coxilhas"), clima **subtropical** (quatro estações bem definidas e inverno frio com geadas) e vegetação campestre formada por gramíneas e arbustos. É historicamente ligado à pecuária extensiva gaúcha e vem sofrendo retração devido à substituição dos campos nativos por monoculturas (soja, arroz, silvicultura de eucalipto e pinus) e risco de **arenização** em solos arenosos.',
        ],
        keyPoint:
          'Diferença clássica em prova: **Desertificação** ocorre em clima **semiárido** (como na Caatinga). **Arenização** ocorre em clima **úmido** sobre solos arenosos degradados (como no sudoeste do Pampa gaúcho)!',
        keyFiguresOrConcepts: ['Caatinga (exclusivamente brasileira)', 'Vegetação xerófila', 'Pantanal (planície alagável)', 'Desertificação vs. Arenização'],
      },
    ],
    glossary: [
      { term: 'Rios Voadores', definition: 'Correntes aéreas de vapor de água geradas pela evapotranspiração da Floresta Amazônica que levam chuvas ao Centro-Oeste, Sudeste e Sul.' },
      { term: 'Hotspot', definition: 'Bioma com altíssima riqueza de espécies endêmicas (exclusivas) que já perdeu mais de 70% de sua vegetação original.' },
      { term: 'Calagem', definition: 'Técnica agrícola de aplicar calcário ao solo naturalmente ácido do Cerrado para corrigir o pH e permitir o cultivo de grãos.' },
      { term: 'Vegetação Xerófila', definition: 'Plantas adaptadas a ambientes secos (ex.: cactos), capazes de armazenar água e reduzir a transpiração através de espinhos.' },
    ],
    consequences: [
      'A destruição do Cerrado e da Amazônia compromete diretamente o abastecimento hídrico, a geração hidrelétrica e a agricultura do Centro-Sul do Brasil.',
      'Políticas de conservação exigem conciliar proteção ambiental, direitos de povos originários e desenvolvimento econômico sustentável.',
    ],
    reviewQuestions: [
      {
        question: 'Qual é a diferença principal entre a regionalização do IBGE, a de Pedro Geiger e a de Milton Santos?',
        answer: 'O IBGE divide o país em 5 regiões respeitando rigorosamente os limites estaduais. Geiger cria 3 complexos geoeconômicos (Amazônia, Nordeste, Centro-Sul) com critérios histórico-econômicos que podem cortar estados. Milton Santos propõe os "Quatro Brasis" destacando a Região Concentrada (Sul + Sudeste) pela maior densidade técnica, científica e informacional.',
      },
      {
        question: 'Por que o Cerrado é conhecido como "caixa d’água do Brasil" e quais são as adaptações de sua vegetação?',
        answer: 'Porque suas chapadas e solos permeáveis abastecem nascentes de importantes bacias hidrográficas (São Francisco, Tocantins e Paraná). Suas árvores apresentam casca grossa (proteção contra queimadas naturais), galhos retorcidos e raízes profundas que alcançam a água no lençol freático durante a estação seca.',
      },
      {
        question: 'Diferencie desertificação e arenização indicando os biomas brasileiros mais associados a cada processo.',
        answer: 'Desertificação é a degradação severa do solo em regiões de clima árido ou semiárido (como na Caatinga). Arenização é a formação de bancos de areia em regiões de clima úmido com solos arenosos frágeis submetidos a manejo inadequado (como ocorre no Pampa gaúcho).',
      },
    ],
  },
  {
    id: 'ef8-geo-america-africa',
    gradeId: 'ef-8',
    subjectId: 'geografia',
    title: 'América Latina, África e Divisão Internacional do Trabalho',
    bnccCodes: ['EF08GE05', 'EF08GE19', 'EF08GE20'],
    estimatedMinutes: 35,
    summary:
      'Heranças coloniais, contrastes socioeconômicos entre América Anglo-Saxônica e Latina, diversidade africana e papel dos países emergentes na economia global.',
    context:
      'América Latina e África compartilham trajetórias marcadas pela colonização de exploração e pela exportação de matérias-primas, mas também abrigam imensa riqueza cultural, demográfica e inovação urbana.',
    acts: [
      {
        id: 'ef8-geo-1-ato-1',
        label: 'Ato 1',
        title: 'América Latina e América Anglo-Saxônica',
        paragraphs: [
          'A divisão histórico-cultural separa a América Anglo-Saxônica (EUA e Canadá, marcada por colonização de povoamento em grande parte) da América Latina (países de línguas latinas como português, espanhol e francês, marcados por colonização de exploração).',
          'Na Divisão Internacional do Trabalho (DIT), muitos países latino-americanos ainda dependem da exportação de commodities agrícolas e minerais, ficando mais vulneráveis às oscilações dos preços internacionais.',
        ],
        keyPoint:
          'Commodities têm menor valor agregado do que produtos industrializados de alta tecnologia — o que gera desigualdade nas trocas comerciais.',
        keyFiguresOrConcepts: ['DIT', 'Commodities', 'Mercosul', 'Urbanização acelerada'],
      },
      {
        id: 'ef8-geo-1-ato-2',
        label: 'Ato 2',
        title: 'África: Diversidade Natural, Demografia e Partilha Colonial',
        paragraphs: [
          'A África não é um país, mas um continente com 54 países, centenas de línguas e paisagens variadas (do Deserto do Saara às savanas e florestas tropicais do Congo).',
          'A Conferência de Berlim (1884–1885) impôs fronteiras artificiais sem respeitar etnias e reinos locais, gerando instabilidades pós-independência que ainda convivem com grande crescimento urbano e potencial econômico contemporâneo.',
        ],
        keyPoint:
          'A divisão clássica divide o continente em África do Norte (Saara, cultura árabe-islâmica) e África Subsaariana (abaixo do deserto, imensa diversidade étnica).',
        keyFiguresOrConcepts: ['Conferência de Berlim', 'África Subsaariana', 'Fronteiras artificiais'],
      },
    ],
    glossary: [
      { term: 'DIT', definition: 'Divisão Internacional do Trabalho: especialização produtiva histórica dos países no comércio mundial.' },
    ],
    consequences: [
      'Leitura crítica dos blocos econômicos e da soberania alimentar na América Latina e na África.',
    ],
    reviewQuestions: [
      {
        question: 'Como a Conferência de Berlim afetou a geopolítica africana atual?',
        answer: 'Ao desenhar fronteiras retas para atender interesses europeus, separou povos irmãos e agrupou grupos rivais no mesmo país, provocando tensões territoriais e políticas após as independências.',
      },
    ],
  },
  {
    id: 'ef9-geo-globalizacao-europa-asia',
    gradeId: 'ef-9',
    subjectId: 'geografia',
    title: 'Globalização, Europa, Ásia e Transição Energética',
    bnccCodes: ['EF09GE02', 'EF09GE05', 'EF09GE18'],
    estimatedMinutes: 38,
    summary:
      'Integração das cadeias produtivas globais, União Europeia, ascensão da China e da Índia, fontes renováveis e emergência climática.',
    context:
      'O smartphone no seu bolso combina minerais da América do Sul e África, chips projetados nos EUA ou Europa e montagem na Ásia. Entender a globalização é entender essa rede planetária.',
    acts: [
      {
        id: 'ef9-geo-1-ato-1',
        label: 'Ato 1',
        title: 'Redes Globais, Empresas Transnacionais e Fluxos',
        paragraphs: [
          'A globalização apoia-se no meio técnico-científico-informacional (Milton Santos): satélites, cabos submarinos de fibra óptica, contêineres e finanças em tempo real reduzem distâncias relativas.',
          'Entretanto, essa integração é desigual: enquanto capitais e mercadorias circulam livremente, trabalhadores migrantes frequentemente enfrentam barreiras rígidas e xenofobia.',
        ],
        keyPoint:
          'Milton Santos alerta para a diferença entre globalização como fábula, perversidade e possibilidade de integração mais justa.',
        keyFiguresOrConcepts: ['Milton Santos', 'Transnacionais', 'Meio técnico-científico-informacional'],
      },
      {
        id: 'ef9-geo-1-ato-2',
        label: 'Ato 2',
        title: 'Matriz Energética e Sustentabilidade Global',
        paragraphs: [
          'Combustíveis fósseis (petróleo, carvão, gás natural) respondem por grande parte das emissões de gases de efeito estufa. A transição energética amplia fontes renováveis como solar, eólica, hidrelétrica e biocombustíveis.',
          'O Brasil destaca-se por uma matriz elétrica majoritariamente renovável (especialmente hidrelétrica, eólica e solar), embora enfrente desafios no desmatamento e no setor de transportes.',
        ],
        keyPoint:
          'Atenção à diferença: matriz ENERGÉTICA (toda energia, incluindo combustíveis de transporte) vs. matriz ELÉTRICA (apenas geração de eletricidade).',
        keyFiguresOrConcepts: ['Fontes renováveis', 'Efeito estufa', 'Acordo de Paris'],
      },
    ],
    glossary: [
      { term: 'Efeito Estufa', definition: 'Fenômeno natural que mantém a Terra aquecida; é intensificado pela emissão humana de CO₂ e metano, gerando o aquecimento global.' },
    ],
    consequences: [
      'Preparação sólida para interpretar gráficos energéticos, migrações e tratados climáticos.',
    ],
    reviewQuestions: [
      {
        question: 'Qual é a diferença entre matriz energética e matriz elétrica?',
        answer: 'Matriz energética soma todas as fontes de energia de um país (transportes, indústria, eletricidade); matriz elétrica refere-se apenas às fontes usadas para gerar energia elétrica.',
      },
    ],
  },
  {
    id: 'em1-geo-geologia-clima',
    gradeId: 'em-1',
    subjectId: 'geografia',
    title: 'Dinâmica Interna da Terra, Relevo e Climatologia',
    bnccCodes: ['EM13CHS103', 'EM13CHS301'],
    estimatedMinutes: 40,
    summary:
      'Tectônica de placas, agentes internos e externos do relevo, circulação atmosférica, fatores climáticos e fenômenos como El Niño e La Niña.',
    context:
      'Da formação dos Andes às chuvas torrenciais no verão brasileiro, a geografia física explica os processos naturais e sua interação com o risco urbano.',
    acts: [
      {
        id: 'em1-geo-1-ato-1',
        label: 'Ato 1',
        title: 'Placas Tectônicas e Modelagem do Relevo',
        paragraphs: [
          'Os agentes endógenos (internos) constroem grandes formas do relevo: dobramentos modernos (Andes, Himalaia), terremotos e vulcanismo nas bordas de placas divergentes, convergentes e transformantes.',
          'Os agentes exógenos (externos) esculpem e desgastam o relevo via intemperismo (físico, químico e biológico) e erosão (chuvas, rios, ventos e geleiras).',
        ],
        keyPoint:
          'O Brasil está no interior estável da Placa Sul-Americana — por isso possui relevo antigo e desgastado, sem grandes terremotos frequentes ou vulcões ativos.',
        keyFiguresOrConcepts: ['Tectônica de placas', 'Intemperismo', 'Erosão', 'Escudos cristalinos'],
      },
      {
        id: 'em1-geo-1-ato-2',
        label: 'Ato 2',
        title: 'Fatores Climáticos, Massas de Ar e El Niño',
        paragraphs: [
          'Enquanto o tempo atmosférico é o estado momentâneo da atmosfera, o clima é o comportamento médio observado por pelo menos 30 anos. Ele varia conforme latitude, altitude, maritimidade, continentalidade, correntes marítimas e relevo.',
          'O fenômeno El Niño (aquecimento anormal do Oceano Pacífico Equatorial) altera o regime de chuvas no Brasil: tende a aumentar chuvas no Sul e intensificar secas no Norte e Nordeste.',
        ],
        keyPoint:
          'Lembre: altitude e latitude reduzem a temperatura média; maritimidade reduz a amplitude térmica (diferença entre máxima e mínima).',
        keyFiguresOrConcepts: ['Tempo vs. Clima', 'El Niño / La Niña', 'Amplitude térmica', 'Ilhas de calor'],
      },
    ],
    glossary: [
      { term: 'Ilha de Calor', definition: 'Fenômeno urbano em que o centro asfaltado e verticalizado registra temperaturas mais altas que áreas arborizadas ao redor.' },
    ],
    consequences: [
      'Capacidade de relacionar mudanças climáticas, desastres naturais e planejamento urbano.',
    ],
    reviewQuestions: [
      {
        question: 'Por que o Brasil não registra terremotos de altíssima magnitude com a mesma frequência que Chile ou Japão?',
        answer: 'Porque o território brasileiro localiza-se na porção central da Placa Sul-Americana, distante das bordas de contato tectônico onde se concentra a energia sísmica.',
      },
    ],
  },
  {
    id: 'em2-geo-demografia-urbanizacao',
    gradeId: 'em-2',
    subjectId: 'geografia',
    title: 'Demografia, Urbanização Brasileira e Questão Agrária',
    bnccCodes: ['EM13CHS201', 'EM13CHS302'],
    estimatedMinutes: 38,
    summary:
      'Pirâmides etárias, transição demográfica, metropolização, gentrificação, êxodo rural, agronegócio e agricultura familiar.',
    context:
      'O Brasil envelhece rapidamente enquanto suas cidades concentram mais de 85% da população. Essas transformações impactam previdência, mobilidade, moradia e produção de alimentos.',
    acts: [
      {
        id: 'em2-geo-1-ato-1',
        label: 'Ato 1',
        title: 'Transição Demográfica e Pirâmides Etárias',
        paragraphs: [
          'Com o avanço do saneamento, vacinas e urbanização, primeiro caem as taxas de mortalidade e depois as de natalidade. A base da pirâmide etária se estreita e o topo se alarga, indicando envelhecimento populacional.',
          'O Brasil atravessa o fim do bônus demográfico (período com grande proporção de população em idade ativa), o que exige investimentos em educação, emprego produtivo e adaptação do sistema previdenciário.',
        ],
        keyPoint:
          'Pirâmide larga na base = país jovem com alta natalidade; pirâmide estreita na base e larga no topo = país envelhecido.',
        keyFiguresOrConcepts: ['Transição demográfica', 'Bônus demográfico', 'Expectativa de vida'],
      },
      {
        id: 'em2-geo-1-ato-2',
        label: 'Ato 2',
        title: 'Urbanização Acelerada e Agricultura no Brasil',
        paragraphs: [
          'Entre 1950 e 1980, o êxodo rural impulsionado pela mecanização do campo e pela industrialização urbana criou grandes metrópoles de forma rápida e desigual, gerando déficits habitacionais e periferização.',
          'No campo convivem o agronegócio (grande escala, voltado majoritariamente à exportação de soja, milho e carne) e a agricultura familiar (responsável por parcela decisiva dos alimentos que abastecem a mesa brasileira).',
        ],
        keyPoint:
          'Gentrificação ocorre quando áreas urbanas degradadas passam por valorização imobiliária, expulsando antigos moradores de baixa renda.',
        keyFiguresOrConcepts: ['Gentrificação', 'Conurbação', 'Êxodo rural', 'Agronegócio vs. Agricultura familiar'],
      },
    ],
    glossary: [
      { term: 'Conurbação', definition: 'União física das manchas urbanas de duas ou mais cidades vizinhas devido ao crescimento contínuo.' },
    ],
    consequences: [
      'Compreensão direta dos problemas de mobilidade, habitação e sustentabilidade alimentar no Brasil.',
    ],
    reviewQuestions: [
      {
        question: 'O que caracteriza o processo de gentrificação em uma cidade?',
        answer: 'A requalificação e valorização imobiliária de um bairro popular ou histórico que eleva o custo de vida e acaba substituindo moradores de menor renda por grupos mais ricos.',
      },
    ],
  },
  {
    id: 'em3-geo-geopolitica-enem',
    gradeId: 'em-3',
    subjectId: 'geografia',
    title: 'Geopolítica Contemporânea, Conflitos e Fluxos Migratórios',
    bnccCodes: ['EM13CHS202', 'EM13CHS205', 'EM13CHS604'],
    estimatedMinutes: 40,
    summary:
      'Revisão estratégica para o ENEM: disputas no Oriente Médio, tensões no Leste Europeu e Indo-Pacífico, crise dos refugiados e soberania amazônica.',
    context:
      'A geopolítica atual envolve recursos estratégicos (água, petróleo, lítio, semicondutores), corredores logísticos marítimos e disputas narrativas globais.',
    acts: [
      {
        id: 'em3-geo-1-ato-1',
        label: 'Ato 1',
        title: 'Hotspots Geopolíticos e Recursos Estratégicos',
        paragraphs: [
          'Regiões como o Oriente Médio (petróleo, rotas de Suez e Ormuz, questão Israel–Palestina), o Leste Europeu (expansão da OTAN e segurança energética) e o Mar da China Meridional concentram disputas por território, energia e comércio.',
          'Na transição energética global, minerais críticos como lítio, cobalto e terras raras ganham peso estratégico semelhante ao do petróleo no século XX.',
        ],
        keyPoint:
          'Conflitos atuais raramente têm uma causa única: misturam história territorial, identidade étnico-religiosa, segurança militar e interesses econômicos.',
        keyFiguresOrConcepts: ['Estreito de Ormuz', 'Terras raras e lítio', 'Geopolítica energética'],
      },
      {
        id: 'em3-geo-1-ato-2',
        label: 'Ato 2',
        title: 'Refugiados, Migrações Climáticas e Amazônia',
        paragraphs: [
          'Guerras, perseguições políticas, crises econômicas e eventos climáticos extremos multiplicaram o número de deslocados forçados no mundo. A proteção ao refugiado é prevista em tratados internacionais como a Convenção de 1951.',
          'A Amazônia integra debates globais de bioeconomia, regulação climática e soberania nacional, exigindo combate ao desmatamento ilegal aliado ao desenvolvimento sustentável dos povos locais.',
        ],
        keyPoint:
          'Diferencie migrante econômico (busca melhores condições de trabalho) de refugiado (foge de fundado temor de perseguição, guerra ou grave violação de direitos).',
        keyFiguresOrConcepts: ['Refugiados', 'ACNUR', 'Bioeconomia amazônica'],
      },
    ],
    glossary: [
      { term: 'Bioeconomia', definition: 'Modelo econômico que utiliza recursos biológicos de forma sustentável, gerando renda com a floresta em pé.' },
    ],
    consequences: [
      'Visão integrada entre espaço geográfico, economia verde e direitos humanos.',
    ],
    reviewQuestions: [
      {
        question: 'Qual é a diferença jurídica entre imigrante e refugiado?',
        answer: 'Imigrantes geralmente se deslocam voluntariamente por razões econômicas ou familiares; refugiados deixam seu país forçados por guerra, perseguição ou violação grave de direitos humanos.',
      },
    ],
  },
];
