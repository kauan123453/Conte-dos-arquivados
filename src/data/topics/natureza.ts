import { SCIENCE_NATURE_IMAGE } from '../structure';
import type { Topic } from '../../types/curriculum';

export const NATUREZA_TOPICS: Topic[] = [
  // ===================== CIÊNCIAS (6º–9º) =====================
  {
    id: 'ef6-ci-celula-terra',
    gradeId: 'ef-6',
    subjectId: 'ciencias',
    title: 'A Célula, Misturas e Camadas da Terra',
    bnccCodes: ['EF06CI01', 'EF06CI05', 'EF06CI11'],
    estimatedMinutes: 35,
    bannerImage: SCIENCE_NATURE_IMAGE,
    bannerCaption:
      'Prancha científica: padrões de nervura foliar, curvas topográficas, orbitais atômicos e redes cristalinas.',
    summary:
      'Os blocos fundamentais da vida (células e tecidos), separação de misturas homogêneas e heterogêneas e a estrutura interna do planeta Terra.',
    context:
      'Aprender Ciências no 6º ano conecta o microscópico (a célula invisível a olho nu) ao macroscópico (as camadas da crosta, manto e núcleo do planeta).',
    acts: [
      {
        id: 'ef6-ci-1-ato-1',
        label: 'Ato 1',
        title: 'A Célula como Unidade da Vida',
        paragraphs: [
          'Todos os seres vivos são formados por células (unicelulares como bactérias ou pluricelulares como plantas e animais). As três estruturas básicas são membrana plasmática (controla entradas e saídas), citoplasma e material genético (DNA).',
          'Células procariontes não possuem núcleo organizado (bactérias). Células eucariontes guardam o DNA dentro de um núcleo envolvido por membrana (animais, plantas, fungos e protozoários). Células vegetais possuem ainda parede celular e cloroplastos para fotossíntese.',
        ],
        keyPoint:
          'Organização biológica: Célula → Tecido → Órgão → Sistema → Organismo.',
        keyFiguresOrConcepts: ['Procarionte vs. Eucarionte', 'Cloroplasto', 'Membrana plasmática'],
      },
      {
        id: 'ef6-ci-1-ato-2',
        label: 'Ato 2',
        title: 'Misturas e Métodos de Separação',
        paragraphs: [
          'Misturas homogêneas apresentam apenas uma fase visível (água com sal dissolvido, ar atmosférico). Misturas heterogêneas apresentam duas ou mais fases (água e óleo, areia e água).',
          'Principais técnicas: filtração (sólido + líquido heterogêneo), decantação (diferença de densidade), destilação simples (sólido dissolvido em líquido) e destilação fracionada (líquidos com pontos de ebulição diferentes, como o petróleo).',
        ],
        keyPoint:
          'Se houver apenas 1 fase visual (mesmo sendo vários componentes), a mistura é homogênea (solução).',
        keyFiguresOrConcepts: ['Filtração', 'Decantação', 'Destilação'],
      },
    ],
    glossary: [
      { term: 'Cloroplasto', definition: 'Organela exclusiva de células vegetais e algas responsável pela fotossíntese.' },
    ],
    consequences: ['Base para compreender Biologia, Química e Geologia nos anos seguintes.'],
    reviewQuestions: [
      {
        question: 'Qual é a principal diferença entre uma célula procarionte e uma eucarionte?',
        answer: 'A procarionte não possui carioteca (membrana nuclear), deixando o DNA disperso no citoplasma; a eucarionte possui núcleo delimitado por membrana.',
      },
    ],
  },
  {
    id: 'ef7-ci-maquinas-ecossistemas',
    gradeId: 'ef-7',
    subjectId: 'ciencias',
    title: 'Calor, Máquinas Simples e Ecossistemas Brasileiros',
    bnccCodes: ['EF07CI01', 'EF07CI02', 'EF07CI07'],
    estimatedMinutes: 35,
    summary:
      'Formas de propagação do calor (condução, convecção e irradiação), equilíbrio termodinâmico e cadeias ecológicas.',
    context:
      'Entender como o calor se propaga ajuda desde escolher uma garrafa térmica até compreender o aquecimento da atmosfera e o efeito estufa.',
    acts: [
      {
        id: 'ef7-ci-1-ato-1',
        label: 'Ato 1',
        title: 'Condução, Convecção e Irradiação',
        paragraphs: [
          'Temperatura mede a agitação média das partículas; calor é energia térmica em trânsito (sempre do corpo mais quente para o mais frio). A condução ocorre principalmente em sólidos (colher metálica aquecendo na panela).',
          'A convecção ocorre em fluidos (líquidos e gases) pela diferença de densidade (ar frio desce, ar quente sobe). A irradiação ocorre por ondas eletromagnéticas mesmo no vácuo (como a luz do Sol chegando à Terra).',
        ],
        keyPoint:
          'Apenas a IRRADIAÇÃO se propaga no vácuo — condução e convecção precisam de matéria.',
        keyFiguresOrConcepts: ['Calor vs. Temperatura', 'Condução', 'Convecção', 'Irradiação'],
      },
    ],
    glossary: [
      { term: 'Isolante Térmico', definition: 'Material que dificulta a passagem de calor, como madeira, isopor, lã e o próprio ar parado.' },
    ],
    consequences: ['Compreensão prática de máquinas térmicas, conservação energética e clima.'],
    reviewQuestions: [
      {
        question: 'Por que o congelador da geladeira geralmente fica na parte superior?',
        answer: 'Por causa da convecção: o ar resfriado fica mais denso e desce, enquanto o ar menos denso e mais quente sobe para ser resfriado.',
      },
    ],
  },
  {
    id: 'ef8-ci-energia-eletricidade',
    gradeId: 'ef-8',
    subjectId: 'ciencias',
    title: 'Fontes de Energia, Circuitos Elétricos e Reprodução',
    bnccCodes: ['EF08CI01', 'EF08CI02', 'EF08CI08'],
    estimatedMinutes: 35,
    summary:
      'Transformações de energia, consumo elétrico residencial (kWh), circuitos em série e paralelo e saúde reprodutiva.',
    context:
      'Calcular quanto um chuveiro gasta na conta de luz e entender o papel dos métodos contraceptivos são conhecimentos científicos diretos para a vida cidadã.',
    acts: [
      {
        id: 'ef8-ci-1-ato-1',
        label: 'Ato 1',
        title: 'Energia Elétrica e Circuitos Residenciais',
        paragraphs: [
          'Na física, energia não se cria nem se destrói: se transforma (energia elétrica em térmica no chuveiro, em luminosa na lâmpada LED, em cinética no ventilador). O consumo em kWh é calculado multiplicando potência (kW) pelo tempo de uso (h).',
          'Em residências, os aparelhos são ligados em paralelo para receberem a mesma tensão elétrica e funcionarem de forma independente.',
        ],
        keyPoint:
          'Consumo (kWh) = Potência (kW) × Tempo (h). Aparelhos que produzem calor (chuveiro, ferro, secador) são os maiores vilões da conta de luz.',
        keyFiguresOrConcepts: ['kWh', 'Circuito em paralelo', 'Conservação de energia'],
      },
    ],
    glossary: [
      { term: 'Potência Elétrica', definition: 'Rapidez com que um aparelho transforma energia elétrica em outra forma de energia; medida em watts (W).' },
    ],
    consequences: ['Uso consciente de energia e leitura crítica de contas e eletrodomésticos.'],
    reviewQuestions: [
      {
        question: 'Um aparelho de 2.000 W (2 kW) ligado por 3 horas consome quantos kWh?',
        answer: 'Consome 2 kW × 3 h = 6 kWh.',
      },
    ],
  },
  {
    id: 'ef9-ci-atomo-genetica',
    gradeId: 'ef-9',
    subjectId: 'ciencias',
    title: 'Estrutura da Matéria, Genética e Evolução',
    bnccCodes: ['EF09CI03', 'EF09CI09', 'EF09CI10'],
    estimatedMinutes: 55,
    summary:
      'Evolução completa dos modelos atômicos (Dalton, Thomson, Rutherford e Bohr), partículas subatômicas, Leis de Mendel com cruzamento genético e comparação entre Lamarck, Darwin e a teoria sintética da evolução.',
    context:
      'O 9º ano serve de ponte direta para Física, Química e Biologia do Ensino Médio. Dominar a estrutura do átomo, os princípios básicos da hereditariedade e o mecanismo real da seleção natural elimina os erros conceituais mais frequentes em provas.',
    acts: [
      {
        id: 'ef9-ci-1-ato-1',
        label: 'Ato 1',
        title: 'Evolução dos Modelos Atômicos: Dalton, Thomson, Rutherford e Bohr',
        subtitle: 'Como cada experimento real derrubou ou aperfeiçoou o modelo anterior',
        paragraphs: [
          '**John Dalton (1808) — "Bola de Bilhar":** retomou a ideia filosófica grega do átomo para explicar as leis ponderais da Química (Lavoisier e Proust). Segundo Dalton, a matéria era feita de esferas maciças, indivisíveis e indestrutíveis; átomos de um mesmo elemento tinham a mesma massa e propriedades.',
          '**J. J. Thomson (1897) — "Pudim de Passas":** usando experimentos com raios catódicos em tubos de vidro, descobriu partículas negativas muito menores que o átomo — os **elétrons**. Como o átomo no conjunto era eletricamente neutro, propôs uma esfera positiva na qual os elétrons negativos estavam incrustados. O átomo deixou de ser indivisível!',
          '**Ernest Rutherford (1911) — Modelo Planetário:** bombardeou uma finíssima lâmina de ouro com partículas alfa positivas. Como a maioria atravessou direto, poucas desviaram e raríssimas ricochetearam, concluiu que o átomo é **majoritariamente espaço vazio**, com um **núcleo central muito pequeno, denso e positivo** (onde estão os prótons e, depois descobertos por Chadwick, os nêutrons) cercado por uma **eletrosfera** com elétrons em órbita.',
          '**Niels Bohr (1913) — Camadas de Energia:** resolveu um erro físico do modelo de Rutherford (pela física clássica, elétrons girando perderiam energia e cairiam no núcleo). Bohr propôs que os elétrons ocupam **níveis ou camadas estacionárias de energia quantizada** (K, L, M, N, O, P, Q). Ao absorver energia (calor, eletricidade), um elétron salta para uma camada mais externa; ao retornar à camada original, devolve a energia na forma de **luz (fótons)** — explicando os fogos de artifício coloridos e as lâmpadas neon.',
        ],
        keyPoint:
          'Linha mnemônica para provas: **Dalton** (bola maciça) → **Thomson** (elétrons / pudim de passas) → **Rutherford** (núcleo denso + espaço vazio / lâmina de ouro) → **Bohr** (camadas de energia + salto quântico emitindo luz).',
        keyFiguresOrConcepts: ['Dalton (bola de bilhar)', 'Thomson (elétron)', 'Rutherford (lâmina de ouro)', 'Bohr (salto quântico / fóton)'],
      },
      {
        id: 'ef9-ci-1-ato-2',
        label: 'Ato 2',
        title: 'Genética Mendeliana: Alelos, Genótipo, Fenótipo e Cruzamentos',
        subtitle: 'Como características hereditárias passam de geração em geração',
        paragraphs: [
          'Entre 1856 e 1865, o monge e cientista **Gregor Mendel** cultivou milhares de ervilhas (*Pisum sativum*) e descobriu os princípios básicos da hereditariedade. Ele observou características contrastantes puras (como semente amarela x verde, lisa x rugosa). Ao cruzar linhagens puras amarelas (VV) com verdes (vv), todos os descendentes da geração F1 nasceram amarelos (Vv) — revelando que o fator amarelo é **dominante** e o verde é **recessivo**.',
          'A **1ª Lei de Mendel (Lei da Segregação)** afirma que cada característica é determinada por um par de fatores (**alelos** do mesmo gene), que se separam durante a formação dos gametas (espermatozoides e óvulos), de modo que cada gameta carrega apenas **um alelo** de cada par.',
          'Ao cruzar dois indivíduos heterozigotos da geração F1 (**Vv × Vv**), obtemos no Quadro de Punnett as seguintes combinações na geração F2: **VV (25%)**, **Vv (50%)** e **vv (25%)**. Portanto, a proporção **genotípica** é 1:2:1 e a proporção **fenotípica** é **3:1** (75% amarelas e 25% verdes). O **genótipo** é a constituição genética (VV, Vv, vv); o **fenótipo** é a característica expressa (cor amarela ou verde), que também pode sofrer influência do ambiente (como a pele escurecendo ao tomar sol).',
        ],
        keyPoint:
          'Homozigoto = dois alelos iguais (**VV** dominante ou **vv** recessivo). Heterozigoto (híbrido) = dois alelos diferentes (**Vv**), expressando sempre o caráter dominante na dominância completa.',
        keyFiguresOrConcepts: ['1ª Lei de Mendel', 'Dominante vs. Recessivo', 'Homozigoto vs. Heterozigoto', 'Proporção 3:1 (Vv × Vv)'],
      },
      {
        id: 'ef9-ci-1-ato-3',
        label: 'Ato 3',
        title: 'Evolução Biológica: Lamarck vs. Darwin e a Seleção Natural',
        subtitle: 'Por que bactérias ficam resistentes a antibióticos e girafas têm pescoço longo?',
        paragraphs: [
          'Antes de Darwin, **Jean-Baptiste Lamarck** propôs duas ideias hoje refutadas para explicar a evolução: a **Lei do Uso e Desuso** (órgãos muito usados se desenvolvem; órgãos pouco usados atrofiam) e a **Herança dos Caracteres Adquiridos** (características ganhas em vida seriam transmitidas aos filhos). Segundo Lamarck, as girafas teriam esticado o pescoço para alcançar folhas altas e passado esse pescoço alongado aos filhotes.',
          '**Charles Darwin e Alfred Russel Wallace** formularam a teoria da **Seleção Natural**: em toda população existem **variações individuais naturais** (hoje sabemos que surgem por **mutações** aleatórias e recombinação genética — síntese chamada **Neodarwinismo**). Como os recursos do ambiente são limitados, indivíduos cujas variações conferem maior chance de sobrevivência e reprodução deixam mais descendentes, tornando essas características mais comuns ao longo das gerações.',
          'O exemplo mais cobrado atualmente é a **resistência bacteriana a antibióticos**: o antibiótico **não causa** a mutação na bactéria e não a faz "se acostumar" (isso seria pensamento lamarckista!). O que ocorre é que, dentro de uma população diversa de bactérias, algumas já possuíam mutações de resistência; o antibiótico mata as sensíveis e **seleciona** as resistentes, que se multiplicam rapidamente.',
        ],
        keyPoint:
          'Frase decisiva de prova: **o ambiente NÃO induz características para "ajudar" o ser vivo**; o ambiente apenas **seleciona** variações que já existiam aleatoriamente na população.',
        keyFiguresOrConcepts: ['Lamarck (uso e desuso)', 'Darwin e Wallace', 'Seleção natural', 'Resistência bacteriana'],
      },
    ],
    glossary: [
      { term: 'Genótipo vs. Fenótipo', definition: 'Genótipo é o conjunto de genes/alelos do indivíduo; fenótipo é a característica observável resultante do genótipo somado à influência do ambiente.' },
      { term: 'Fóton', definition: 'Pacote elemental de energia luminosa emitido quando um elétron retorna de uma camada de energia mais externa para outra mais interna no modelo de Bohr.' },
      { term: 'Mutação', definition: 'Alteração aleatória na sequência do DNA que cria novas variantes genéticas sobre as quais a seleção natural pode atuar.' },
      { term: 'Neodarwinismo', definition: 'Teoria Sintética da Evolução que une a seleção natural de Darwin à genética de Mendel e ao papel das mutações e da recombinação gênica.' },
    ],
    consequences: [
      'A evolução dos modelos atômicos abriu caminho para a Tabela Periódica, ligações químicas e tecnologia nuclear/eletrônica.',
      'A genética e a teoria da evolução explicam desde o melhoramento agrícola até o combate a superbactérias e o desenvolvimento de vacinas.',
    ],
    reviewQuestions: [
      {
        question: 'Qual descoberta diferenciou o modelo de Rutherford do modelo de Thomson?',
        answer: 'No experimento da lâmina de ouro, Rutherford comprovou que o átomo é quase todo espaço vazio com um núcleo central muito pequeno, denso e positivo — contradizendo a esfera maciça e uniforme de Thomson.',
      },
      {
        question: 'Do cruzamento entre dois indivíduos heterozigotos (Aa × Aa), qual é a probabilidade de nascer um indivíduo com fenótipo recessivo (aa)?',
        answer: '25% (ou 1/4), pois as combinações possíveis são AA (25%), Aa (50%) e aa (25%).',
      },
      {
        question: 'Explique, usando a seleção natural (e não o lamarckismo), por que usar antibióticos de forma incorreta gera bactérias mais resistentes.',
        answer: 'As bactérias resistentes já existiam devido a mutações aleatórias. O uso inadequado do antibiótico elimina as bactérias sensíveis e permite que as resistentes sobrevivam, se reproduzam e dominem a infecção — sendo selecionadas pelo ambiente.',
      },
    ],
  },

  // ===================== FÍSICA (EM) =====================
  {
    id: 'em1-fis-cinematica-newton',
    gradeId: 'em-1',
    subjectId: 'fisica',
    title: 'Cinemática e as Três Leis de Newton',
    bnccCodes: ['EM13CNT101', 'EM13CNT204'],
    estimatedMinutes: 45,
    summary:
      'Movimento uniforme (MU) e uniformemente variado (MUV), gráficos de velocidade e os princípios da Dinâmica clássica (Inércia, F = m·a e Ação-Reação).',
    context:
      'As Leis de Newton explicam desde a frenagem de um automóvel e o uso do cinto de segurança até o movimento dos satélites em órbita da Terra.',
    acts: [
      {
        id: 'em1-fis-1-ato-1',
        label: 'Ato 1',
        title: '1ª, 2ª e 3ª Leis de Newton',
        paragraphs: [
          '1ª Lei (Inércia): um corpo mantém seu estado de repouso ou movimento retilíneo uniforme a menos que uma força resultante não nula atue sobre ele. Por isso, ao frear bruscamente um ônibus, seu corpo tende a seguir para frente.',
          '2ª Lei (Princípio Fundamental): a força resultante é proporcional à aceleração adquirida: F_R = m · a (medida em newtons, N). 3ª Lei (Ação e Reação): toda ação gera uma reação de mesmo módulo, mesma direção e sentido oposto — aplicadas SEMPRE em corpos diferentes.',
        ],
        keyPoint:
          'Ação e reação NUNCA se anulam porque atuam em corpos distintos (ex.: o pé empurra o chão para trás e o chão empurra o pé para frente).',
        keyFiguresOrConcepts: ['Inércia', 'F = m · a', 'Ação e reação', 'Força de atrito'],
      },
    ],
    glossary: [
      { term: 'Peso vs. Massa', definition: 'Massa (kg) é a medida da inércia e não muda no espaço; Peso (N) é a força gravitacional P = m · g, variando conforme a gravidade local.' },
    ],
    consequences: ['Base matemática e física para engenharia, esportes e astronomia.'],
    reviewQuestions: [
      {
        question: 'Qual força resultante atua em um carro de 1.000 kg com aceleração constante de 2 m/s²?',
        answer: 'Pela 2ª Lei de Newton: F_R = m · a = 1.000 × 2 = 2.000 N.',
      },
    ],
  },
  {
    id: 'em2-fis-termologia-optica',
    gradeId: 'em-2',
    subjectId: 'fisica',
    title: 'Termodinâmica, Óptica e Ondulatória',
    bnccCodes: ['EM13CNT102', 'EM13CNT302'],
    estimatedMinutes: 42,
    summary:
      'Calor sensível (Q = m·c·ΔT), leis da termodinâmica, reflexão/refração da luz e a equação fundamental das ondas (v = λ·f).',
    context:
      'Do som do violão ao sinal Wi-Fi e ao funcionamento de refrigeradores e motores térmicos, ondas e calor regem boa parte das tecnologias modernas.',
    acts: [
      {
        id: 'em2-fis-1-ato-1',
        label: 'Ato 1',
        title: 'Equação Fundamental das Ondas e Fenômenos Ondulatórios',
        paragraphs: [
          'Uma onda transporta energia sem transportar matéria. A velocidade depende exclusivamente do meio de propagação e segue a relação v = λ · f (comprimento de onda × frequência).',
          'Fenômenos clássicos: reflexão (eco), refração (mudança de meio e velocidade), difração (contornar obstáculos), interferência (construtiva ou destrutiva) e ressonância.',
        ],
        keyPoint:
          'Quando uma onda sofre refração (muda de meio), sua frequência (f) permanece CONSTANTE; o que muda é a velocidade (v) e o comprimento de onda (λ).',
        keyFiguresOrConcepts: ['v = λ · f', 'Refração', 'Difração', 'Ressonância'],
      },
    ],
    glossary: [
      { term: 'Entropia', definition: 'Grandeza termodinâmica ligada à irreversibilidade dos processos naturais e à degradação da energia útil.' },
    ],
    consequences: ['Domínio de questões clássicas do ENEM sobre acústica, visão humana e eficiência térmica.'],
    reviewQuestions: [
      {
        question: 'Uma onda sonora passa do ar para a água. Qual grandeza nunca muda?',
        answer: 'A frequência (f), pois ela depende apenas da fonte emissora da onda.',
      },
    ],
  },
  {
    id: 'em3-fis-eletromagnetismo',
    gradeId: 'em-3',
    subjectId: 'fisica',
    title: 'Eletrodinâmica, Leis de Ohm e Eletromagnetismo',
    bnccCodes: ['EM13CNT107', 'EM13CNT308'],
    estimatedMinutes: 45,
    summary:
      'Corrente elétrica, 1ª Lei de Ohm (U = R·i), potência elétrica (P = U·i), associação de resistores e indução eletromagnética de Faraday.',
    context:
      'A geração de energia em usinas hidrelétricas e eólicas depende diretamente da descoberta de Faraday: variar o fluxo magnético em uma bobina gera corrente elétrica.',
    acts: [
      {
        id: 'em3-fis-1-ato-1',
        label: 'Ato 1',
        title: 'Leis de Ohm, Potência e Indução Eletromagnética',
        paragraphs: [
          'A 1ª Lei de Ohm relaciona tensão (U, em volts), resistência (R, em ohms) e corrente elétrica (i, em ampères): U = R · i. A potência dissipada ou consumida vale P = U · i = R · i².',
          'Em usinas geradoras, turbinas giram ímãs próximos a bobinas condutoras. Segundo a Lei de Faraday-Lenz, a variação do fluxo magnético induz corrente elétrica — princípio que também sustenta transformadores e carregadores sem fio.',
        ],
        keyPoint:
          'Resistores em série: R_eq = R1 + R2. Em paralelo com dois resistores: R_eq = (R1 · R2) / (R1 + R2), sempre MENOR que o menor resistor.',
        keyFiguresOrConcepts: ['U = R · i', 'P = U · i', 'Efeito Joule', 'Lei de Faraday'],
      },
    ],
    glossary: [
      { term: 'Efeito Joule', definition: 'Transformação de energia elétrica em calor pela passagem da corrente através de uma resistência.' },
    ],
    consequences: ['Base para interpretar circuitos elétricos e geração de energia limpa no ENEM.'],
    reviewQuestions: [
      {
        question: 'Qual é a corrente elétrica em um chuveiro de 4.400 W ligado em uma rede de 220 V?',
        answer: 'Como P = U · i, temos i = P / U = 4.400 / 220 = 20 A.',
      },
    ],
  },

  // ===================== QUÍMICA (EM) =====================
  {
    id: 'em1-qui-tabela-ligacoes',
    gradeId: 'em-1',
    subjectId: 'quimica',
    title: 'Tabela Periódica, Ligações Químicas e Polaridade',
    bnccCodes: ['EM13CNT104', 'EM13CNT201'],
    estimatedMinutes: 40,
    summary:
      'Propriedades periódicas (raio atômico, eletronegatividade), ligações iônica, covalente e metálica e forças intermoleculares.',
    context:
      'Por que a água não se mistura com o óleo e o sal se dissolve na água? A resposta está na polaridade das moléculas e nas forças intermoleculares.',
    acts: [
      {
        id: 'em1-qui-1-ato-1',
        label: 'Ato 1',
        title: 'Ligações Iônica, Covalente e Metálica',
        paragraphs: [
          'Ligação iônica ocorre por transferência definitiva de elétrons (geralmente metal + ametal), formando cátions e ânions unidos por atração eletrostática (ex.: NaCl).',
          'Ligação covalente ocorre por compartilhamento de elétrons entre ametais ou hidrogênio (ex.: H₂O, CO₂). Ligação metálica envolve o "mar de elétrons" livres, explicando a alta condutividade elétrica e térmica dos metais.',
        ],
        keyPoint:
          'Regra prática de solubilidade: "semelhante dissolve semelhante" — substâncias polares dissolvem polares; apolares dissolvem apolares.',
        keyFiguresOrConcepts: ['Eletronegatividade', 'Ligação de hidrogênio', 'Solubilidade'],
      },
    ],
    glossary: [
      { term: 'Eletronegatividade', definition: 'Capacidade de um átomo atrair para si os elétrons compartilhados em uma ligação covalente (maior elemento: Flúor).' },
    ],
    consequences: ['Entendimento das propriedades físicas de remédios, plásticos, sais e combustíveis.'],
    reviewQuestions: [
      {
        question: 'Por que o gelo flutua na água líquida e a água ferve a 100 °C mesmo sendo uma molécula leve?',
        answer: 'Por causa das ligações de hidrogênio (forças intermoleculares muito intensas entre H e O), que exigem mais energia para se romper na ebulição e formam uma rede cristalina mais espaçada no gelo.',
      },
    ],
  },
  {
    id: 'em2-qui-estequiometria-equilibrio',
    gradeId: 'em-2',
    subjectId: 'quimica',
    title: 'Estequiometria, Soluções, pH e Termoquímica',
    bnccCodes: ['EM13CNT105', 'EM13CNT307'],
    estimatedMinutes: 45,
    summary:
      'Conceito de mol, balanceamento de equações, cálculo de reagente limitante, entalpia (reações exo e endotérmicas) e escala de pH.',
    context:
      'A indústria farmacêutica, a siderurgia e o controle ambiental dependem da estequiometria para calcular exatamente quanto produto será gerado sem desperdiçar reagentes.',
    acts: [
      {
        id: 'em2-qui-1-ato-1',
        label: 'Ato 1',
        title: 'Mol, Balanceamento e Reações Exotérmicas/Endotérmicas',
        paragraphs: [
          '1 mol equivale a 6,02 × 10²³ entidades (constante de Avogadro). Em uma reação química balanceada, os coeficientes estequiométricos indicam a proporção em mols entre reagentes e produtos (Lei de Lavoisier: conservação das massas).',
          'Reações exotérmicas liberam calor (ΔH < 0, ex.: combustão). Reações endotérmicas absorvem calor (ΔH > 0, ex.: fotossíntese e evaporação).',
        ],
        keyPoint:
          'Escala de pH (a 25 °C): pH < 7 = ácido; pH = 7 = neutro; pH > 7 = básico/alcalino.',
        keyFiguresOrConcepts: ['Constante de Avogadro', 'ΔH < 0 (Exotérmica)', 'Escala de pH'],
      },
    ],
    glossary: [
      { term: 'Catalisador', definition: 'Substância que aumenta a velocidade da reação diminuindo a energia de ativação, sem ser consumida no processo.' },
    ],
    consequences: ['Domínio de cálculos químicos, chuva ácida e cinética reacional.'],
    reviewQuestions: [
      {
        question: 'Um catalisador altera o ΔH (calor liberado ou absorvido) de uma reação química?',
        answer: 'Não. Ele apenas oferece um caminho alternativo de menor energia de ativação, acelerando a reação sem alterar os estados inicial e final de energia.',
      },
    ],
  },
  {
    id: 'em3-qui-organica',
    gradeId: 'em-3',
    subjectId: 'quimica',
    title: 'Química Orgânica: Funções, Isomeria e Polímeros',
    bnccCodes: ['EM13CNT104', 'EM13CNT306'],
    estimatedMinutes: 42,
    summary:
      'Cadeias carbônicas, principais funções orgânicas (álcool, aldeído, cetona, ácido carboxílico, éster, amina), isomeria e polímeros.',
    context:
      'Medicamentos, DNA, proteínas, perfumes, etanol e plásticos são compostos orgânicos baseados na versatilidade tetravalente do átomo de carbono.',
    acts: [
      {
        id: 'em3-qui-1-ato-1',
        label: 'Ato 1',
        title: 'Reconhecimento Rápido de Funções Orgânicas',
        paragraphs: [
          'O carbono é tetravalente (faz 4 ligações) e forma cadeias longas, ramificadas ou cíclicas. Hidrocarbonetos contêm apenas C e H (alcanos, alcenos, alcinos e aromáticos como o benzeno).',
          'Funções oxigenadas essenciais: Álcool (-OH em carbono saturado), Fenol (-OH em anel aromático), Aldeia (-CHO na ponta), Cetona (C=O entre carbonos), Ácido carboxílico (-COOH), Éster (-COO-).',
        ],
        keyPoint:
          'Isômeros possuem a mesma fórmula molecular, mas estruturas diferentes — podendo apresentar propriedades biológicas completamente distintas.',
        keyFiguresOrConcepts: ['Tetravalência do carbono', 'Funções oxigenadas', 'Esterificação', 'Polímeros'],
      },
    ],
    glossary: [
      { term: 'Saponificação', definition: 'Reação entre um éster (gordura ou óleo) e uma base forte (ex.: NaOH) que produz sabão e glicerol.' },
    ],
    consequences: ['Alta incidência no ENEM em questões de reciclagem, fármacos e biocombustíveis.'],
    reviewQuestions: [
      {
        question: 'Qual é a diferença estrutural entre álcool e fenol?',
        answer: 'No álcool, a hidroxila (-OH) liga-se a um carbono saturado (apenas ligações simples); no fenol, liga-se diretamente a um anel aromático (benzênico).',
      },
    ],
  },

  // ===================== BIOLOGIA (EM) =====================
  {
    id: 'em1-bio-citologia-ecologia',
    gradeId: 'em-1',
    subjectId: 'biologia',
    title: 'Citologia, Bioenergética e Ecologia',
    bnccCodes: ['EM13CNT202', 'EM13CNT206'],
    estimatedMinutes: 42,
    summary:
      'Organelas citoplasmáticas, transporte pela membrana, respiração celular vs. fotossíntese, teias alimentares e ciclos biogeoquímicos.',
    context:
      'Entender como a energia flui das plantas (produtores) até os decompositores explica por que a contaminação química se acumula nos níveis superiores da cadeia alimentar.',
    acts: [
      {
        id: 'em1-bio-1-ato-1',
        label: 'Ato 1',
        title: 'Organelas e Fluxo de Energia na Célula',
        paragraphs: [
          'Ribossomos sintetizam proteínas; retículo endoplasmático rugoso atua no transporte proteico; complexo de Golgi secreta e empacota substâncias; lisossomos realizam digestão intracelular.',
          'Mitocôndrias executam a respiração celular (gerando ATP a partir de glicose e O₂). Cloroplastos realizam a fotossíntese (convertendo CO₂, água e luz solar em glicose e O₂).',
        ],
        keyPoint:
          'Magnificação trófica (bioacumulação): substâncias não biodegradáveis (como mercúrio) concentram-se em maior quantidade nos predadores de topo.',
        keyFiguresOrConcepts: ['Mitocôndria (ATP)', 'Complexo de Golgi', 'Bioacumulação', 'Ciclo do nitrogênio'],
      },
    ],
    glossary: [
      { term: 'Eutrofização', definition: 'Excesso de nutrientes (esgoto/fertilizantes) em rios e lagos que causa proliferação de algas, queda de oxigênio e morte de peixes.' },
    ],
    consequences: ['Consciência ecológica crítica e base sólida para Fisiologia e Biotecnologia.'],
    reviewQuestions: [
      {
        question: 'Qual é o papel das bactérias fixadoras no ciclo do nitrogênio?',
        answer: 'Transformam o nitrogênio atmosférico (N₂), inacessível à maioria dos organismos, em compostos absorvíveis pelas plantas (amônia e nitratos).',
      },
    ],
  },
  {
    id: 'em2-bio-fisiologia-imunologia',
    gradeId: 'em-2',
    subjectId: 'biologia',
    title: 'Fisiologia Humana, Vacinas e Imunologia',
    bnccCodes: ['EM13CNT304', 'EM13CNT310'],
    estimatedMinutes: 40,
    summary:
      'Integração entre sistemas nervoso, endócrino, circulatório e respiratório; diferença entre vacina (imunização ativa) e soro (passiva).',
    context:
      'A imunologia é tema central de saúde pública: compreender a memória imunológica explica o sucesso histórico das campanhas de vacinação.',
    acts: [
      {
        id: 'em2-bio-1-ato-1',
        label: 'Ato 1',
        title: 'Vacina vs. Soro e Homeostase',
        paragraphs: [
          'Vacinas contêm antígenos atenuados, inativados ou instruções (como mRNA) para estimular o próprio organismo a produzir anticorpos e células de memória — conferindo imunização ATIVA e duradoura (preventiva).',
          'Soros já contêm anticorpos prontos, usados em emergências (ex.: picada de cobra venenosa) — conferem imunização PASSIVA, imediata e temporária (curativa).',
        ],
        keyPoint:
          'Vacina previne (ativa, lenta, duradoura). Soro trata emergências (passiva, rápida, temporária).',
        keyFiguresOrConcepts: ['Antígeno vs. Anticorpo', 'Vacina (ativa)', 'Soro (passiva)', 'Homeostase'],
      },
    ],
    glossary: [
      { term: 'Homeostase', definition: 'Capacidade do organismo de manter seu ambiente interno em equilíbrio (temperatura, pH sanguíneo, glicemia).' },
    ],
    consequences: ['Leitura científica segura sobre saúde pública, hormônios e doenças infecciosas.'],
    reviewQuestions: [
      {
        question: 'Uma pessoa picada por uma jararaca deve receber vacina ou soro? Por quê?',
        answer: 'Soro antiofídico, porque fornece anticorpos prontos imediatamente para neutralizar o veneno antes que cause danos graves.',
      },
    ],
  },
  {
    id: 'em3-bio-genetica-biotecnologia',
    gradeId: 'em-3',
    subjectId: 'biologia',
    title: 'Genética Molecular, Biotecnologia e Evolução',
    bnccCodes: ['EM13CNT205', 'EM13CNT304'],
    estimatedMinutes: 45,
    summary:
      'Estrutura do DNA e RNA, transcrição e tradução (síntese proteica), sistema ABO/Rh, engenharia genética (CRISPR, transgênicos) e teoria sintética da evolução.',
    context:
      'A biologia molecular revolucionou a medicina moderna com testes de paternidade, terapias gênicas e edição precisa do DNA.',
    acts: [
      {
        id: 'em3-bio-1-ato-1',
        label: 'Ato 1',
        title: 'Dogma Central: DNA → RNA → Proteína',
        paragraphs: [
          'O DNA (dupla fita: A-T, C-G) armazena a informação genética. Na transcrição, um trecho do DNA é copiado em RNA mensageiro (fita simples: A-U, C-G).',
          'Na tradução, realizada pelos ribossomos, cada trio de bases (códon) especifica um aminoácido para montar a proteína responsável pela função celular.',
        ],
        keyPoint:
          'No RNA não existe Timina (T): ela é substituída por Uracila (U).',
        keyFiguresOrConcepts: ['Transcrição e Tradução', 'Códon', 'Sistema ABO e Fator Rh', 'CRISPR'],
      },
    ],
    glossary: [
      { term: 'Transgênico', definition: 'Organismo geneticamente modificado que recebeu um ou mais genes de outra espécie.' },
    ],
    consequences: ['Domínio dos temas de biotecnologia e ética científica mais cobrados nos vestibulares.'],
    reviewQuestions: [
      {
        question: 'Se uma fita de DNA tem a sequência ATG-CGA, qual será a fita complementar de RNA mensageiro?',
        answer: 'Será UAC-GCU (lembrando que no RNA, A emparelha com U, T com A, e C com G).',
      },
    ],
  },
];
