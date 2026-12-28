import type { TechCourse } from '../../types/techCourses';

export const PRODUCTIVITY_COURSES: TechCourse[] = [
  {
    id: 'pacote-office-completo',
    category: 'Produtividade & Office',
    title: 'Pacote Office Completo (Excel, Word e PowerPoint)',
    shortTitle: 'Pacote Office',
    tagline:
      'Da organização básica até fórmulas avançadas, dashboards no Excel, relatórios no Word e apresentações de impacto.',
    accent: 'green',
    iconKey: 'spreadsheet',
    lessons: [
      {
        id: 'po-l1',
        level: 'Nível 0',
        order: 1,
        title: 'Excel Essencial: Organização & Fórmulas',
        subtitle: 'Monte tabelas limpas e calcule totais, médias e decisões com SE.',
        estimatedMinutes: 6,
        xpReward: 40,
        steps: [
          {
            id: 'po-l1-g1',
            type: 'guide',
            badge: 'Passo a passo · Excel',
            title: 'Primeiras fórmulas que resolvem 90% do dia a dia',
            summary:
              'Toda fórmula no Excel começa com o sinal de igual (=). Transforme seus dados em Tabela (Ctrl + T) antes de começar.',
            walkthrough: [
              {
                title: '1. Some intervalos inteiros',
                detail: 'Use =SOMA(B2:B20) em vez de somar célula por célula.',
              },
              {
                title: '2. Calcule a média',
                detail: 'Use =MÉDIA(C2:C20) para descobrir o valor médio automaticamente.',
              },
              {
                title: '3. Tome decisões com SE',
                detail: '=SE(B2>=100;"Meta batida";"Abaixo") automatiza classificações.',
              },
              {
                title: '4. Trave células com $',
                detail: 'Ao arrastar uma fórmula que aponta para uma taxa fixa (ex.: $E$1), o $ impede que ela se desloque.',
              },
            ],
            snippet: {
              label: 'Excel',
              content: '=SOMA(B2:B15)\n=MÉDIA(B2:B15)\n=SE(B2>=6;"Aprovado";"Revisar")',
            },
            tip: 'No Excel em português, os argumentos das fórmulas são separados por ponto e vírgula (;), não vírgula.',
          },
          {
            id: 'po-l1-c1',
            type: 'choice',
            prompt: 'Para que serve colocar cifrão ($) em uma referência como $E$1 no Excel?',
            contextHint: 'Pense no que acontece quando você arrasta a fórmula para baixo.',
            options: [
              'Formatar o número em dólares',
              'Travar a linha e a coluna ao copiar/arrastar a fórmula',
              'Esconder a célula de outros usuários',
              'Somar apenas valores positivos',
            ],
            correctIndex: 1,
            explanation:
              '$E$1 cria uma referência absoluta, mantendo o endereço fixo mesmo quando a fórmula é copiada para outras células.',
          },
          {
            id: 'po-l1-f1',
            type: 'fill',
            prompt: 'Complete a fórmula do Excel para somar de B2 até B10:',
            sentenceBefore: '=',
            sentenceAfter: '(B2:B10)',
            hint: 'Nome da função em português.',
            options: ['MÉDIA', 'SOMA', 'CONT.SE', 'PROCX'],
            correctIndex: 1,
            explanation:
              '=SOMA(B2:B10) adiciona todos os valores numéricos no intervalo especificado.',
          },
          {
            id: 'po-l1-t1',
            type: 'type',
            prompt: 'Escreva a fórmula para somar as células de A1 até A5 no Excel em português:',
            scenario: 'Lembre de começar com =.',
            acceptedAnswers: ['=SOMA(A1:A5)', '=soma(a1:a5)', '=SUM(A1:A5)'],
            displayAnswer: '=SOMA(A1:A5)',
            hint: 'Começa com =SOMA(...)',
            explanation:
              'Os dois-pontos (:) indicam "até", então A1:A5 abrange A1, A2, A3, A4 e A5.',
          },
        ],
      },
      {
        id: 'po-l2',
        level: 'Iniciante',
        order: 2,
        title: 'Excel Pro: PROCX, Tabelas Dinâmicas & Dashboards',
        subtitle: 'Cruze planilhas, resuma milhares de linhas e crie gráficos executivos.',
        estimatedMinutes: 7,
        xpReward: 45,
        steps: [
          {
            id: 'po-l2-g1',
            type: 'guide',
            badge: 'Passo a passo · Dashboard',
            title: 'Como montar um dashboard limpo no Excel em 4 passos',
            summary:
              'Um bom dashboard responde rápido: quanto vendemos, o que cresceu e onde agir agora.',
            walkthrough: [
              {
                title: '1. Padronize a base de dados',
                detail: 'Uma coluna por dado (Data, Produto, Região, Valor), sem linhas em branco nem células mescladas.',
              },
              {
                title: '2. Cruze informações com PROCX (ou PROCV)',
                detail: 'Busque o nome ou preço de um produto usando o código como chave única.',
              },
              {
                title: '3. Crie Tabelas Dinâmicas',
                detail: 'Em Inserir → Tabela Dinâmica, agrupe vendas por mês ou categoria em segundos.',
              },
              {
                title: '4. Conecte Segmentação de Dados (Slicers)',
                detail: 'Adicione botões clicáveis de filtro (ex.: Ano, Cidade) para atualizar todos os gráficos juntos.',
              },
            ],
            snippet: {
              label: 'Excel (PROCX)',
              content: '=PROCX(A2; Produtos!A:A; Produtos!B:B; "Não encontrado")',
            },
            tip: 'PROCX substitui o PROCV com vantagens: busca para a esquerda, não quebra ao inserir colunas e já trata erro.',
          },
          {
            id: 'po-l2-order',
            type: 'order',
            prompt: 'Ordene o passo a passo ideal para criar um dashboard no Excel:',
            items: [
              'Adicionar gráficos e segmentações de filtro',
              'Limpar e organizar a base sem células mescladas',
              'Gerar resumos com Tabelas Dinâmicas',
              'Transformar os dados em Tabela (Ctrl + T)',
            ],
            correctOrder: [
              'Limpar e organizar a base sem células mescladas',
              'Transformar os dados em Tabela (Ctrl + T)',
              'Gerar resumos com Tabelas Dinâmicas',
              'Adicionar gráficos e segmentações de filtro',
            ],
            explanation:
              'Dashboard confiável nasce de uma base limpa transformada em Tabela, resumida em Tabelas Dinâmicas e depois visualizada.',
          },
          {
            id: 'po-l2-c1',
            type: 'choice',
            prompt: 'Qual é uma grande vantagem do PROCX em relação ao PROCV?',
            options: [
              'Só funciona com números inteiros',
              'Permite retornar valores à esquerda e não quebra quando você insere uma nova coluna',
              'Apaga linhas duplicadas sozinho',
              'Substitui o PowerPoint',
            ],
            correctIndex: 1,
            explanation:
              'Como o PROCX seleciona a coluna de busca e a coluna de retorno separadamente, inserir colunas não desconfigura a fórmula.',
          },
        ],
      },
      {
        id: 'po-l3',
        level: 'Intermediário',
        order: 3,
        title: 'Word Profissional: Estilos & Sumário Automático',
        subtitle: 'Formate relatórios, contratos e trabalhos acadêmicos sem perder horas.',
        estimatedMinutes: 6,
        xpReward: 50,
        steps: [
          {
            id: 'po-l3-g1',
            type: 'guide',
            badge: 'Passo a passo · Word',
            title: 'Nunca mais faça sumário digitando pontinhos',
            summary:
              'Usar Estilos (Título 1, Título 2, Normal) garante padronização instantânea e sumário clicável.',
            walkthrough: [
              {
                title: '1. Configure o estilo Normal',
                detail: 'Defina fonte, tamanho, cor e espaçamento entre linhas uma única vez.',
              },
              {
                title: '2. Aplique Título 1 e Título 2',
                detail: 'Marque capítulos com Título 1 e subtópicos com Título 2.',
              },
              {
                title: '3. Insira o Sumário automático',
                detail: 'Vá em Referências → Sumário. Sempre que editar o texto, clique em Atualizar Sumário.',
              },
              {
                title: '4. Use Quebra de Página (Ctrl + Enter)',
                detail: 'Nunca aperte Enter 15 vezes para pular para a próxima folha!',
              },
            ],
            tip: 'Use Quebra de Seção se quiser numerar páginas apenas a partir da Introdução (padrão ABNT).',
          },
          {
            id: 'po-l3-c1',
            type: 'choice',
            prompt: 'Qual recurso do Word permite gerar e atualizar o sumário automaticamente?',
            options: [
              'Estilos de título (Título 1, Título 2...)',
              'Negrito manual em cada linha',
              'Caixa de texto solta',
              'Colar como imagem',
            ],
            correctIndex: 0,
            explanation:
              'O Word lê a hierarquia dos Estilos de Título para montar e atualizar os números de página do sumário.',
          },
          {
            id: 'po-l3-f1',
            type: 'fill',
            prompt: 'Complete o atalho para inserir uma Quebra de Página limpa no Word:',
            sentenceBefore: 'Ctrl +',
            sentenceAfter: 'cria uma nova página sem desorganizar o texto.',
            hint: 'A tecla usada para confirmar e ir para nova linha.',
            options: ['Backspace', 'Enter', 'Tab', 'Esc'],
            correctIndex: 1,
            explanation:
              'Ctrl + Enter insere uma quebra de página exata, evitando que o texto desloque quando você edita parágrafos anteriores.',
          },
        ],
      },
      {
        id: 'po-l4',
        level: 'Pro',
        order: 4,
        title: 'PowerPoint de Impacto & Storytelling',
        subtitle: 'Slides limpos, hierarquia visual e apresentações que convencem.',
        estimatedMinutes: 6,
        xpReward: 60,
        steps: [
          {
            id: 'po-l4-g1',
            type: 'guide',
            badge: 'Passo a passo · PowerPoint',
            title: 'Regra de ouro: o slide apoia a fala, não substitui você',
            summary:
              'Apresentações profissionais têm pouco texto, alto contraste, dados claros e uma ideia principal por slide.',
            walkthrough: [
              {
                title: '1. Uma ideia por slide',
                detail: 'Se você precisa falar de 3 assuntos diferentes, divida em 3 slides limpos.',
              },
              {
                title: '2. Título que conta a conclusão',
                detail: 'Em vez de "Vendas 2025", escreva "Vendas cresceram 34% após o novo catálogo".',
              },
              {
                title: '3. Alinhe tudo e respeite margens',
                detail: 'Use as guias inteligentes e o Slide Mestre para repetir logo e rodapé sem trabalho manual.',
              },
              {
                title: '4. Destaque o número principal',
                detail: 'Use fonte grande no KPI principal e cinza discreto nas legendas.',
              },
            ],
            tip: 'Evite usar mais de 2 fontes e mais de 3 cores por apresentação — menos ruído significa mais credibilidade.',
          },
          {
            id: 'po-l4-c1',
            type: 'choice',
            prompt: 'Qual título de slide é mais eficaz em uma apresentação executiva?',
            options: [
              'Gráfico de dados',
              'Resultados do trimestre',
              'Receita subiu 28% com foco em clientes recorrentes',
              'Slide 4 — Informações gerais',
            ],
            correctIndex: 2,
            explanation:
              'Títulos orientados à conclusão fazem a audiência entender a mensagem principal em menos de 3 segundos.',
          },
          {
            id: 'po-l4-c2',
            type: 'choice',
            prompt: 'Para que serve o Slide Mestre no PowerPoint?',
            options: [
              'Definir fontes, cores e layout padrão aplicados a todos os slides de uma vez',
              'Aumentar o volume do áudio',
              'Converter planilhas em PDF',
              'Bloquear o teclado durante a apresentação',
            ],
            correctIndex: 0,
            explanation:
              'Editar o Slide Mestre padroniza a identidade visual da apresentação inteira em segundos.',
          },
        ],
      },
    ],
  },
  {
    id: 'ia-na-pratica',
    category: 'Produtividade & Office',
    title: 'Inteligência Artificial na Prática',
    shortTitle: 'IA na Prática',
    tagline:
      'Domine prompts estruturados, acelere estudos, trabalho, atendimento ao cliente e criação de conteúdo com senso crítico.',
    accent: 'blue',
    iconKey: 'bot',
    lessons: [
      {
        id: 'ia-l1',
        level: 'Nível 0',
        order: 1,
        title: 'A Fórmula de um Bom Prompt',
        subtitle: 'Pare de receber respostas genéricas usando Papel + Contexto + Tarefa + Formato.',
        estimatedMinutes: 5,
        xpReward: 40,
        steps: [
          {
            id: 'ia-l1-g1',
            type: 'guide',
            badge: 'Passo a passo · Prompts',
            title: 'Os 4 blocos de um prompt profissional (P-C-T-F)',
            summary:
              'A qualidade da resposta da IA depende diretamente da clareza do seu pedido.',
            walkthrough: [
              {
                title: '1. Papel (quem a IA deve ser)',
                detail: 'Ex.: "Atue como um professor de Excel paciente".',
              },
              {
                title: '2. Contexto (sua situação real)',
                detail: 'Ex.: "Sou iniciante e preciso organizar as vendas de uma padaria".',
              },
              {
                title: '3. Tarefa (o que fazer)',
                detail: 'Ex.: "Monte uma estrutura de colunas e 3 fórmulas essenciais".',
              },
              {
                title: '4. Formato (como entregar)',
                detail: 'Ex.: "Responda em tabela simples com exemplos reais em reais (R$)".',
              },
            ],
            snippet: {
              label: 'Prompt modelo',
              content:
                'Atue como um consultor de produtividade.\nContexto: tenho uma loja de roupas pequena.\nTarefa: crie um roteiro de 5 mensagens de WhatsApp para recuperar clientes antigos.\nFormato: lista numerada, tom amigável e curto.',
            },
            tip: 'Se a resposta ficar vaga, peça: "Me faça 3 perguntas para entender melhor meu caso antes de responder".',
          },
          {
            id: 'ia-l1-o1',
            type: 'order',
            prompt: 'Coloque os 4 elementos do método P-C-T-F na ordem recomendada:',
            items: [
              'Formato (tabela, lista, resumo)',
              'Tarefa (o que você quer que seja feito)',
              'Papel (quem a IA assume)',
              'Contexto (detalhes da sua situação)',
            ],
            correctOrder: [
              'Papel (quem a IA assume)',
              'Contexto (detalhes da sua situação)',
              'Tarefa (o que você quer que seja feito)',
              'Formato (tabela, lista, resumo)',
            ],
            explanation:
              'Definir Papel → Contexto → Tarefa → Formato guia o modelo para entregar respostas sob medida logo na primeira tentativa.',
          },
          {
            id: 'ia-l1-c1',
            type: 'choice',
            prompt: 'Qual pedido gera uma resposta muito melhor de uma IA?',
            options: [
              'Me ajuda com currículo',
              'Faz um texto de vendas',
              'Atue como recrutador de TI. Revise este resumo de currículo para vaga de suporte júnior, em 5 tópicos objetivos.',
              'Escreve algo legal aí',
            ],
            correctIndex: 2,
            explanation:
              'Quanto mais contexto (área, nível) e formato (5 tópicos objetivos), menos genérica fica a resposta.',
          },
        ],
      },
      {
        id: 'ia-l2',
        level: 'Iniciante',
        order: 2,
        title: 'IA para Estudos e Aprendizado Rápido',
        subtitle: 'Use a IA como tutor particular: flashcards, analogias e simulados.',
        estimatedMinutes: 6,
        xpReward: 45,
        steps: [
          {
            id: 'ia-l2-g1',
            type: 'guide',
            badge: 'Passo a passo · Estudos',
            title: 'Estude 2x melhor usando a IA para testar você (não colar)',
            summary:
              'Ler resumos prontos dá falsa sensação de domínio. O segredo é pedir explicações simples e ser testado.',
            walkthrough: [
              {
                title: '1. Técnica Feynman com IA',
                detail: 'Peça: "Explique este tema como se eu tivesse 12 anos, usando uma analogia do cotidiano".',
              },
              {
                title: '2. Simulado ativo',
                detail: 'Peça: "Crie 5 perguntas de múltipla escolha sobre o assunto e só mostre o gabarito depois que eu responder".',
              },
              {
                title: '3. Revisão dos seus erros',
                detail: 'Envie sua resposta errada e peça: "Aponte exatamente qual parte do meu raciocínio falhou".',
              },
            ],
            tip: 'Sempre confira datas, leis, fórmulas e fontes oficiais — modelos de IA podem cometer "alucinações" com muita confiança.',
          },
          {
            id: 'ia-l2-c1',
            type: 'choice',
            prompt: 'Qual é a melhor forma de usar IA para realmente aprender para uma prova?',
            options: [
              'Copiar a resposta pronta sem ler',
              'Pedir para gerar exercícios e corrigir o seu raciocínio passo a passo',
              'Pedir apenas o resumo mais curto possível e não praticar',
              'Confiar em 100% dos números citados sem checar',
            ],
            correctIndex: 1,
            explanation:
              'O aprendizado ativo (responder perguntas e entender onde errou) fixa o conteúdo muito melhor que leitura passiva.',
          },
          {
            id: 'ia-l2-f1',
            type: 'fill',
            prompt: 'Complete o nome dado a quando a IA inventa uma informação falsa com tom convincente:',
            sentenceBefore: 'Esse erro é conhecido como',
            sentenceAfter: 'de IA.',
            hint: 'Começa com "al..." e lembra ver algo que não existe.',
            options: ['alucinação', 'compilação', 'indexação', 'paginação'],
            correctIndex: 0,
            explanation:
              'Alucinação ocorre quando o modelo completa padrões textuais criando fatos, datas ou citações inexistentes.',
          },
        ],
      },
      {
        id: 'ia-l3',
        level: 'Intermediário',
        order: 3,
        title: 'IA para Trabalho, Atendimento & Conteúdo',
        subtitle: 'Acelere e-mails, propostas, roteiros e respostas a clientes sem perder seu tom humano.',
        estimatedMinutes: 6,
        xpReward: 50,
        steps: [
          {
            id: 'ia-l3-g1',
            type: 'guide',
            badge: 'Passo a passo · Trabalho',
            title: 'Deixe a IA fazer o rascunho; você coloca a estratégia e o toque final',
            summary:
              'A produtividade real surge quando você usa IA para vencer a "página em branco" e padronizar tarefas repetitivas.',
            walkthrough: [
              {
                title: '1. Dê exemplos do seu tom de voz (few-shot)',
                detail: 'Cole 1 ou 2 mensagens reais que você já escreveu e diga: "Escreva no mesmo estilo".',
              },
              {
                title: '2. Reaproveite conteúdo',
                detail: 'Transforme 1 texto longo em 5 legendas, 1 roteiro de vídeo e 1 resumo de e-mail.',
              },
              {
                title: '3. Nunca cole dados sigilosos sem cuidado',
                detail: 'Evite enviar CPF, senhas, contratos confidenciais ou dados bancários de clientes.',
              },
            ],
            tip: 'Troque adjetivos exagerados gerados pela IA ("revolucionário!", "imperdível!") por fatos e benefícios concretos.',
          },
          {
            id: 'ia-l3-c1',
            type: 'choice',
            prompt: 'O que é a técnica de "few-shot prompting" (exemplos no prompt)?',
            options: [
              'Usar frases de no máximo 3 palavras',
              'Fornecer 1 a 3 exemplos do resultado esperado para a IA seguir o mesmo padrão',
              'Desligar o computador após usar IA',
              'Enviar fotos borradas',
            ],
            correctIndex: 1,
            explanation:
              'Mostrar exemplos reais de entrada/saída é uma das técnicas mais eficazes para controlar tom, formato e qualidade.',
          },
          {
            id: 'ia-l3-c2',
            type: 'choice',
            prompt: 'O que você deve EVITAR colar em chats públicos de IA?',
            options: [
              'Ideias de post para blog',
              'Senhas, CPF e dados confidenciais de clientes',
              'Rascunho de convite de evento',
              'Perguntas sobre fórmulas do Excel',
            ],
            correctIndex: 1,
            explanation:
              'Proteja sempre a privacidade (LGPD): anonimize nomes e remova dados pessoais ou financeiros antes de colar.',
          },
        ],
      },
      {
        id: 'ia-l4',
        level: 'Pro',
        order: 4,
        title: 'Fluxos Avançados & Revisão Crítica',
        subtitle: 'Encadeie etapas (prompt chaining), crie checklists e valide tudo como um editor sênior.',
        estimatedMinutes: 7,
        xpReward: 60,
        steps: [
          {
            id: 'ia-l4-g1',
            type: 'guide',
            badge: 'Passo a passo · Nível Pro',
            title: 'Encadeamento de prompts (Prompt Chaining)',
            summary:
              'Em vez de pedir um projeto inteiro em 1 frase gigante, quebre em etapas onde cada saída alimenta a próxima.',
            walkthrough: [
              {
                title: 'Etapa 1 · Diagnóstico e estrutura',
                detail: 'Peça apenas o índice ou plano do projeto e ajuste o que faltar.',
              },
              {
                title: 'Etapa 2 · Desenvolvimento por partes',
                detail: 'Peça para detalhar cada seção separadamente com profundidade.',
              },
              {
                title: 'Etapa 3 · Crítica e melhoria',
                detail: 'Diga: "Atue como revisor rigoroso e liste 5 pontos fracos, lacunas ou riscos desse texto".',
              },
              {
                title: 'Etapa 4 · Validação humana',
                detail: 'Cheque fatos, ajuste ao seu público real e assine com responsabilidade.',
              },
            ],
            tip: 'Usar a própria IA para criticar o primeiro rascunho antes de melhorar eleva drasticamente a qualidade final.',
          },
          {
            id: 'ia-l4-order',
            type: 'order',
            prompt: 'Ordene o fluxo profissional de encadeamento de prompts:',
            items: [
              'Validar fatos e fazer revisão humana final',
              'Pedir o plano/estrutura e aprovar',
              'Pedir para criticar e apontar falhas do rascunho',
              'Desenvolver cada seção por partes',
            ],
            correctOrder: [
              'Pedir o plano/estrutura e aprovar',
              'Desenvolver cada seção por partes',
              'Pedir para criticar e apontar falhas do rascunho',
              'Validar fatos e fazer revisão humana final',
            ],
            explanation:
              'Separar planejamento, execução, autocrítica e revisão humana evita textos rasos e reduz erros.',
          },
          {
            id: 'ia-l4-c1',
            type: 'choice',
            prompt: 'Qual pergunta final ajuda a detectar falhas em um texto gerado por IA?',
            options: [
              'Me diga que ficou perfeito',
              'Liste possíveis erros, premissas sem prova e pontos que preciso verificar manualmente',
              'Adicione mais emojis',
              'Traduza para outro idioma sem revisar',
            ],
            correctIndex: 1,
            explanation:
              'Pedir uma auditoria crítica revela lacunas e afirmações duvidosas que precisam de verificação.',
          },
        ],
      },
    ],
  },
  {
    id: 'automacao-tarefas-processos',
    category: 'Produtividade & Office',
    title: 'Automação de Tarefas e Processos',
    shortTitle: 'Automação',
    tagline:
      'Conecte planilhas, formulários, alertas e e-mails para eliminar tarefas repetitivas e ganhar horas toda semana.',
    accent: 'green',
    iconKey: 'workflow',
    lessons: [
      {
        id: 'au-l1',
        level: 'Nível 0',
        order: 1,
        title: 'Mapeando o Que Vale Automatizar',
        subtitle: 'Identifique tarefas repetitivas antes de abrir qualquer ferramenta.',
        estimatedMinutes: 5,
        xpReward: 40,
        steps: [
          {
            id: 'au-l1-g1',
            type: 'guide',
            badge: 'Passo a passo · Diagnóstico',
            title: 'A regra de ouro da automação: não automatize o caos',
            summary:
              'Uma boa candidata à automação é uma tarefa frequente, previsível, manual e baseada em regras claras.',
            walkthrough: [
              {
                title: '1. Liste suas tarefas da semana',
                detail: 'Anote onde você copia e cola dados entre formulários, planilhas, e-mails e WhatsApp.',
              },
              {
                title: '2. Desenhe o fluxo atual no papel',
                detail: 'Ex.: Cliente preenche formulário → salvo na planilha → mando e-mail de confirmação.',
              },
              {
                title: '3. Elimine passos inúteis primeiro',
                detail: 'Simplifique o processo manual antes de conectar ferramentas automáticas.',
              },
            ],
            tip: 'Comece pela automação pequena que economiza 10 minutos por dia — são mais de 40 horas ganhas por ano!',
          },
          {
            id: 'au-l1-c1',
            type: 'choice',
            prompt: 'Qual tarefa é a MELHOR candidata para automatizar primeiro?',
            options: [
              'Uma decisão estratégica que muda toda semana',
              'Copiar dados de cada formulário recebido para uma planilha e enviar um e-mail padrão de confirmação',
              'Uma reunião criativa anual',
              'Um processo que ninguém ainda definiu como funciona',
            ],
            correctIndex: 1,
            explanation:
              'Tarefas repetitivas, frequentes e com regras previsíveis trazem o maior retorno rápido ao automatizar.',
          },
        ],
      },
      {
        id: 'au-l2',
        level: 'Iniciante',
        order: 2,
        title: 'Gatilhos (Triggers), Condições e Ações',
        subtitle: 'Entenda a anatomia de qualquer fluxo em Make, Zapier, n8n ou Apps Script.',
        estimatedMinutes: 6,
        xpReward: 45,
        steps: [
          {
            id: 'au-l2-g1',
            type: 'guide',
            badge: 'Passo a passo · Fluxos',
            title: 'Toda automação funciona como: QUANDO → SE → FAÇA',
            summary:
              'Você não precisa ser programador avançado para conectar aplicativos modernos.',
            walkthrough: [
              {
                title: '1. Gatilho (Trigger — QUANDO)',
                detail: 'O evento que inicia tudo. Ex.: "Nova resposta recebida no Google Forms".',
              },
              {
                title: '2. Filtro / Condição (SE)',
                detail: 'Ex.: "SE o valor do orçamento for maior que R$ 1.000...".',
              },
              {
                title: '3. Ação (FAÇA)',
                detail: 'Ex.: "...crie uma linha na planilha e envie um alerta no e-mail do responsável".',
              },
            ],
            snippet: {
              label: 'Lógica do fluxo',
              content:
                'QUANDO: Nova resposta no formulário\nSE: Assunto == "Orçamento"\nFAÇA:\n  1. Adicionar linha no Google Sheets\n  2. Enviar e-mail de confirmação ao cliente',
            },
            tip: 'Use nomes claros nos campos do formulário (sem espaços estranhos) para facilitar o mapeamento automático.',
          },
          {
            id: 'au-l2-order',
            type: 'order',
            prompt: 'Coloque a estrutura de uma automação na ordem lógica:',
            items: [
              'Ação (registrar na planilha e avisar equipe)',
              'Gatilho (novo formulário enviado)',
              'Filtro (verificar se os dados estão completos)',
            ],
            correctOrder: [
              'Gatilho (novo formulário enviado)',
              'Filtro (verificar se os dados estão completos)',
              'Ação (registrar na planilha e avisar equipe)',
            ],
            explanation:
              'O gatilho dispara o fluxo, o filtro valida as condições e só então as ações são executadas.',
          },
          {
            id: 'au-l2-f1',
            type: 'fill',
            prompt: 'Complete o termo que representa o evento que inicia uma automação:',
            sentenceBefore: 'O evento inicial que dispara o fluxo é chamado de',
            sentenceAfter: '(trigger).',
            hint: 'Começa com "gat...".',
            options: ['gatilho', 'rodapé', 'backup', 'cache'],
            correctIndex: 0,
            explanation:
              'Gatilho (trigger) é o sinal que diz à ferramenta de automação que é hora de executar o restante do fluxo.',
          },
        ],
      },
      {
        id: 'au-l3',
        level: 'Intermediário',
        order: 3,
        title: 'Planilhas Conectadas & E-mails Automáticos',
        subtitle: 'Integre Google Forms, Sheets e Gmail usando templates dinâmicos.',
        estimatedMinutes: 6,
        xpReward: 50,
        steps: [
          {
            id: 'au-l3-g1',
            type: 'guide',
            badge: 'Passo a passo · Integração',
            title: 'Personalize mensagens usando variáveis da planilha',
            summary:
              'Com campos dinâmicos como {{nome}} e {{data}}, cada cliente recebe uma resposta única sem você digitar nada.',
            walkthrough: [
              {
                title: '1. Conecte o formulário à planilha',
                detail: 'No Google Forms → Respostas → Vincular ao Sheets para centralizar tudo.',
              },
              {
                title: '2. Adicione uma coluna "Status"',
                detail: 'Marque "Pendente", "Enviado" ou "Erro" para nunca perder controle ou mandar duplicado.',
              },
              {
                title: '3. Monte o template dinâmico',
                detail: 'Ex.: "Olá, {{nome}}! Recebemos seu pedido sobre {{servico}} e retornaremos até amanhã."',
              },
            ],
            tip: 'Sempre teste o fluxo primeiro enviando para o SEU próprio e-mail antes de ativar para clientes reais!',
          },
          {
            id: 'au-l3-c1',
            type: 'choice',
            prompt: 'Por que criar uma coluna "Status" na planilha de uma automação?',
            options: [
              'Deixar a fonte mais bonita',
              'Controlar quais linhas já foram processadas e evitar envios duplicados',
              'Ocupar mais memória no computador',
              'Substituir o assunto do e-mail',
            ],
            correctIndex: 1,
            explanation:
              'A coluna Status funciona como trava de segurança e histórico, evitando reenviar a mesma mensagem várias vezes.',
          },
        ],
      },
      {
        id: 'au-l4',
        level: 'Pro',
        order: 4,
        title: 'Tratamento de Erros, Logs & Manutenção',
        subtitle: 'Garanta que suas automações avisem se algo falhar — sem quebrar em silêncio.',
        estimatedMinutes: 7,
        xpReward: 60,
        steps: [
          {
            id: 'au-l4-g1',
            type: 'guide',
            badge: 'Passo a passo · Nível Pro',
            title: 'O que separa uma automação amadora de uma profissional',
            summary:
              'APIs mudam, planilhas têm campos vazios e tokens expiram. Profissionais preveem falhas desde o primeiro dia.',
            walkthrough: [
              {
                title: '1. Valide dados obrigatórios',
                detail: 'Antes de disparar um e-mail, confira se o campo contém "@" e não está em branco.',
              },
              {
                title: '2. Configure alertas de falha',
                detail: 'Ative notificação para você mesmo caso algum passo dê erro.',
              },
              {
                title: '3. Documente cada fluxo',
                detail: 'Anote em 3 linhas: objetivo, gatilho, contas conectadas e quem avisar se parar.',
              },
            ],
            tip: 'Revise suas automações críticas 1 vez por mês: 5 minutos evitam dias de leads perdidos.',
          },
          {
            id: 'au-l4-c1',
            type: 'choice',
            prompt: 'O que fazer antes de colocar uma automação de envio para clientes em produção?',
            options: [
              'Ativar direto para toda a base de clientes',
              'Testar com dados fictícios/seu próprio contato e configurar aviso de erro',
              'Apagar a planilha de backup',
              'Remover todas as validações de e-mail',
            ],
            correctIndex: 1,
            explanation:
              'Testes controlados + alertas de falha impedem envios errados em massa e garantem visibilidade caso algo pare.',
          },
          {
            id: 'au-l4-c2',
            type: 'choice',
            prompt: 'Qual boa prática evita que um fluxo fique misterioso quando outra pessoa precisa mexer nele?',
            options: [
              'Documentar objetivo, gatilho, ações e contas conectadas',
              'Deixar todos os passos sem nome (Etapa 1, Etapa 2...)',
              'Misturar 10 projetos no mesmo fluxo',
              'Nunca revisar as permissões',
            ],
            correctIndex: 0,
            explanation:
              'Documentação curta e nomes claros economizam horas na manutenção futura.',
          },
        ],
      },
    ],
  },
];
