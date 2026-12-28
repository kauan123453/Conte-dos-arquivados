import type { Topic } from '../../types/curriculum';

export const LINGUAGENS_HUMANAS_TOPICS: Topic[] = [
  // ===================== LÍNGUA PORTUGUESA & LITERATURA =====================
  {
    id: 'ef6-pt-generos-classes',
    gradeId: 'ef-6',
    subjectId: 'portugues',
    title: 'Gêneros Textuais, Tipologias e Classes Gramaticais',
    bnccCodes: ['EF06LP01', 'EF06LP04', 'EF69LP03'],
    estimatedMinutes: 30,
    summary:
      'Diferença entre narração, descrição, dissertação e injunção; funções de substantivos, adjetivos, verbos e artigos no texto.',
    context:
      'Ler com profundidade exige identificar a intenção comunicativa do texto: uma notícia informa, uma crônica reflete sobre o cotidiano e uma receita instrui.',
    acts: [
      {
        id: 'ef6-pt-1-ato-1',
        label: 'Ato 1',
        title: 'Tipologia Textual vs. Gênero Textual',
        paragraphs: [
          'Tipologias textuais são estruturas internas limitadas: narrativa (enredo, tempo, espaço), descritiva (detalhes), dissertativa (tese e argumentos), injuntiva (instruções) e expositiva (conceitos).',
          'Gêneros textuais são os formatos sociais reais que circulam no cotidiano: notícia, e-mail, podcast, tira em quadrinhos, conto, artigo de opinião e edital.',
        ],
        keyPoint:
          'Um mesmo gênero (ex.: conto) pode misturar várias tipologias (narração + descrição de cenários + diálogos).',
        keyFiguresOrConcepts: ['Tipologia vs. Gênero', 'Fato vs. Opinião', 'Coesão'],
      },
    ],
    glossary: [
      { term: 'Coesão', definition: 'Ligação lógica entre frases e parágrafos por meio de conectivos, pronomes e sinônimos.' },
    ],
    consequences: ['Base para interpretação de texto e produção escrita em todas as matérias.'],
    reviewQuestions: [
      {
        question: 'Um manual de montagem de móveis pertence principalmente a qual tipologia textual?',
        answer: 'Injuntiva (instrucional), pois orienta o leitor passo a passo com verbos no imperativo ou infinitivo.',
      },
    ],
  },
  {
    id: 'ef7-pt-sujeito-predicado',
    gradeId: 'ef-7',
    subjectId: 'portugues',
    title: 'Termos da Oração: Sujeito, Predicado e Transitividade Verbal',
    bnccCodes: ['EF07LP07', 'EF07LP08'],
    estimatedMinutes: 32,
    summary:
      'Como identificar tipos de sujeito (simples, composto, oculto, indeterminado) e objetos diretos/indiretos na construção do sentido.',
    context:
      'A sintaxe mostra quem pratica a ação, quem a sofre e como a escolha de uma preposição altera o significado de uma frase.',
    acts: [
      {
        id: 'ef7-pt-1-ato-1',
        label: 'Ato 1',
        title: 'Sujeito e Complementos Verbais',
        paragraphs: [
          'Sujeito é o termo sobre o qual o verbo concorda. Pode ser simples (1 núcleo), composto (2+ núcleos), oculto/elíptico (identificado pela terminação verbal), indeterminado (ex.: "Precisa-se de ajuda") ou oração sem sujeito (verbos de fenômeno natural como "Choveu ontem").',
          'Verbos transitivos diretos (VTD) exigem complemento sem preposição (objeto direto); transitivos indiretos (VTI) exigem preposição (objeto indireto).',
        ],
        keyPoint:
          'O verbo "haver" no sentido de "existir" é impessoal: fica sempre na 3ª pessoa do singular ("Havia muitas pessoas", nunca "Haviam").',
        keyFiguresOrConcepts: ['VTD vs. VTI', 'Verbo impessoal "haver"', 'Sujeito oculto'],
      },
    ],
    glossary: [
      { term: 'Predicativo', definition: 'Termo que atribui estado ou característica ao sujeito ou ao objeto.' },
    ],
    consequences: ['Domínio de concordância verbal e escrita mais clara e precisa.'],
    reviewQuestions: [
      {
        question: 'Na frase "Faz três anos que estudo música", por que "faz" está no singular?',
        answer: 'Porque o verbo "fazer" indicando tempo decorrido é impessoal (oração sem sujeito) e permanece na 3ª pessoa do singular.',
      },
    ],
  },
  {
    id: 'ef8-pt-figuras-vozes',
    gradeId: 'ef-8',
    subjectId: 'portugues',
    title: 'Figuras de Linguagem, Vozes Verbais e Argumentação',
    bnccCodes: ['EF08LP04', 'EF08LP08', 'EF89LP16'],
    estimatedMinutes: 35,
    summary:
      'Metáfora, metonímia, ironia, hipérbole e eufemismo; vozes ativa, passiva e reflexiva em textos jornalísticos e literários.',
    context:
      'Reconhecer a ironia e a conotação impede leituras literais ingênuas em charges, crônicas, propagandas e notícias.',
    acts: [
      {
        id: 'ef8-pt-1-ato-1',
        label: 'Ato 1',
        title: 'Metáfora, Metonímia e Ironia no Texto',
        paragraphs: [
          'Metáfora estabelece uma comparação implícita por semelhança ("O tempo é um rio"). Metonímia substitui um termo por outro próximo por contiguidade ("Li Machado de Assis" = li a obra dele).',
          'A ironia diz o oposto do que pretende expressar para criticar ou gerar humor; a hipérbole exagera intencionalmente ("chorei rios de lágrimas").',
        ],
        keyPoint:
          'Diferença rápida: metáfora tem relação de SEMELHANÇA; metonímia tem relação de PROXIMIDADE (autor pela obra, parte pelo todo).',
        keyFiguresOrConcepts: ['Metáfora', 'Metonímia', 'Ironia', 'Voz passiva'],
      },
    ],
    glossary: [
      { term: 'Conotação vs. Denotação', definition: 'Denotação é o sentido literal do dicionário; conotação é o sentido figurado construído pelo contexto.' },
    ],
    consequences: ['Leitura sofisticada de charges, poemas e editoriais.'],
    reviewQuestions: [
      {
        question: 'Qual figura de linguagem aparece em "Comi dois pratos de feijoada"?',
        answer: 'Metonímia (o recipiente "prato" substitui o conteúdo "comida").',
      },
    ],
  },
  {
    id: 'ef9-pt-periodo-composto',
    gradeId: 'ef-9',
    subjectId: 'portugues',
    title: 'Período Composto, Orações Coordenadas e Subordinadas',
    bnccCodes: ['EF09LP05', 'EF09LP08'],
    estimatedMinutes: 35,
    summary:
      'Uso estratégico de conectivos (adversativos, conclusivos, causais e concessivos) e regência verbal/crase para redação argumentativa.',
    context:
      'No 9º ano e no Ensino Médio, a diferença entre um texto mediano e um excelente está na precisão lógica dos conectivos.',
    acts: [
      {
        id: 'ef9-pt-1-ato-1',
        label: 'Ato 1',
        title: 'Conjunções Essenciais para Argumentação',
        paragraphs: [
          'Adversativas (mas, porém, contudo, entretanto) introduzem oposição/ressalva. Conclusivas (logo, portanto, assim) encerram o raciocínio.',
          'Concessivas (embora, ainda que, conquanto) admitem um argumento contrário sem anular a tese principal — são muito valorizadas em redações nota máxima.',
        ],
        keyPoint:
          'Não use "onde" para ideias abstratas ou tempo: reserve "onde" exclusivamente para lugar físico.',
        keyFiguresOrConcepts: ['Adversativas', 'Concessivas', 'Regência e crase'],
      },
    ],
    glossary: [
      { term: 'Crase', definition: 'Fusão da preposição "a" com o artigo feminino "a", indicada pelo acento grave (à).' },
    ],
    consequences: ['Melhora imediata da coesão e da nota em redações escolares e vestibulares.'],
    reviewQuestions: [
      {
        question: 'Qual o valor semântico da conjunção "embora" em "Embora chovesse, fomos ao museu"?',
        answer: 'Valor concessivo (apresenta um obstáculo/fato contrário que não impediu a ação principal).',
      },
    ],
  },
  {
    id: 'em1-pt-literatura-classica',
    gradeId: 'em-1',
    subjectId: 'portugues',
    title: 'Gêneros Literários, Trovadorismo, Quinhentismo e Barroco',
    bnccCodes: ['EM13LP49', 'EM13LP52'],
    estimatedMinutes: 38,
    summary:
      'Lírico, épico e dramático; cantigas medievais, literatura informativa e jesuítica no Brasil e o jogo de contrastes do Barroco (Gregório de Matos).',
    context:
      'A literatura brasileira dialoga desde a origem com os conflitos da colonização, da fé e da identidade nacional.',
    acts: [
      {
        id: 'em1-pt-1-ato-1',
        label: 'Ato 1',
        title: 'Barroco: Antítese, Paradoxo e Conflito Espiritual',
        paragraphs: [
          'Nascido no contexto da Contrarreforma, o Barroco expressou a tensão entre espírito e carne, céu e terra, pecado e perdão por meio de antíteses, paradoxos e cultismo (jogo de palavras) / conceptismo (jogo de ideias).',
          'No Brasil, destacam-se os poemas satíricos e religiosos de Gregório de Matos ("Boca do Inferno") e os sermões persuasivos do Padre Antônio Vieira.',
        ],
        keyPoint:
          'Guarde a dupla: Barroco = conflito e exagero (dualismo). Arcadismo = equilíbrio, simplicidade e natureza (carpe diem).',
        keyFiguresOrConcepts: ['Cultismo vs. Conceptismo', 'Gregório de Matos', 'Padre Antônio Vieira'],
      },
    ],
    glossary: [
      { term: 'Carpe Diem', definition: 'Expressão latina ("aproveite o dia") marcante no Arcadismo e no Barroco diante da brevidade da vida.' },
    ],
    consequences: ['Repertório sólido para leitura poética e intertextualidade.'],
    reviewQuestions: [
      {
        question: 'Qual é a diferença entre cultismo e conceptismo no Barroco?',
        answer: 'Cultismo foca no jogo formal de palavras, rimas e figuras sonoras; conceptismo prioriza o jogo lógico de ideias e argumentação (como nos sermões de Vieira).',
      },
    ],
  },
  {
    id: 'em2-pt-romantismo-realismo',
    gradeId: 'em-2',
    subjectId: 'portugues',
    title: 'Romantismo, Realismo (Machado de Assis) e Naturalismo',
    bnccCodes: ['EM13LP48', 'EM13LP50'],
    estimatedMinutes: 42,
    summary:
      'As três gerações românticas brasileiras, a ironia psicológica de Machado de Assis e o determinismo científico do Naturalismo.',
    context:
      'A passagem do Romantismo idealizado para o Realismo crítico de Machado de Assis marcou a maior revolução narrativa da literatura brasileira.',
    acts: [
      {
        id: 'em2-pt-1-ato-1',
        label: 'Ato 1',
        title: 'Machado de Assis e o Olhar Realista',
        paragraphs: [
          'Enquanto o Romantismo idealizava o herói, a nação (indianismo de José de Alencar) e o amor perfeito, o Realismo mergulhou na hipocrisia social, nas contradições burguesas e na ambiguidade humana.',
          'Em "Memórias Póstumas de Brás Cubas" e "Dom Casmurro", Machado de Assis utiliza narradores não confiáveis, metalinguagem e ironia fina para desmascarar a elite escravocrata e patriarcal do Segundo Reinado.',
        ],
        keyPoint:
          'Naturalismo (ex.: "O Cortiço") aprofunda o Realismo com cientificismo: explica o comportamento humano pelo meio, raça e momento histórico (determinismo).',
        keyFiguresOrConcepts: ['Indianismo', 'Machado de Assis', 'Narrador não confiável', 'O Cortiço'],
      },
    ],
    glossary: [
      { term: 'Metalinguagem', definition: 'Quando a obra literária reflete sobre si mesma ou sobre o próprio ato de escrever.' },
    ],
    consequences: ['Aumenta o repertório sociocultural crítico para provas e redação.'],
    reviewQuestions: [
      {
        question: 'O que significa dizer que Bentinho (Dom Casmurro) é um narrador não confiável?',
        answer: 'A narrativa é contada apenas pelo ponto de vista ciumento dele, sem prova definitiva sobre a traição de Capitu — obrigando o leitor a desconfiar do relato.',
      },
    ],
  },
  {
    id: 'em3-pt-modernismo-redacao',
    gradeId: 'em-3',
    subjectId: 'portugues',
    title: 'Modernismo Brasileiro e Redação Dissertativo-Argumentativa',
    bnccCodes: ['EM13LP05', 'EM13LP15', 'EM13LP49'],
    estimatedMinutes: 65,
    summary:
      'Semana de Arte Moderna de 1922, todas as três gerações modernistas brasileiras (Mário, Oswald, Bandeira, Drummond, Graciliano, Clarice e Guimarães Rosa) e guia completo da redação dissertativo-argumentativa nota 1000 com as 5 competências do ENEM.',
    context:
      'O Modernismo redefiniu a identidade cultural do Brasil ao romper com a cópia europeia e dar voz ao português falado no país — e a redação dissertativo-argumentativa é o maior diferencial individual de nota nos principais exames nacionais.',
    acts: [
      {
        id: 'em3-pt-1-ato-1',
        label: 'Ato 1',
        title: '1ª Geração Modernista (1922–1930): Ruptura, Humor e Antropofagia',
        paragraphs: [
          'Entre 13 e 17 de fevereiro de 1922, no Teatro Municipal de São Paulo, a **Semana de Arte Moderna** marcou o rompimento com o passadismo acadêmico (especialmente o Parnasianismo). Influenciada pelas vanguardas europeias (Futurismo, Cubismo, Dadaísmo, Surrealismo e Expressionismo), a chamada **Fase Heroica** buscou destruir moldes rígidos para fundar uma arte genuinamente brasileira.',
          'Suas principais marcas formais são o **verso livre** (sem métrica fixa), o **verso branco** (sem rima), a **linguagem coloquial**, o humor irônico e a valorização do cotidiano urbano e das raízes indígenas e afro-brasileiras.',
          'Principais nomes: **Mário de Andrade** (*Macunaíma*, "o herói sem nenhum caráter", mistura de lendas e falares regionais); **Oswald de Andrade** (*Manifesto Pau-Brasil* e *Manifesto Antropófago*, de 1928 — propõe "devorar" influências externas e digeri-las com identidade nacional); e **Manuel Bandeira** (poema-manifesto *Os Sapos* e lirismo melancólico em *Evocação do Recife* e *Vou-me embora pra Pasárgada*).',
        ],
        keyPoint:
          'Não confunda os dois "Andrades": **Mário de Andrade** = *Macunaíma* e pesquisa folclórica; **Oswald de Andrade** = *Antropofagia* e poemas-piada curtos; **Carlos Drummond** é da **2ª geração**!',
        keyFiguresOrConcepts: ['Semana de 1922', 'Oswald de Andrade (Antropofagia)', 'Mário de Andrade (Macunaíma)', 'Manuel Bandeira'],
      },
      {
        id: 'em3-pt-1-ato-2',
        label: 'Ato 2',
        title: '2ª Geração (1930–1945) e 3ª Geração (1945–1960): Crítica Social e Introspecção',
        paragraphs: [
          'A **2ª Geração** (sob impacto da Crise de 1929, Era Vargas e ascensão do fascismo) abandona a destruição radical e assume um tom **filosófico, existencial e de denúncia social**. Na **poesia**, destacam-se **Carlos Drummond de Andrade** (*A Rosa do Povo*, *Sentimento do Mundo* — angústia do indivíduo diante da guerra e do isolamento), **Cecília Meireles** (musicalidade e efemeridade), **Vinicius de Moraes** e **Murilo Mendes**.',
          'Na **prosa de 1930 (Romance Regionalista)**, os escritores retratam a seca, o latifúndio, a miséria e a exclusão: **Graciliano Ramos** (*Vidas Secas* — narrativa seca e magistral sobre Fabiano, Sinhá Vitória e a cachorra Baleia), **Rachel de Queiroz** (*O Quinze*), **Jorge Amado** (*Capitães da Areia*) e **José Lins do Rego** (*Menino de Engenho*).',
          'A **3ª Geração (1945)** volta-se ao **apuro formal** e à **profundidade psicológica**. **Clarice Lispector** (*A Hora da Estrela*, *Perto do Coração Selvagem*) trabalha o **fluxo de consciência** e as **epifanias** do cotidiano. **Guimarães Rosa** (*Grande Sertão: Veredas*) reinventa o sertão mineiro com **neologismos** e reflexões universais sobre o bem, o mal e o destino. **João Cabral de Melo Neto** (*Morte e Vida Severina*) cria poesia racional, "arquitetônica" e sem sentimentalismo.',
        ],
        keyPoint:
          'Dica rápida para prova: **1922** = ruptura/humor · **1930** = denúncia social/seca/guerra (Vidas Secas, Drummond) · **1945** = psicologia/linguagem (Clarice, Guimarães Rosa, João Cabral).',
        keyFiguresOrConcepts: ['Drummond', 'Graciliano Ramos (Vidas Secas)', 'Clarice Lispector (Epifania)', 'Guimarães Rosa (Neologismos)'],
      },
      {
        id: 'em3-pt-1-ato-3',
        label: 'Ato 3',
        title: 'Redação Dissertativo-Argumentativa: As 5 Competências e Exemplo Nota 1000',
        paragraphs: [
          'A redação do ENEM vale 1000 pontos divididos igualmente entre **5 Competências (200 pontos cada)**: **C1** (domínio da norma culta — evite erros de crase, vírgula separando sujeito do verbo e concordância); **C2** (compreensão integral do tema + **repertório sociocultural legitimado, pertinente e produtivo**); **C3** (projeto de texto estratégico com tese clara e argumentos defendidos sem furos); **C4** (coesão interparágrafos — use operadores argumentativos no início de **pelo menos dois parágrafos**, como *Ademais*, *Nesse viés*, *Portanto* — e intraparágrafos); **C5** (proposta de intervenção respeitando os direitos humanos).',
          '**Esqueleto seguro em 4 parágrafos:** (1) **Introdução** (6–7 linhas): repertório sociocultural + contextualização do recorte temático + **tese explícita** apontando **Argumento 1 e Argumento 2**. (2) **Desenvolvimento 1** (8–9 linhas): tópico frasal + repertório + explicação crítica da causa/consequência + fechamento. (3) **Desenvolvimento 2** (8–9 linhas): mesma estrutura articulada ao segundo argumento. (4) **Conclusão** (7–8 linhas): conectivo conclusivo + retomada da tese + **proposta de intervenção completa**.',
          '**Os 5 elementos obrigatórios da Proposta de Intervenção (C5):** (1) **Agente** (QUEM vai fazer — evite "a sociedade" vago; prefira Ministério específico, escolas, prefeituras); (2) **Ação** (O QUÊ será feito); (3) **Meio/Modo** (COMO, por qual instrumento — *por meio de...*, *mediante...*); (4) **Finalidade/Efeito** (PARA QUÊ — *a fim de...*, *com o intuito de...*); (5) **Detalhamento** (informação extra que especifica qualquer um dos 4 anteriores — ex.: função do agente entre travessões ou exemplo concreto da ação).',
          '**Exemplo real de C5 completa:** *"Portanto, o **Ministério da Educação** — órgão responsável pela formulação de políticas pedagógicas nacionais [DETALHAMENTO DO AGENTE] — deve **implementar oficinas obrigatórias de educação midiática** [AÇÃO], **por meio da atualização curricular e da capacitação docente nas redes públicas** [MEIO/MODO], **a fim de formar leitores críticos capazes de identificar desinformação desde o Ensino Fundamental** [FINALIDADE]."*',
        ],
        keyPoint:
          'Não jogue repertório "enfeite": após citar um filósofo, lei ou obra, escreva **1 ou 2 frases conectando diretamente** essa ideia ao problema discutido no Brasil.',
        keyFiguresOrConcepts: ['C1 a C5 (200 pts cada)', 'Repertório produtivo', 'Operadores argumentativos', '5 elementos da intervenção'],
      },
    ],
    glossary: [
      { term: 'Antropofagia Cultural', definition: 'Ideia de Oswald de Andrade (1928) de "devorar" criticamente influências estrangeiras para criar arte genuinamente brasileira.' },
      { term: 'Fluxo de Consciência', definition: 'Técnica narrativa (marcante em Clarice Lispector) que mergulha no fluxo desordenado de pensamentos e sensações do personagem.' },
      { term: 'Epifania', definition: 'Momento súbito de revelação existencial ou compreensão profunda desencadeado por um detalhe simples do cotidiano.' },
      { term: 'Tópico Frasal', definition: 'Primeira frase do parágrafo de desenvolvimento, que apresenta claramente a ideia central que será defendida naquele bloco.' },
      { term: 'Operador Argumentativo', definition: 'Conectivo que sinaliza a relação lógica entre ideias (ex.: entretanto, ademais, sob essa ótica, portanto).' },
    ],
    consequences: [
      'Repertório literário brasileiro pronto para ser mobilizado produtivamente na Competência 2 da redação.',
      'Domínio técnico direto do critério que mais diferencia notas altas no ENEM e vestibulares.',
    ],
    reviewQuestions: [
      {
        question: 'Quais são os cinco elementos obrigatórios da proposta de intervenção completa (C5)?',
        answer: 'Agente (quem executa), ação (o que fazer), meio/modo (por qual instrumento), finalidade/efeito (para quê) e detalhamento de um desses quatro elementos.',
      },
      {
        question: 'Qual a principal diferença temática e estilística entre a 1ª geração modernista (1922) e a 2ª geração (1930)?',
        answer: 'A 1ª geração priorizou ruptura formal, humor, verso livre e afirmação identitária/antropofágica; a 2ª consolidou as inovações com tom mais reflexivo, existencial e de denúncia social da seca, pobreza e crise política (Graciliano Ramos, Drummond).',
      },
      {
        question: 'Por que dizer "o Governo deve resolver o problema com investimentos" tira nota baixa na Competência 5?',
        answer: 'Porque está genérica e incompleta: falta detalhar qual órgão/ação concreta será executada, por qual meio prático e com qual finalidade específica.',
      },
    ],
  },

  // ===================== INGLÊS (EF / EM) =====================
  {
    id: 'ef6-ing-bases-leitura',
    gradeId: 'ef-6',
    subjectId: 'ingles',
    title: 'Verb To Be, Cognatos e Estratégias de Leitura',
    bnccCodes: ['EF06LI08', 'EF06LI19'],
    estimatedMinutes: 28,
    summary:
      'Skimming, scanning, cognatos e falsos cognatos, além do uso seguro do verbo To Be e Simple Present.',
    context:
      'Você não precisa traduzir cada palavra para entender um texto em inglês: contexto, palavras parecidas com o português e verbos-chave entregam a ideia central rapidamente.',
    acts: [
      {
        id: 'ef6-ing-1-ato-1',
        label: 'Ato 1',
        title: 'Skimming, Scanning e Falsos Cognatos',
        paragraphs: [
          'Skimming é a leitura rápida para captar o assunto geral (título, subtítulo, imagens). Scanning é a busca direcionada por dados específicos (datas, nomes, números).',
          'Atenção aos falsos cognatos (false friends): "pretend" significa fingir (não pretender), "push" é empurrar (não puxar), "parents" significa pais (mãe e pai, não parentes — que são relatives).',
        ],
        keyPoint:
          'Dica de ouro: "actually" = na verdade (e não atualmente, que é "currently").',
        keyFiguresOrConcepts: ['Skimming', 'Scanning', 'False friends'],
      },
    ],
    glossary: [
      { term: 'Cognato', definition: 'Palavra com grafia e significado semelhantes em dois idiomas (ex.: information / informação).' },
    ],
    consequences: ['Confiança imediata para interpretar textos, artigos e músicas em inglês.'],
    reviewQuestions: [
      {
        question: 'O que significa a frase "They pretend to be rich"?',
        answer: '"Eles fingem ser ricos" ("pretend" é falso cognato de pretender).',
      },
    ],
  },
  {
    id: 'ef7-ing-passado-rotina',
    gradeId: 'ef-7',
    subjectId: 'ingles',
    title: 'Simple Present, Simple Past e Conectores Básicos',
    bnccCodes: ['EF07LI04', 'EF07LI15', 'EF07LI18'],
    estimatedMinutes: 42,
    summary:
      'Rotinas e fatos no Simple Present (auxiliares do/does), ações concluídas no Simple Past (verbos regulares e irregulares, auxiliar did) e interpretação de biografias e notícias curtas.',
    context:
      'Saber diferenciar o que acontece sempre (rotina) do que já acabou no passado é essencial para ler notícias, relatos pessoais, tirinhas e textos de prova em inglês.',
    acts: [
      {
        id: 'ef7-ing-1-ato-1',
        label: 'Ato 1',
        title: 'Simple Present vs. Simple Past: A Regra de Ouro dos Auxiliares',
        paragraphs: [
          'O **Simple Present** expressa rotinas, hábitos e verdades gerais (palavras-chave: *always*, *every day*, *usually*). Na afirmativa, acrescenta-se **-s / -es / -ies** ao verbo apenas para **he, she, it** (*She studies every night*). Nas perguntas e negativas, entram os auxiliares **do** (I, you, we, they) e **does** (he, she, it) — e o verbo volta à **forma normal sem -s** (*Does she study?* / *She does not study.*).',
          'O **Simple Past** expressa ações **iniciadas e concluídas** em um tempo definido no passado (*yesterday*, *last week*, *in 1998*). Os **verbos regulares** recebem **-ed** (*played*, *watched*, *studied*), enquanto os **irregulares** mudam de forma (*go → went*, *buy → bought*, *see → saw*, *have → had*, *make → made*).',
          'Atenção à regra que mais cai em prova: nas frases negativas (**didn’t / did not**) e interrogativas (**Did...?**) no passado, o verbo principal **volta sempre para a forma base** (*Did you go?* — e nunca *Did you went?*).',
        ],
        keyPoint:
          'Dica infalível: apareceu **DO / DOES / DID** na frase? O verbo principal fica **"pelado"** (na forma base, sem **-s** e sem **-ed**)!',
        keyFiguresOrConcepts: ['Do / Does', 'Did + verbo base', 'Verbos regulares (-ed)', 'Irregulares (went, saw, bought)'],
      },
      {
        id: 'ef7-ing-1-ato-2',
        label: 'Ato 2',
        title: 'Conectores de Tempo e Leitura de Biografias e Tirinhas',
        paragraphs: [
          'Para organizar uma história em inglês, observe os **sequenciadores**: *first* (primeiro), *then* (então), *after that* (depois disso), *while* (enquanto), *because* (porque) e *finally* (finalmente). Eles ajudam a entender a **ordem dos acontecimentos** mesmo sem traduzir cada palavra.',
          'Em provas de 7º ano, **tirinhas e biografias** costumam misturar fala direta com expressões de tempo (*ago* = atrás, ex.: *two years ago*). Identifique primeiro **quem** pratica a ação, **quando** ela ocorreu (olhando o verbo) e **qual a relação lógica** (causa, oposição ou consequência).',
        ],
        keyPoint:
          'Expressão que confunde brasileiros: **"ago"** vem sempre **DEPOIS** do tempo (*five days ago* = cinco dias atrás).',
        keyFiguresOrConcepts: ['First / Then / Finally', 'Because vs. But', 'Ago (tempo atrás)', 'Leitura de tirinhas'],
      },
    ],
    glossary: [
      { term: 'Verbo Regular', definition: 'Verbo que forma o passado simples apenas recebendo a terminação -ed (ex.: work → worked, study → studied).' },
      { term: 'Verbo Irregular', definition: 'Verbo que possui forma própria no passado sem seguir a regra do -ed (ex.: go → went, eat → ate).' },
      { term: 'Verbo Auxiliar', definition: 'Palavra como do, does ou did que marca o tempo verbal em perguntas e negativas sem precisar ser traduzida literalmente.' },
    ],
    consequences: [
      'Domínio dos dois tempos verbais mais frequentes em provas escolares e textos cotidianos.',
      'Base direta para ler relatos históricos, notícias e biografias em inglês.',
    ],
    reviewQuestions: [
      {
        question: 'Qual é o erro na frase "Did you went to school yesterday?" e como corrigi-la?',
        answer: 'Com o auxiliar "did" o verbo principal volta à forma base. A forma correta é "Did you go to school yesterday?".',
      },
      {
        question: 'Em qual sujeito do Simple Present o verbo afirmativo recebe -s, -es ou -ies?',
        answer: 'Na 3ª pessoa do singular: he, she e it (ex.: He works, She watches, It rains).',
      },
      {
        question: 'Como se traduz a expressão "three years ago"?',
        answer: '"Três anos atrás".',
      },
    ],
  },
  {
    id: 'ef8-ing-comparativos-futuro',
    gradeId: 'ef-8',
    subjectId: 'ingles',
    title: 'Comparativos, Superlativos e Expressões de Futuro (Will vs. Going To)',
    bnccCodes: ['EF08LI06', 'EF08LI14', 'EF08LI15'],
    estimatedMinutes: 42,
    summary:
      'Como comparar qualidades em inglês (comparatives e superlatives, incluindo irregulares), a diferença exata entre will e be going to no futuro e quantificadores (much, many, a lot of).',
    context:
      'Comparar produtos, cidades, dados científicos e expressar previsões ou planos futuros são competências indispensáveis para interpretar propagandas, gráficos e reportagens em língua inglesa.',
    acts: [
      {
        id: 'ef8-ing-1-ato-1',
        label: 'Ato 1',
        title: 'Comparativos e Superlativos (Regra dos Adjetivos Curtos e Longos)',
        paragraphs: [
          'Com **adjetivos curtos** (1 sílaba, ou 2 terminadas em -y), usamos sufixo: no **comparativo** adicionamos **-er + than** (*taller than*, *happier than*); no **superlativo** usamos **the + -est** (*the tallest*, *the happiest*).',
          'Com **adjetivos longos** (2 ou mais sílabas, como *expensive*, *interesting*, *important*), **não** adicionamos sufixo: no **comparativo** usamos **more / less + adjetivo + than** (*more expensive than*); no **superlativo** usamos **the most / the least + adjetivo** (*the most important*).',
          '**Irregulares obrigatórios de prova:** *good → better → the best* (bom / melhor / o melhor); *bad → worse → the worst* (ruim / pior / o pior); *far → farther/further → the farthest/furthest* (longe).',
        ],
        keyPoint:
          'Nunca diga *"more better"* nem *"most tallest"*! Ou usa a forma **-er/-est** (curto), ou **more/most** (longo) — nunca os dois juntos.',
        keyFiguresOrConcepts: ['Short: -er / the -est', 'Long: more / the most', 'Good → Better → Best', 'Bad → Worse → Worst'],
      },
      {
        id: 'ef8-ing-1-ato-2',
        label: 'Ato 2',
        title: 'Futuro em Inglês: Will vs. Going To',
        paragraphs: [
          'Usamos **be going to + verbo** para **planos já decididos antes da fala** (*I am going to study tonight*) e **previsões baseadas em evidência visível agora** (*Look at those dark clouds! It is going to rain.*).',
          'Usamos **will + verbo** para **decisões tomadas no exato momento da fala** (*The phone is ringing — I will answer it*), **promessas/ofertas** (*I will help you*) e **previsões gerais/opiniões** (*I think Brazil will win*). Na negativa, *will not* vira **won’t**.',
        ],
        keyPoint:
          'Resumo rápido: **evidência / plano pronto** = **going to** · **decisão na hora / promessa / opinião** = **will**.',
        keyFiguresOrConcepts: ['Will (espontâneo)', 'Going to (planejado)', 'Won’t (will not)', 'Much (incontável) vs. Many (contável)'],
      },
    ],
    glossary: [
      { term: 'Substantivo Contável vs. Incontável', definition: 'Contáveis têm plural e usam many/few (books, apples); incontáveis não têm plural e usam much/little (water, money, time).' },
      { term: 'Superlativo', definition: 'Forma gramatical que destaca o grau máximo ou mínimo de uma característica em todo um grupo (ex.: the largest river).' },
    ],
    consequences: [
      'Precisão para analisar gráficos comparativos, campanhas publicitárias e textos de opinião.',
      'Elimina um dos erros mais comuns de brasileiros em redações e provas de inglês.',
    ],
    reviewQuestions: [
      {
        question: 'Qual é o comparativo e o superlativo corretos do adjetivo "good"?',
        answer: 'Comparativo: better (than). Superlativo: the best.',
      },
      {
        question: 'Ao olhar nuvens muito escuras no céu, qual forma de futuro é mais adequada: "It will rain" ou "It is going to rain"?',
        answer: '"It is going to rain", pois trata-se de uma previsão baseada em uma evidência visível no momento.',
      },
      {
        question: 'Quando usar "many" e quando usar "much"?',
        answer: '"Many" é usado com substantivos contáveis no plural (many students); "much" com incontáveis (much water, much time).',
      },
    ],
  },
  {
    id: 'ef9-ing-modal-condicionais',
    gradeId: 'ef-9',
    subjectId: 'ingles',
    title: 'Tempos Verbais, Modal Verbs e Conectivos Argumentativos',
    bnccCodes: ['EF09LI08', 'EF09LI14'],
    estimatedMinutes: 30,
    summary:
      'Simple Past vs. Present Perfect, verbos modais (can, should, must, might) e conectivos essenciais (however, although, therefore).',
    context:
      'No ENEM e na leitura científica, conectivos e verbos modais indicam exatamente o tom de certeza, obrigação, contraste ou hipótese do autor.',
    acts: [
      {
        id: 'ef9-ing-1-ato-1',
        label: 'Ato 1',
        title: 'Modal Verbs e Linking Words Essenciais',
        paragraphs: [
          'Modal verbs alteram o sentido do verbo principal: CAN (capacidade/permissão), SHOULD (conselho), MUST (obrigação/dedução forte), MAY/MIGHT (possibilidade).',
          'Linking words mais cobradas: HOWEVER / NEVERTHELESS (porém), ALTHOUGH / EVEN THOUGH (embora), THEREFORE / THUS (portanto), DESPITE (apesar de).',
        ],
        keyPoint:
          'Present Perfect (have/has + particípio) liga o passado ao presente — ações sem tempo definido ou que continuam acontecendo.',
        keyFiguresOrConcepts: ['Must vs. Should', 'However vs. Although', 'Present Perfect'],
      },
    ],
    glossary: [
      { term: 'Linking Words', definition: 'Conectivos que sinalizam relações de oposição, causa, consequência ou adição em textos em inglês.' },
    ],
    consequences: ['Aumenta drasticamente a taxa de acerto em questões de interpretação textual.'],
    reviewQuestions: [
      {
        question: 'Qual conectivo equivale a "embora" em português?',
        answer: 'Although (ou even though).',
      },
    ],
  },
  {
    id: 'em1-ing-leitura-perfeitos',
    gradeId: 'em-1',
    subjectId: 'ingles',
    title: 'Present Perfect, Voz Passiva e Estratégias de Leitura Crítica',
    bnccCodes: ['EM13LGG401', 'EM13LGG403'],
    estimatedMinutes: 48,
    summary:
      'Diferença definitiva entre Simple Past e Present Perfect (since, for, yet, already, ever), construção e uso da Voz Passiva em textos científicos e técnicas de inferência lexical.',
    context:
      'Na 1ª série do Ensino Médio, o foco passa a ser compreender artigos científicos, notícias internacionais e infográficos — gêneros que usam intensivamente Present Perfect e Voz Passiva.',
    acts: [
      {
        id: 'em1-ing-1-ato-1',
        label: 'Ato 1',
        title: 'Present Perfect vs. Simple Past: A Ponte com o Presente',
        paragraphs: [
          'O **Present Perfect** é formado por **have / has + Particípio Passado** (3ª coluna dos verbos, ex.: *written*, *seen*, *done*). Ao contrário do **Simple Past** (que encerra o fato em uma data exata no passado: *in 2020*, *yesterday*), o Present Perfect **conecta o passado ao presente**.',
          'Ele aparece em 3 situações clássicas: (1) **experiência de vida sem data** (*Have you ever visited Bahia?*); (2) **ação que começou no passado e continua** (*She has lived here for 5 years* / *since 2021*); (3) **fato recente com reflexo agora** (*I have just finished the test*).',
          '**Marcadores-chave de prova:** **for** indica *duração* (*for two hours*); **since** indica *ponto inicial* (*since 2019*); **already** = já (em afirmativas); **yet** = já (em perguntas) ou ainda não (no final de negativas).',
        ],
        keyPoint:
          'Apareceu **data fechada no passado** (*yesterday, last year, in 1994*)? Use **Simple Past**. Sem data ou usando **since / for / yet / already / ever**? Use **Present Perfect**!',
        keyFiguresOrConcepts: ['have/has + particípio', 'For (duração) vs. Since (início)', 'Already vs. Yet', 'Ever (experiência)'],
      },
      {
        id: 'em1-ing-1-ato-2',
        label: 'Ato 2',
        title: 'Voz Passiva (Passive Voice) em Artigos Científicos e Notícias',
        paragraphs: [
          'Na **Voz Passiva**, o foco sai de *quem fez* a ação e vai para *quem/o quê sofreu* a ação — estrutura dominante em textos acadêmicos e manchetes (*"A new vaccine **was developed**"*). A fórmula é sempre **verbo TO BE (no tempo desejado) + Particípio Passado**.',
          'Exemplos em tempos diferentes: Presente (*English **is spoken** worldwide*); Passado (*The book **was written** in 1949*); Futuro (*The results **will be announced** tomorrow*); Present Perfect (*Many species **have been protected***).',
        ],
        keyPoint:
          'Viu **to be + particípio** (geralmente com **by** indicando o agente)? Trata-se de **Voz Passiva** — traduza como "é feito / foi descoberto / será anunciado".',
        keyFiguresOrConcepts: ['be + particípio passado', 'Agente com "by"', 'Foco no objeto', 'Textos científicos'],
      },
    ],
    glossary: [
      { term: 'Particípio Passado', definition: 'Terceira forma verbal em inglês (ex.: write / wrote / written), usada no Present Perfect e na Voz Passiva.' },
      { term: 'Inferência Lexical', definition: 'Técnica de descobrir o sentido de uma palavra desconhecida analisando prefixos, sufixos e o contexto das frases vizinhas.' },
    ],
    consequences: [
      'Prepara diretamente para a leitura de resumos científicos, notícias e textos de vestibulares.',
      'Aumenta a velocidade e a precisão de interpretação sem depender de tradução literal.',
    ],
    reviewQuestions: [
      {
        question: 'Qual a diferença de uso entre "for" e "since" com o Present Perfect?',
        answer: '"For" indica o tempo total de duração (ex.: for 3 years); "since" indica o momento exato de início (ex.: since 2023).',
      },
      {
        question: 'Passe a frase ativa "Scientists discovered a new planet" para a voz passiva.',
        answer: '"A new planet was discovered by scientists."',
      },
      {
        question: 'Por que a frase "I have seen him yesterday" está gramaticalmente incorreta?',
        answer: 'Porque "yesterday" determina um tempo fechado no passado, exigindo Simple Past: "I saw him yesterday".',
      },
    ],
  },
  {
    id: 'em2-ing-reported-condicionais',
    gradeId: 'em-2',
    subjectId: 'ingles',
    title: 'If Clauses (Condicionais), Reported Speech e Phrasal Verbs',
    bnccCodes: ['EM13LGG402', 'EM13LGG403'],
    estimatedMinutes: 48,
    summary:
      'As quatro estruturas condicionais (Zero, First, Second e Third Conditionals), transformação do discurso direto para o indireto (Reported Speech) e principais phrasal verbs de prova.',
    context:
      'No 2º ano do Ensino Médio, compreender hipóteses, arrependimentos, citações jornalísticas e verbos frasais (cujo sentido muda com a preposição) destrava a leitura de textos autênticos avançados.',
    acts: [
      {
        id: 'em2-ing-1-ato-1',
        label: 'Ato 1',
        title: 'As 4 If Clauses (Condicionais) Sem Decorar à Toa',
        paragraphs: [
          '**Zero Conditional** (verdade científica/regra geral): *If + Present Simple, Present Simple* (*If you heat ice, it melts*). **First Conditional** (possibilidade real no futuro): *If + Present Simple, **will** + verbo* (*If it rains, I will stay home*).',
          '**Second Conditional** (hipótese imaginária ou improvável no presente): *If + **Simple Past**, **would** + verbo* (*If I won the lottery, I would travel* — atenção: com o verbo *to be*, prefere-se **were** para todos os sujeitos: *If I were you...*).',
          '**Third Conditional** (arrependimento ou situação impossível no passado): *If + **Past Perfect (had + particípio)**, **would have + particípio*** (*If she had studied, she would have passed*).',
        ],
        keyPoint:
          'Escadinha mágica das condicionais: **Zero** (Presente → Presente) · **1ª** (Presente → Will) · **2ª** (Passado → Would) · **3ª** (Had + part. → Would have + part.).',
        keyFiguresOrConcepts: ['Zero/First Conditional', 'Second (If I were...)', 'Third (regret)', 'Would / Could'],
      },
      {
        id: 'em2-ing-1-ato-2',
        label: 'Ato 2',
        title: 'Reported Speech (Discurso Indireto) e Phrasal Verbs Essenciais',
        paragraphs: [
          'No **Reported Speech**, quando relatamos o que outra pessoa disse no passado (*She said that...* / *He told me that...*), os verbos geralmente **recuam um tempo verbal** (backshift): Present Simple → Simple Past (*"I like coffee"* → *He said he **liked** coffee*); *will → would*; *can → could*; Simple Past → Past Perfect (*had + particípio*).',
          '**Phrasal verbs** juntam verbo + preposição/advérbio criando um **novo significado** que não pode ser traduzido ao pé da letra: **give up** (desistir), **look after** (cuidar de), **look forward to** (aguardar ansiosamente), **find out** (descobrir), **run out of** (ficar sem), **carry on** (continuar) e **put off** (adiar).',
        ],
        keyPoint:
          'Diferença clássica em provas: **say** não precisa de objeto direto (*She said that...*), enquanto **tell** exige quem ouviu (*She **told me** that...*).',
        keyFiguresOrConcepts: ['Say vs. Tell', 'Backshift verbal', 'Give up / Put off / Find out', 'Run out of'],
      },
    ],
    glossary: [
      { term: 'Phrasal Verb', definition: 'Combinação de verbo com preposição ou advérbio cujo sentido conjunto costuma ser diferente da tradução isolada das palavras.' },
      { term: 'Backshift', definition: 'Recuo automático de um tempo verbal ao transformar uma fala direta em discurso indireto introduzido por verbo no passado.' },
    ],
    consequences: [
      'Reconhecimento imediato de hipóteses, ironias e citações em notícias, músicas e provas do ENEM.',
      'Amplia o vocabulário idiomático real usado por falantes nativos.',
    ],
    reviewQuestions: [
      {
        question: 'Complete corretamente a Second Conditional: "If I ____ (be) you, I ____ (take) the course."',
        answer: '"If I were you, I would take the course." (Na Second Conditional usa-se were/past na condição e would + verbo no resultado.)',
      },
      {
        question: 'O que significam os phrasal verbs "give up", "find out" e "put off"?',
        answer: 'Give up = desistir; find out = descobrir; put off = adiar.',
      },
      {
        question: 'Qual frase está correta: "She said me the truth" ou "She told me the truth"?',
        answer: '"She told me the truth" (o verbo tell exige o destinatário logo em seguida; say exigiria "to me").',
      },
    ],
  },
  {
    id: 'em3-ing-interpretacao-enem',
    gradeId: 'em-3',
    subjectId: 'ingles',
    title: 'Interpretação Crítica em Língua Inglesa e Cultura Global',
    bnccCodes: ['EM13LGG403'],
    estimatedMinutes: 30,
    summary:
      'Análise de charges, poemas, campanhas sociais e artigos internacionais usando leitura contextual e inferência.',
    context:
      'Na prova de Língua Estrangeira, entender a ironia, o público-alvo e a tese central vale mais do que memorizar exceções gramaticais isoladas.',
    acts: [
      {
        id: 'em3-ing-1-ato-1',
        label: 'Ato 1',
        title: 'Leitura Estratégica de Textos Autênticos',
        paragraphs: [
          'Comece lendo o enunciado em português e observando a fonte do texto (jornal científico, ONG, cartum, música). Isso ativa seu conhecimento prévio antes mesmo de traduzir frases.',
          'Observe palavras de contraste (but, yet, however): frequentemente a resposta correta da questão está exatamente na frase após o conectivo de virada.',
        ],
        keyPoint:
          'Fonte + título + conectivos de oposição geralmente revelam a tese do autor em segundos.',
        keyFiguresOrConcepts: ['Inferência', 'Análise de fonte', 'Ideia principal vs. detalhe'],
      },
    ],
    glossary: [
      { term: 'Inferência', definition: 'Conclusão lógica deduzida a partir de pistas explícitas do texto, mesmo sem estar escrita literalmente.' },
    ],
    consequences: ['Agilidade e precisão em provas e leitura acadêmica internacional.'],
    reviewQuestions: [
      {
        question: 'Por que ler a referência/fonte no rodapé do texto ajuda tanto na interpretação?',
        answer: 'Porque revela o gênero, o contexto histórico e o possível posicionamento editorial do autor.',
      },
    ],
  },

  // ===================== ARTE & EDUCAÇÃO FÍSICA (EF) =====================
  {
    id: 'ef6-art-elementos-patrimonio',
    gradeId: 'ef-6',
    subjectId: 'arte',
    title: 'Elementos Visuais, Música e Patrimônio Cultural',
    bnccCodes: ['EF69AR01', 'EF69AR34'],
    estimatedMinutes: 28,
    summary:
      'Ponto, linha, cor, forma e textura nas artes visuais; parâmetros do som e a diferença entre patrimônio material e imaterial no Brasil.',
    context:
      'Arte não é apenas pintura em museu: está no frevo pernambucano, na capoeira, no grafite urbano, no cinema e nos grafismos indígenas.',
    acts: [
      {
        id: 'ef6-art-1-ato-1',
        label: 'Ato 1',
        title: 'Patrimônio Material e Imaterial',
        paragraphs: [
          'Patrimônio material abrange bens físicos tangíveis (centros históricos como Ouro Preto, igrejas, esculturas, sítios arqueológicos).',
          'Patrimônio imaterial engloba saberes, celebrações, ofícios e formas de expressão vivos (roda de capoeira, frevo, samba de roda, modos de fazer o queijo minas artesanal).',
        ],
        keyPoint:
          'A UNESCO e o IPHAN protegem tanto bens de pedra e cal quanto tradições culturais transmitidas entre gerações.',
        keyFiguresOrConcepts: ['IPHAN', 'UNESCO', 'Patrimônio material vs. imaterial'],
      },
      {
        id: 'ef6-art-1-ato-2',
        label: 'Ato 2',
        title: 'Elementos das Artes Visuais e Parâmetros do Som',
        paragraphs: [
          'Toda imagem visual é construída a partir de elementos básicos: **ponto** (menor unidade visual), **linha** (define contornos, direção e movimento), **forma** (geométrica ou orgânica), **textura** (aparência tátil da superfície) e **cor** (dividida em primárias — azul, amarelo e vermelho/magenta — secundárias, quentes e frias).',
          'Na **música**, quatro **parâmetros do som** organizam o que ouvimos: **altura** (grave ou agudo), **intensidade** (forte ou fraco/volume), **duração** (curto ou longo) e **timbre** (a "identidade" sonora que permite diferenciar um violão de um piano tocando a mesma nota).',
        ],
        keyPoint:
          'Não confunda **altura** com **volume**! Altura = grave/agudo; **Intensidade** = forte/fraco (o que no dia a dia chamamos de volume).',
        keyFiguresOrConcepts: ['Ponto, linha, forma, textura', 'Cores quentes e frias', 'Altura vs. Intensidade', 'Timbre'],
      },
    ],
    glossary: [
      { term: 'IPHAN', definition: 'Instituto do Patrimônio Histórico e Artístico Nacional, órgão brasileiro responsável por tombar e preservar bens culturais.' },
      { term: 'Timbre', definition: 'Qualidade sonora única que permite distinguir a fonte do som (voz humana, flauta, guitarra) mesmo na mesma nota e volume.' },
      { term: 'Cores Complementares', definition: 'Cores opostas no círculo cromático (ex.: azul e laranja, vermelho e verde) que criam máximo contraste quando colocadas lado a lado.' },
    ],
    consequences: [
      'Valorização da diversidade artística afro-brasileira, indígena e popular.',
      'Alfabetização visual e sonora para analisar obras, cartazes, quadrinhos e trilhas musicais.',
    ],
    reviewQuestions: [
      {
        question: 'A Roda de Capoeira é classificada como patrimônio material ou imaterial?',
        answer: 'Patrimônio imaterial (cultural intangível), pois envolve música, movimento, oralidade e saberes transmitidos coletivamente.',
      },
      {
        question: 'Qual é a diferença entre altura e intensidade do som na música?',
        answer: 'Altura define se o som é grave ou agudo (frequência); intensidade define se é forte ou fraco (volume/amplitude).',
      },
    ],
  },
  {
    id: 'ef7-art-brasileira-matrizes',
    gradeId: 'ef-7',
    subjectId: 'arte',
    title: 'Arte Brasileira: Matrizes Indígenas, Afro-Brasileiras e Barroco Mineiro',
    bnccCodes: ['EF69AR01', 'EF69AR33', 'EF69AR34'],
    estimatedMinutes: 45,
    summary:
      'A riqueza dos grafismos indígenas e da cerâmica marajoara, a estética afro-brasileira (música, dança e oralidade) e o auge do Barroco Mineiro com Aleijadinho e Mestre Ataíde.',
    context:
      'A arte produzida no Brasil nasce do encontro — e muitas vezes do conflito — entre saberes indígenas originários, tradições africanas trazidas pela diáspora e referências europeias transformadas localmente.',
    acts: [
      {
        id: 'ef7-art-1-ato-1',
        label: 'Ato 1',
        title: 'Arte Indígena e Afro-Brasileira: Estética, Identidade e Resistência',
        paragraphs: [
          'Na **arte indígena**, beleza e utilidade caminham juntas: **grafismos corporais** (pintura com jenipapo e urucum que comunicam idade, clã e celebração), **cestaria**, **arte plumária** e a milenar **cerâmica marajoara e tapajônica** mostram grande domínio geométrico e simbólico — nunca devem ser reduzidos a estereótipos ou "fantasias".',
          'As **matrizes afro-brasileiras** moldaram profundamente a cultura do país na música (samba, maracatu, jongo, ijexá, uso da polirritmia e tambores), nas danças e cortejos, nas religiões de matriz africana, na capoeira e nas artes visuais contemporâneas — preservando memória e resistência diante da escravidão.',
        ],
        keyPoint:
          'Os grafismos indígenas são uma **linguagem visual completa**: cada padrão geométrico carrega significados ligados à natureza, à memória e à organização da aldeia.',
        keyFiguresOrConcepts: ['Cerâmica marajoara', 'Grafismos (jenipapo/urucum)', 'Polirritmia', 'Maracatu e Samba'],
      },
      {
        id: 'ef7-art-1-ato-2',
        label: 'Ato 2',
        title: 'Barroco Mineiro: Aleijadinho, Mestre Ataíde e Ouro Preto',
        paragraphs: [
          'No século XVIII, durante o ciclo do ouro em Minas Gerais, floresceu o **Barroco Brasileiro** (e o Rococó mineiro), marcado por drama emocional, curvas dinâmicas, contraste de **luz e sombra (claro-escuro)** e uso exuberante de ouro e talha em madeira.',
          'O grande escultor e arquiteto **Antônio Francisco Lisboa, o Aleijadinho** (filho de um mestre-de-obras português com uma mulher negra escravizada), criou obras monumentais em **pedra-sabão** e cedro, como os **Doze Profetas** no Santuário de Bom Jesus de Matosinhos (Congonhas/MG) e a Igreja de São Francisco de Assis em Ouro Preto.',
          'Na pintura, **Mestre Ataíde** inovou ao pintar anjos e Nossa Senhora com traços **mestiços e brasileiros** nos tetos ilusionistas (perspectiva em *trompe-l’œil*) das igrejas mineiras.',
        ],
        keyPoint:
          'Três marcas do Barroco Mineiro em prova: **pedra-sabão** (Aleijadinho) · **perspectiva celeste com rostos brasileiros** (Mestre Ataíde) · **dramaticidade e curvas douradas**.',
        keyFiguresOrConcepts: ['Aleijadinho (Doze Profetas)', 'Pedra-sabão', 'Mestre Ataíde', 'Claro-escuro'],
      },
    ],
    glossary: [
      { term: 'Claro-Escuro (Chiaroscuro)', definition: 'Técnica barroca de forte contraste entre áreas muito iluminadas e sombras profundas para criar drama e volume.' },
      { term: 'Cerâmica Marajoara', definition: 'Tradição artística pré-colonial da Ilha de Marajó (PA), famosa por vasos e urnas funerárias com padrões geométricos complexos.' },
      { term: 'Polirritmia', definition: 'Combinação simultânea de dois ou mais ritmos diferentes, muito presente nas músicas afro-brasileiras.' },
    ],
    consequences: [
      'Compreensão crítica da formação cultural plural do Brasil e do patrimônio tombado de Minas Gerais.',
      'Repertório sólido para questões de Linguagens e Ciências Humanas sobre identidade nacional.',
    ],
    reviewQuestions: [
      {
        question: 'Qual material característico foi amplamente esculpido por Aleijadinho nas obras de Congonhas e Ouro Preto?',
        answer: 'A pedra-sabão (esteatito), abundante em Minas Gerais e fácil de entalhar em detalhes finos.',
      },
      {
        question: 'O que diferenciou as pinturas de tetos feitas por Mestre Ataíde dos modelos europeus tradicionais?',
        answer: 'Ele retratou anjos e figuras sacras com traços mestiços e feições brasileiras, além de dominar a perspectiva ilusionista.',
      },
      {
        question: 'Por que os grafismos indígenas não são apenas "enfeites"?',
        answer: 'Porque funcionam como códigos visuais que comunicam pertencimento social, rituais, faixas etárias e visões de mundo.',
      },
    ],
  },
  {
    id: 'ef8-art-teatro-danca-urbana',
    gradeId: 'ef-8',
    subjectId: 'arte',
    title: 'Teatro, Dança Moderna e Arte Urbana: Do Palco ao Grafite',
    bnccCodes: ['EF69AR09', 'EF69AR24', 'EF69AR31'],
    estimatedMinutes: 42,
    summary:
      'Linguagem teatral (cena, drama, tragédia, comédia e Augusto Boal), evolução da dança (clássica, moderna e popular) e o papel político e estético do grafite e do hip-hop na cidade.',
    context:
      'A arte não vive apenas em galerias fechadas: ela ocupa o palco das praças, os corpos em movimento e os muros das metrópoles para dialogar com as desigualdades e memórias urbanas.',
    acts: [
      {
        id: 'ef8-art-1-ato-1',
        label: 'Ato 1',
        title: 'Linguagem Teatral e o Teatro do Oprimido (Augusto Boal)',
        paragraphs: [
          'O **teatro** une ação dramática, espaço cênico, figurino, iluminação, sonoplastia e a presença viva do **espectador**. Desde a Grécia Antiga, destacam-se a **tragédia** (conflitos humanos profundos e destino) e a **comédia** (crítica social pelo humor).',
          'No Brasil, o dramaturgo **Augusto Boal** criou o **Teatro do Oprimido**, um método mundialmente reconhecido em que a plateia deixa de ser passiva e entra em cena como **"espect-ator"** para testar soluções reais contra opressões e injustiças sociais.',
        ],
        keyPoint:
          'Ideia central de **Augusto Boal**: quebrar a **"quarta parede"** para transformar o público passivo em **espect-ator** consciente e transformador.',
        keyFiguresOrConcepts: ['Tragédia vs. Comédia', 'Quarta parede', 'Augusto Boal', 'Teatro do Oprimido'],
      },
      {
        id: 'ef8-art-1-ato-2',
        label: 'Ato 2',
        title: 'Dança Moderna, Hip-Hop e Grafite vs. Pichação',
        paragraphs: [
          'Enquanto o **balé clássico** valoriza rigor técnico, leveza e verticalidade, a **dança moderna e contemporânea** (Isadora Duncan, Martha Graham, Pina Bausch e grupos brasileiros como Deborah Colker e Grupo Corpo) libera o corpo para explorar o peso no chão, a improvisação e emoções reais.',
          'Nas cidades, o movimento **Hip-Hop** articula 4 pilares: **MC (rap)**, **DJ**, **breakdance** e **grafite**. Em provas e debates, distingue-se o **grafite** (arte urbana visual com técnica cromática, estética planejada e intervenção crítica — ex.: *Os Gemeos*, *Kobra*) da **pichação** (escrita tipográfica clandestina de demarcação/protesto, geralmente monocromática).',
        ],
        keyPoint:
          'Os 4 elementos do **Hip-Hop**: **Rap (MC)** · **DJ** · **Breakdance** · **Grafite**. Nas provas, grafite é valorizado como **arte pública contemporânea**.',
        keyFiguresOrConcepts: ['Dança contemporânea', '4 pilares do Hip-Hop', 'Grafite (Os Gemeos, Kobra)', 'Intervenção urbana'],
      },
    ],
    glossary: [
      { term: 'Espect-ator', definition: 'Conceito de Augusto Boal que une espectador e ator, convidando o público a subir ao palco e propor transformações.' },
      { term: 'Quarta Parede', definition: 'Parede imaginária que separa os atores no palco do público na plateia.' },
      { term: 'Intervenção Urbana', definition: 'Ação artística realizada no espaço público (muros, praças, pontes) para provocar reflexão no cotidiano das cidades.' },
    ],
    consequences: [
      'Visão crítica sobre ocupação do espaço público, arte periférica e cidadania cultural.',
      'Repertório frequente em questões de Linguagens sobre manifestações urbanas contemporâneas.',
    ],
    reviewQuestions: [
      {
        question: 'O que significa o termo "espect-ator" criado por Augusto Boal?',
        answer: 'É a participação ativa da plateia que entra na cena teatral para debater e ensaiar mudanças para problemas sociais reais.',
      },
      {
        question: 'Quais são os quatro elementos originais da cultura Hip-Hop?',
        answer: 'MC (rap/rimas), DJ (toca-discos/bases), breakdance (dança de rua) e grafite (artes visuais urbanas).',
      },
      {
        question: 'Qual a principal diferença entre a dança clássica e a dança moderna/contemporânea?',
        answer: 'A clássica segue movimentos codificados rígidos e busca leveza/verticalidade; a moderna e contemporânea privilegiam liberdade expressiva, contato com o solo e improvisação.',
      },
    ],
  },
  {
    id: 'ef9-art-vanguardas-contemporanea',
    gradeId: 'ef-9',
    subjectId: 'arte',
    title: 'Vanguardas Europeias, Cinema e Arte Contemporânea',
    bnccCodes: ['EF69AR02', 'EF69AR05', 'EF69AR35'],
    estimatedMinutes: 48,
    summary:
      'As cinco grandes vanguardas do início do século XX (Cubismo, Futurismo, Expressionismo, Dadaísmo e Surrealismo), linguagem cinematográfica e inovações da Arte Contemporânea (Pop Art, ready-made e instalação).',
    context:
      'Diante da fotografia, das fábricas e das Guerras Mundiais, os artistas perceberam que copiar a realidade "como uma foto" não fazia mais sentido — nascia a arte moderna e contemporânea, que desafia o próprio conceito do que é arte.',
    acts: [
      {
        id: 'ef9-art-1-ato-1',
        label: 'Ato 1',
        title: 'As 5 Vanguardas Europeias Que Mudaram a Arte (e a Semana de 1922)',
        paragraphs: [
          '**Cubismo** (Pablo Picasso, *Guernica*; Georges Braque): fragmenta os objetos em formas geométricas mostrando **vários ângulos ao mesmo tempo**. **Futurismo** (Marinetti, Boccioni): exalta a **velocidade**, as máquinas, a indústria e a energia urbana.',
          '**Expressionismo** (Edvard Munch, *O Grito*): distorce cores e formas para extravasar **angústia, medo e emoções internas**. **Dadaísmo** (Marcel Duchamp, *A Fonte* — um urinol assinado como **ready-made**): usa humor absurdo e provocação contra a razão burguesa e a Primeira Guerra.',
          '**Surrealismo** (Salvador Dalí, *A Persistência da Memória*; René Magritte; Frida Kahlo): mergulha no **inconsciente, nos sonhos e na psicanálise de Freud**, quebrando as leis da lógica realista.',
        ],
        keyPoint:
          'Macete clássico de prova: **Cubismo** = geometria/vários ângulos · **Expressionismo** = dor/emoção (*O Grito*) · **Futurismo** = máquina/velocidade · **Dadaísmo** = provocação/ready-made · **Surrealismo** = sonhos/inconsciente.',
        keyFiguresOrConcepts: ['Picasso (Guernica)', 'Munch (O Grito)', 'Duchamp (Ready-made)', 'Dalí e Surrealismo'],
      },
      {
        id: 'ef9-art-1-ato-2',
        label: 'Ato 2',
        title: 'Pop Art, Arte Contemporânea e Linguagem do Cinema',
        paragraphs: [
          'A **Pop Art** (Andy Warhol, Roy Lichtenstein) aproximou a arte da cultura de massa, publicidade e quadrinhos (ex.: latas de sopa e retratos coloridos de ícones pop), criticando e ironizando o consumismo.',
          'A **Arte Contemporânea** vai além do quadro na parede: trabalha com **instalações** (ambientes imersivos que o público percorre), **performance** (o próprio corpo do artista é a obra), **arte conceitual** (a ideia importa mais que o objeto) e **arte digital**. Já o **cinema** constrói sentidos combinando **enquadramento** (plano geral, close-up), **montagem/edição**, **iluminação** e **trilha sonora**.',
        ],
        keyPoint:
          'No **Ready-Made** (Duchamp) e na **Arte Conceitual**, o foco sai da "habilidade manual perfeita" e vai para a **reflexão provocada no espectador**.',
        keyFiguresOrConcepts: ['Pop Art (Andy Warhol)', 'Instalação e Performance', 'Arte conceitual', 'Enquadramento e montagem'],
      },
    ],
    glossary: [
      { term: 'Ready-Made', definition: 'Objeto industrializado comum deslocado do uso cotidiano para o museu por escolha do artista (criado por Marcel Duchamp).' },
      { term: 'Instalação Artística', definition: 'Obra espacial tridimensional pensada para envolver o espectador, permitindo que ele entre ou interaja com o ambiente.' },
      { term: 'Plano Close-Up', definition: 'Enquadramento fechado no rosto ou detalhe de um objeto no cinema para destacar emoções ou pistas narrativas.' },
    ],
    consequences: [
      'Prepara diretamente para entender a Semana de Arte Moderna de 1922 e o Modernismo no Ensino Médio.',
      'Altíssima recorrência em questões visuais de Arte e Linguagens no ENEM.',
    ],
    reviewQuestions: [
      {
        question: 'Qual vanguarda europeia está diretamente associada aos sonhos, ao inconsciente e às teorias de Freud?',
        answer: 'O Surrealismo, representado por nomes como Salvador Dalí e René Magritte.',
      },
      {
        question: 'O que foi o "ready-made" criado por Marcel Duchamp no movimento Dadaísta?',
        answer: 'A apropriação de um objeto comum industrializado (como o urinol "A Fonte") transformado em obra de arte para questionar as definições tradicionais de beleza e museu.',
      },
      {
        question: 'Qual técnica de Pablo Picasso em "Guernica" caracteriza o movimento Cubista?',
        answer: 'A geometrização das formas e a representação simultânea de vários pontos de vista no mesmo plano.',
      },
    ],
  },

  // ===================== FILOSOFIA & SOCIOLOGIA (EM) =====================
  {
    id: 'em1-fil-mito-logos-grecia',
    gradeId: 'em-1',
    subjectId: 'filosofia',
    title: 'Do Mito ao Logos: Sócrates, Platão e Aristóteles',
    bnccCodes: ['EM13CHS101', 'EM13CHS501'],
    estimatedMinutes: 40,
    summary:
      'Nascimento do pensamento racional na Grécia, método socrático (maiêutica), Alegoria da Caverna de Platão e ética da virtude em Aristóteles.',
    context:
      'Filosofar é recusar respostas automáticas e examinar criticamente as crenças que governam nossa vida, a ciência e a política.',
    acts: [
      {
        id: 'em1-fil-1-ato-1',
        label: 'Ato 1',
        title: 'Sócrates, Platão e Aristóteles',
        paragraphs: [
          'Sócrates deslocou o foco da natureza para a ética humana. Com a ironia (desconstruir falsas certezas) e a maiêutica ("parto de ideias"), estimulava o interlocutor a pensar por si próprio.',
          'Platão propôs o Mundo das Ideias (verdade eterna) versus o Mundo Sensível (sombras), ilustrado na Alegoria da Caverna. Aristóteles, seu discípulo, valorizou a observação empírica e definiu a ética como a busca do "justo meio" (equilíbrio) para alcançar a eudaimonia (felicidade plena).',
        ],
        keyPoint:
          'Na Alegoria da Caverna, sair da caverna simboliza abandonar o senso comum (opinião/doxa) em direção ao conhecimento racional (episteme).',
        keyFiguresOrConcepts: ['Maiêutica', 'Alegoria da Caverna', 'Justo meio', 'Eudaimonia'],
      },
    ],
    glossary: [
      { term: 'Doxa vs. Episteme', definition: 'Doxa é a opinião superficial baseada nas aparências; Episteme é o conhecimento fundamentado e crítico.' },
    ],
    consequences: ['Aumenta drasticamente a capacidade argumentativa em redações e debates.'],
    reviewQuestions: [
      {
        question: 'O que representa a saída da caverna na Alegoria de Platão?',
        answer: 'A transição dolorosa, porém libertadora, da ignorância e das ilusões sensoriais para o conhecimento verdadeiro alcançado pela razão filosófica.',
      },
    ],
  },
  {
    id: 'em2-fil-etica-politica-moderna',
    gradeId: 'em-2',
    subjectId: 'filosofia',
    title: 'Contratualistas, Kant e Teorias da Justiça',
    bnccCodes: ['EM13CHS502', 'EM13CHS603'],
    estimatedMinutes: 40,
    summary:
      'Maquiavel, Hobbes, Locke e Rousseau sobre a origem do Estado; Imperativo Categórico de Kant e utilitarismo.',
    context:
      'Por que obedecemos a leis? Como decidir o que é justo em uma sociedade plural? Essa é a agenda central da filosofia política e da ética moderna.',
    acts: [
      {
        id: 'em2-fil-1-ato-1',
        label: 'Ato 1',
        title: 'Os Três Contratualistas e a Ética do Dever',
        paragraphs: [
          'Hobbes (Leviatã): temendo o "estado de natureza" violento, os humanos cedem liberdade a um soberano absoluto em troca de segurança. Locke: defendem-se os direitos naturais (vida, liberdade, propriedade) em um Estado limitado. Rousseau: a soberania pertence ao povo (vontade geral).',
          'Immanuel Kant formulou o Imperativo Categórico: aja apenas segundo princípios que você possa desejar que se tornem leis universais — e nunca trate uma pessoa apenas como meio, mas sempre como um fim em si mesma.',
        ],
        keyPoint:
          'Dica clássica: Kant = ética do dever/intenção (deontologia); Utilitarismo (Bentham/Mill) = ética das consequências ("maior bem para o maior número").',
        keyFiguresOrConcepts: ['Hobbes (Leviatã)', 'Locke', 'Rousseau', 'Imperativo Categórico (Kant)'],
      },
    ],
    glossary: [
      { term: 'Contrato Social', definition: 'Acordo hipotético pelo qual indivíduos abrem mão de parte da liberdade natural para viver sob leis comuns.' },
    ],
    consequences: ['Repertório de ouro para discutir cidadania, inteligência artificial e direitos humanos.'],
    reviewQuestions: [
      {
        question: 'Como difere a visão de "estado de natureza" entre Hobbes e Rousseau?',
        answer: 'Para Hobbes, o ser humano sem leis vive em guerra constante ("homem lobo do homem"); para Rousseau, nasce naturalmente bom e é corrompido pelas desigualdades sociais e pela propriedade privada.',
      },
    ],
  },
  {
    id: 'em3-fil-contemporanea-etica',
    gradeId: 'em-3',
    subjectId: 'filosofia',
    title: 'Filosofia Contemporânea: Nietzsche, Existencialismo, Hannah Arendt e Bioética',
    bnccCodes: ['EM13CHS101', 'EM13CHS502', 'EM13CHS504'],
    estimatedMinutes: 55,
    summary:
      'Crítica dos valores em Nietzsche, liberdade e responsabilidade em Sartre, banalidade do mal e esfera pública em Hannah Arendt, biopoder em Foucault e dilemas de bioética e tecnologia.',
    context:
      'No século XX e XXI — após guerras mundiais, totalitarismos e avanços da biotecnologia e inteligência artificial — a Filosofia passou a investigar como preservar a liberdade, a verdade e a dignidade humana.',
    acts: [
      {
        id: 'em3-fil-1-ato-1',
        label: 'Ato 1',
        title: 'Nietzsche e o Existencialismo de Jean-Paul Sartre',
        paragraphs: [
          '**Friedrich Nietzsche** criticou a moral tradicional (que chamou de "moral do rebanho") e proclamou a célebre metáfora **"Deus está morto"** — não como mera negação religiosa, mas como diagnóstico da crise dos valores absolutos no Ocidente. Ele propôs a **transvaloração de todos os valores** e o ideal do **além-do-homem (Übermensch)**, que afirma a vida com autonomia (**amor fati**).',
          'No pós-guerra, **Jean-Paul Sartre** formulou a tese central do **Existencialismo**: **"a existência precede a essência"**. Isso significa que não nascemos com um destino ou natureza fixa: somos **"condenados a ser livres"** e nos definimos pelas nossas escolhas e responsabilidades. Fugir dessa responsabilidade é cair na **má-fé**.',
        ],
        keyPoint:
          'Guarde a frase clássica de **Sartre**: **"a existência precede a essência"** — primeiro você existe, depois você constrói quem é por meio de suas escolhas.',
        keyFiguresOrConcepts: ['Nietzsche (transvaloração)', 'Deus está morto (crise de valores)', 'Sartre (existência precede essência)', 'Má-fé'],
      },
      {
        id: 'em3-fil-1-ato-2',
        label: 'Ato 2',
        title: 'Hannah Arendt, Michel Foucault e Dilemas da Bioética e IA',
        paragraphs: [
          'Ao cobrir o julgamento do nazista Adolf Eichmann em 1961, **Hannah Arendt** formulou o conceito de **banalidade do mal**: atrocidades gigantescas nem sempre são cometidas por "monstros fanáticos", mas por pessoas comuns que **renunciam ao pensamento crítico** e apenas obedecem burocraticamente a ordens.',
          '**Michel Foucault** analisou como o poder não está apenas no Estado, mas espalhado em instituições (escolas, hospitais, prisões, mídia) por meio da **sociedade disciplinar** e do **biopoder** — controle dos corpos, comportamentos e populações, comparável ao **Panóptico** (vigilância constante).',
          'Já a **Bioética** e a ética contemporânea debatem limites para **edição genética (CRISPR), eutanásia, testes em animais, proteção de dados e algoritmos de inteligência artificial**, guiadas por princípios como **autonomia, beneficência, não-maleficência e justiça**.',
        ],
        keyPoint:
          'Três conceitos campeões de redação e ENEM: **Banalidade do mal** (Hannah Arendt) · **Panóptico / Sociedade disciplinar** (Foucault) · **Condenados à liberdade** (Sartre).',
        keyFiguresOrConcepts: ['Hannah Arendt (Banalidade do mal)', 'Foucault (Biopoder/Panóptico)', 'Bioética (4 princípios)', 'Ética na tecnologia'],
      },
    ],
    glossary: [
      { term: 'Banalidade do Mal', definition: 'Para Hannah Arendt, capacidade de pessoas comuns cometerem crimes terríveis ao deixarem de pensar criticamente e obedecerem cegamente às regras.' },
      { term: 'Panóptico', definition: 'Modelo arquitetônico de vigilância analisado por Foucault em que a sensação de ser observado o tempo todo faz as pessoas se autodisciplinarem.' },
      { term: 'Má-Fé (Sartre)', definition: 'Autoengano pelo qual o indivíduo nega sua própria liberdade, culpando o destino, a sociedade ou terceiros por suas escolhas.' },
    ],
    consequences: [
      'Repertório de altíssimo nível para a Competência 2 da redação do ENEM.',
      'Ferramentas filosóficas para debater totalitarismo, vigilância digital e ética científica.',
    ],
    reviewQuestions: [
      {
        question: 'O que Hannah Arendt quis dizer com a expressão "banalidade do mal"?',
        answer: 'Que grandes violências históricas podem ser executadas por funcionários comuns que apenas seguem ordens burocráticas sem refletir moralmente sobre suas ações.',
      },
      {
        question: 'O que significa a frase de Sartre "a existência precede a essência"?',
        answer: 'Que o ser humano não nasce com uma finalidade pronta; primeiro existe e, por meio de escolhas livres e responsáveis, constrói sua própria identidade.',
      },
      {
        question: 'Como o conceito de Panóptico de Foucault pode ser relacionado às redes sociais e câmeras atuais?',
        answer: 'A sensação de vigilância digital permanente induz as pessoas a moldarem seu comportamento, autocensurando-se e seguindo padrões impostos.',
      },
    ],
  },
  {
    id: 'em1-soc-classicos-sociologia',
    gradeId: 'em-1',
    subjectId: 'sociologia',
    title: 'Os Clássicos da Sociologia: Durkheim, Marx e Weber',
    bnccCodes: ['EM13CHS102', 'EM13CHS401'],
    estimatedMinutes: 58,
    summary:
      'Fato social, solidariedade mecânica vs. orgânica e anomia (Durkheim); materialismo histórico, luta de classes, mais-valia e alienação (Marx); ação social, tipos de dominação legítima, burocracia e desencantamento do mundo (Weber).',
    context:
      'A Sociologia nasceu no século XIX como ciência para interpretar as transformações radicais provocadas pela Revolução Industrial e pela Revolução Francesa: urbanização acelerada, fábricas, conflitos de classe e crise dos laços tradicionais.',
    acts: [
      {
        id: 'em1-soc-1-ato-1',
        label: 'Ato 1',
        title: 'Émile Durkheim: Fato Social, Solidariedade e Anomia',
        paragraphs: [
          'Inspirado nas ciências naturais (positivismo), **Émile Durkheim** defendeu que o sociólogo deve tratar os fenômenos sociais **"como coisas"**, analisando-os com método objetivo. Seu conceito central é o **Fato Social**: toda maneira de agir, pensar e sentir que possui três características obrigatórias: **coercitividade** (impõe sanções legais ou morais a quem desrespeita), **exterioridade** (existe fora e antes do indivíduo nascer) e **generalidade** (repete-se na maioria da sociedade). Exemplos: idioma, leis, moeda, casamento e vestimenta formal.',
          'Ao estudar a coesão social, Durkheim distinguiu dois tipos de **solidariedade**: na **solidariedade mecânica** (sociedades tradicionais/simples), há pouca divisão do trabalho e forte consciência coletiva semelhante (todos pensam e trabalham parecido); na **solidariedade orgânica** (sociedades industriais/complexas), existe alta divisão do trabalho e os indivíduos tornam-se interdependentes como os órgãos de um corpo vivo.',
          'Quando as regras sociais se enfraquecem rapidamente e deixam de orientar o comportamento individual (como em crises econômicas severas ou mudanças bruscas), ocorre a **anomia** — conceito aplicado por ele em sua obra clássica *O Suicídio* (1897), mostrando que até atos aparentemente íntimos têm causas sociais mensuráveis.',
        ],
        keyPoint:
          'Teste rápido do **Fato Social**: você inventou o idioma português? Não (**exterioridade**). Quase todos no Brasil falam? Sim (**generalidade**). Se falar de forma errada sofre correção ou exclusão? Sim (**coercitividade**).',
        keyFiguresOrConcepts: ['Coercitividade/Exterioridade/Generalidade', 'Solidariedade mecânica vs. orgânica', 'Anomia', 'O Suicídio'],
      },
      {
        id: 'em1-soc-1-ato-2',
        label: 'Ato 2',
        title: 'Karl Marx: Materialismo Histórico, Luta de Classes e Mais-Valia',
        paragraphs: [
          'Para **Karl Marx**, a sociedade não se explica pelas ideias ou pela harmonia funcional, mas pelas **condições materiais de produção** (**materialismo histórico**). Toda sociedade possui uma **infraestrutura** (a base econômica: quem controla fábricas, terras e máquinas) que condiciona a **superestrutura** (leis, política, cultura, ideologia e instituições que justificam a ordem vigente).',
          'Sua famosa tese afirma que **"a história de toda sociedade até hoje é a história da luta de classes"**: no capitalismo, a **burguesia** (detentora dos **meios de produção**) opõe-se ao **proletariado** (que, não possuindo meios próprios, precisa vender sua **força de trabalho** por um salário).',
          'O lucro capitalista nasce da **mais-valia**: a diferença entre o **valor total produzido** pelo trabalhador e o **salário** que ele efetivamente recebe. Ela pode ser **absoluta** (aumento da jornada de trabalho) ou **relativa** (aumento da produtividade com máquinas e tecnologia no mesmo tempo). Nesse processo, o operário sofre **alienação (estranhamento)**, pois não controla o que produz, não decide o processo e não se reconhece no produto final.',
        ],
        keyPoint:
          'Diferença crucial em provas: **Durkheim** vê a sociedade como um organismo que tende ao equilíbrio (funcionalismo); **Marx** vê a sociedade movida pelo **conflito estrutural de classes**.',
        keyFiguresOrConcepts: ['Luta de classes', 'Meios de produção', 'Mais-valia (absoluta e relativa)', 'Alienação'],
      },
      {
        id: 'em1-soc-1-ato-3',
        label: 'Ato 3',
        title: 'Max Weber: Ação Social, Dominação Legítima e Burocracia',
        paragraphs: [
          'Ao contrário de Durkheim (foco na coerção coletiva), **Max Weber** partiu do **indivíduo** e do **sentido subjetivo** que ele atribui à sua conduta. Seu objeto é a **Ação Social** — toda ação orientada em relação ao comportamento de outras pessoas. Ele a classificou em **4 tipos ideais**: (1) **racional referente a fins** (cálculo custo-benefício, ex.: estudar para passar); (2) **racional referente a valores** (agir por convicção ética/religiosa sem visar lucro); (3) **afetiva** (movida por emoções imediatas); (4) **tradicional** (costume arraigado).',
          'Na política, Weber definiu o Estado como detentor do **monopólio legítimo da violência física** e mapeou **3 tipos de dominação legítima**: **Tradicional** (obedece-se pelo costume e herança, ex.: monarquia); **Carismática** (obedece-se às qualidades extraordinárias de um líder); e **Racional-Legal** (obedece-se a leis impessoais e estatutos escritos — base da democracia moderna e da **burocracia**).',
          'Em *A Ética Protestante e o Espírito do Capitalismo*, Weber mostrou que **valores culturais e religiosos** também impulsionam a economia moderna, consolidando a **racionalização** e o **"desencantamento do mundo"** (a ciência e o cálculo substituem explicações mágicas, aprisionando o indivíduo em uma "gaiola de ferro" burocrática).',
        ],
        keyPoint:
          'Resumo infalível dos 3 clássicos: **Durkheim** (coletivo molda o indivíduo → *Fato Social*) · **Marx** (economia/conflito → *Luta de Classes e Mais-Valia*) · **Weber** (sentido da conduta → *Ação Social e Dominação*).',
        keyFiguresOrConcepts: ['4 tipos de ação social', 'Dominação racional-legal/carismática/tradicional', 'Desencantamento do mundo', 'Monopólio da violência'],
      },
    ],
    glossary: [
      { term: 'Estranhamento / Alienação', definition: 'Para Marx, situação em que o trabalhador não se reconhece no produto do seu próprio trabalho nem controla o processo produtivo.' },
      { term: 'Mais-Valia', definition: 'Parcela do valor produzido pelo trabalhador que não retorna como salário e é apropriada pelo capitalista.' },
      { term: 'Anomia', definition: 'Enfraquecimento ou ausência de normas sociais claras capazes de orientar a conduta coletiva e integrar os indivíduos.' },
      { term: 'Tipos Ideais (Weber)', definition: 'Ferramentas analíticas puras criadas pelo sociólogo para comparar e compreender fenômenos reais complexos.' },
    ],
    consequences: [
      'Base indispensável para compreender trabalho, desigualdade, Estado e cultura no mundo contemporâneo.',
      'Os três pensadores estão entre os repertórios mais citados e seguros em Ciências Humanas e Redação no ENEM.',
    ],
    reviewQuestions: [
      {
        question: 'Quais são as três características que definem um "fato social" segundo Durkheim?',
        answer: 'Coercitividade (impõe-se ao indivíduo), exterioridade (existe antes e fora de cada pessoa) e generalidade (repete-se na maioria da sociedade).',
      },
      {
        question: 'Qual é a diferença entre mais-valia absoluta e mais-valia relativa na análise de Karl Marx?',
        answer: 'A mais-valia absoluta amplia o lucro aumentando a duração da jornada de trabalho; a relativa aumenta o lucro elevando a produtividade (máquinas, automação, ritmo) dentro da mesma jornada.',
      },
      {
        question: 'Segundo Weber, qual tipo de dominação legítima fundamenta um Estado democrático regido por uma Constituição?',
        answer: 'A dominação racional-legal, pois a obediência não é pessoal ao governante nem ao costume hereditário, mas a leis e procedimentos impessoais e escritos.',
      },
    ],
  },
  {
    id: 'em2-soc-estado-democracia-direitos',
    gradeId: 'em-2',
    subjectId: 'sociologia',
    title: 'Estado, Poder, Democracia, Cidadania e Movimentos Sociais',
    bnccCodes: ['EM13CHS504', 'EM13CHS603', 'EM13CHS605'],
    estimatedMinutes: 52,
    summary:
      'As três dimensões da cidadania segundo T. H. Marshall (direitos civis, políticos e sociais), democracia representativa vs. participativa, o papel dos movimentos sociais e desigualdade estrutural no Brasil.',
    context:
      'Ter direitos escritos em uma Constituição não garante automaticamente que todos os exerçam na prática. A Sociologia Política analisa como cidadania, Estado e mobilização coletiva constroem — ou restringem — a democracia.',
    acts: [
      {
        id: 'em2-soc-1-ato-1',
        label: 'Ato 1',
        title: 'As 3 Dimensões da Cidadania (T. H. Marshall) e Tipos de Democracia',
        paragraphs: [
          'O sociólogo britânico **T. H. Marshall** dividiu a **cidadania** em três gerações de direitos: (1) **Direitos Civis** (liberdade de ir e vir, expressão, propriedade e igualdade perante a lei); (2) **Direitos Políticos** (direito de votar, ser votado e participar de partidos); (3) **Direitos Sociais** (saúde, educação, moradia, trabalho digno e previdência — essenciais para reduzir desigualdades reais).',
          'No Brasil, segundo o historiador **José Murilo de Carvalho**, essa ordem foi **invertida**: direitos sociais surgiram parcialmente primeiro (Era Vargas, sob ditadura), antes da consolidação plena dos direitos civis e políticos — gerando uma **"cidadania incompleta"** que ainda desafia o país.',
          'Quanto ao modelo democrático, a **democracia representativa** opera pelo voto em representantes eleitos; a **democracia direta** consulta diretamente o povo (**plebiscito** e **referendo**); e a **democracia participativa** amplia a presença cidadã em **conselhos de saúde/educação, audiências públicas e orçamento participativo**.',
        ],
        keyPoint:
          'Dica de prova (T. H. Marshall): **Civis** = liberdade · **Políticos** = voto/participação · **Sociais** = saúde, educação e bem-estar.',
        keyFiguresOrConcepts: ['T. H. Marshall', 'Direitos civis/políticos/sociais', 'Plebiscito vs. Referendo', 'Democracia participativa'],
      },
      {
        id: 'em2-soc-1-ato-2',
        label: 'Ato 2',
        title: 'Movimentos Sociais e Combate às Desigualdades',
        paragraphs: [
          '**Movimentos sociais** são ações coletivas organizadas que pressionam o Estado e a sociedade por reconhecimento e ampliação de direitos. Os movimentos **tradicionais** focavam sobretudo em trabalho e renda (sindicalismo, reforma agrária); os **novos movimentos sociais** (a partir da segunda metade do século XX) pautam também **identidade, raça, gênero, meio ambiente, povos indígenas e acessibilidade**.',
          'Na visão sociológica contemporânea, conflitos e reivindicações não são "falha" da democracia — ao contrário, são **sintoma vital de uma sociedade plural** que busca corrigir **desigualdades estruturais** (como racismo estrutural, desigualdade de renda e exclusão escolar).',
        ],
        keyPoint:
          'Diferença clássica no ENEM: **Plebiscito** = consulta popular **ANTES** de aprovar a lei · **Referendo** = consulta popular **DEPOIS** de aprovada, para confirmar ou rejeitar.',
        keyFiguresOrConcepts: ['Movimentos sociais', 'Novos movimentos sociais', 'José Murilo de Carvalho', 'Desigualdade estrutural'],
      },
    ],
    glossary: [
      { term: 'Plebiscito vs. Referendo', definition: 'Plebiscito consulta a população antes da criação de uma lei ou decisão; referendo consulta depois para ratificá-la ou rejeitá-la.' },
      { term: 'Estado Democrático de Direito', definition: 'Modelo em que o poder governamental é limitado pela Constituição e todos os cidadãos são iguais perante a lei.' },
      { term: 'Direitos Sociais', definition: 'Garantias asseguradas pelo Estado (saúde, educação, moradia, previdência) para promover condições mínimas dignas a todos.' },
    ],
    consequences: [
      'Base teórica essencial para redações sobre democracia, cidadania, inclusão e políticas públicas.',
      'Conecta Sociologia diretamente com História do Brasil (Constituição de 1988) e Geografia Urbana.',
    ],
    reviewQuestions: [
      {
        question: 'Quais são os três tipos de direitos definidos por T. H. Marshall?',
        answer: 'Direitos civis (liberdade e igualdade legal), direitos políticos (voto e elegibilidade) e direitos sociais (educação, saúde, moradia e seguridade).',
      },
      {
        question: 'Qual é a diferença entre plebiscito e referendo?',
        answer: 'No plebiscito a população é consultada antes da decisão legislativa; no referendo a população aprova ou rejeita uma lei já elaborada pelo Congresso.',
      },
      {
        question: 'O que diferencia os "novos movimentos sociais" dos movimentos operários tradicionais?',
        answer: 'Além de questões econômicas e trabalhistas, os novos movimentos ampliam a pauta para identidade, gênero, raça, meio ambiente e direitos culturais.',
      },
    ],
  },
  {
    id: 'em3-soc-cidadania-cultura',
    gradeId: 'em-3',
    subjectId: 'sociologia',
    title: 'Cultura, Indústria Cultural, Trabalho e Cidadania',
    bnccCodes: ['EM13CHS402', 'EM13CHS504', 'EM13CHS605'],
    estimatedMinutes: 38,
    summary:
      'Etnocentrismo vs. relativismo cultural, Indústria Cultural (Adorno e Horkheimer), uberização e democracia participativa.',
    context:
      'Entender como algoritmos, mídia e novas relações de trabalho moldam desejos e direitos é chave para interpretar o século XXI.',
    acts: [
      {
        id: 'em3-soc-1-ato-1',
        label: 'Ato 1',
        title: 'Indústria Cultural e Flexibilização do Trabalho',
        paragraphs: [
          'A Escola de Frankfurt (Adorno e Horkheimer) criou o conceito de Indústria Cultural para explicar como a cultura de massa padroniza produtos artísticos para consumo rápido e lucro, reduzindo o senso crítico.',
          'No mundo do trabalho atual, a chamada "uberização" e plataformização substituem vínculos formais por trabalho sob demanda — gerando flexibilidade aparente, porém frequentemente acompanhada de perda de direitos e insegurança previdenciária.',
        ],
        keyPoint:
          'Combater o etnocentrismo exige adotar o relativismo cultural: compreender cada cultura a partir dos seus próprios valores, sem hierarquias preconceituosas.',
        keyFiguresOrConcepts: ['Etnocentrismo', 'Indústria Cultural', 'Uberização', 'Cidadania'],
      },
    ],
    glossary: [
      { term: 'Etnocentrismo', definition: 'Atitude de julgar outras culturas tendo a própria como único padrão de normalidade ou superioridade.' },
    ],
    consequences: ['Repertório direto para redações sobre mídia, diversidade e direitos trabalhistas.'],
    reviewQuestions: [
      {
        question: 'Qual crítica Adorno e Horkheimer fazem à Indústria Cultural?',
        answer: 'Que ela transforma arte e entretenimento em mercadorias padronizadas, dificultando a reflexão crítica e incentivando o conformismo social.',
      },
    ],
  },
];
