import type { TechStep } from '../../types/techCourses';

/**
 * Extra child-friendly "do zero" analogy guides + abundant practice questions
 * merged into each lesson across all 8 technical and digital courses.
 */
export const TECH_EXTRA_STEPS_BY_LESSON: Record<string, TechStep[]> = {
  // ===== Desenvolvimento de Sistemas =====
  'ds-l1': [
    {
      id: 'ds-l1-xg0',
      type: 'guide',
      badge: 'Explicando do zero',
      title: 'Imagine que uma variável é uma caixinha com etiqueta',
      summary:
        'Pense em uma caixa de brinquedos onde você cola uma etiqueta escrita "idade" e guarda o número 12 lá dentro. Sempre que quiser saber ou mudar o valor, basta olhar a etiqueta!',
      walkthrough: [
        { title: '1. Etiqueta = nome da variável', detail: 'Ex.: nome = "Ana" ou moedas = 50.' },
        { title: '2. Trocar o que tem dentro', detail: 'Se Ana ganhar 10 moedas, a caixinha passa a guardar 60.' },
        { title: '3. Decidir como um semáforo (SE/SENÃO)', detail: 'SE sinal == verde → ande. SENÃO → pare e espere.' },
      ],
      tip: 'Todo aplicativo gigante (YouTube, WhatsApp, jogos) é feito de milhões dessas decisões simples bem organizadas.',
    },
    {
      id: 'ds-l1-xq1',
      type: 'choice',
      prompt: 'Se a caixinha "pontos" começa com 10 e somamos 5, qual é o novo valor guardado?',
      contextHint: 'Some o que já estava dentro com o novo valor.',
      options: ['5', '10', '15', '105'],
      correctIndex: 2,
      explanation: '10 + 5 = 15. A variável substitui o valor antigo pelo resultado novo.',
    },
    {
      id: 'ds-l1-xq2',
      type: 'fill',
      prompt: 'Complete a regra do semáforo em lógica de programação:',
      sentenceBefore: 'SE sinal == "verde" ENTÃO andar,',
      sentenceAfter: 'parar.',
      hint: 'Palavra usada para o caso contrário.',
      options: ['ENQUANTO', 'SENÃO', 'PARA', 'LEIA'],
      correctIndex: 1,
      explanation: 'SE trata o caso verdadeiro; SENÃO trata qualquer outro caso.',
    },
    {
      id: 'ds-l1-xq3',
      type: 'choice',
      prompt: 'Quando vale a pena usar um laço de repetição (loop)?',
      options: [
        'Quando você precisa fazer a mesma tarefa 100 vezes (ex.: enviar nota para 100 alunos)',
        'Quando o programa só mostra uma única frase fixa',
        'Para desligar a internet',
        'Para mudar a cor do monitor',
      ],
      correctIndex: 0,
      explanation: 'Laços evitam repetir código manualmente e tornam o sistema automático para listas de qualquer tamanho.',
    },
  ],
  'ds-l2': [
    {
      id: 'ds-l2-xq1',
      type: 'choice',
      prompt: 'Imagine um armário cheio de pastas etiquetadas. Em um banco de dados, cada pasta com linhas e colunas se chama:',
      options: ['Tabela', 'Teclado', 'Monitor', 'Botão'],
      correctIndex: 0,
      explanation: 'Tabelas guardam registros organizados (linhas) com informações fixas (colunas).',
    },
    {
      id: 'ds-l2-xq2',
      type: 'choice',
      prompt: 'Por que cada aluno recebe um "id" único (1, 2, 3...) no banco de dados?',
      options: [
        'Porque duas pessoas podem ter o mesmo nome, mas nunca o mesmo ID',
        'Para deixar o nome mais bonito',
        'Porque o computador não aceita letras',
        'Para gastar menos energia elétrica',
      ],
      correctIndex: 0,
      explanation: 'A chave primária (ID) identifica cada registro sem risco de confundir homônimos.',
    },
    {
      id: 'ds-l2-xq3',
      type: 'type',
      prompt: 'Escreva o comando SQL para apagar o aluno com id = 5 (não esqueça do WHERE!):',
      scenario: 'DELETE FROM tabela WHERE condicao;',
      acceptedAnswers: [
        'DELETE FROM alunos WHERE id = 5',
        'DELETE FROM alunos WHERE id = 5;',
        'delete from alunos where id=5',
      ],
      displayAnswer: 'DELETE FROM alunos WHERE id = 5;',
      hint: 'Começa com DELETE FROM alunos WHERE ...',
      explanation: 'O WHERE id = 5 garante que apenas aquele registro específico será removido.',
    },
  ],
  'ds-l3': [
    {
      id: 'ds-l3-xq1',
      type: 'guide',
      badge: 'Explicando do zero',
      title: 'Pense em uma API como o garçom de um restaurante',
      summary:
        'Você (front-end) escolhe o prato no cardápio. O garçom (API) leva o pedido até a cozinha (back-end), onde os ingredientes (banco de dados) ficam guardados, e traz o prato pronto.',
      walkthrough: [
        { title: '1. Cliente (Front-end)', detail: 'A tela bonita onde o usuário clica e digita.' },
        { title: '2. Garçom (API)', detail: 'Transporta o pedido e a resposta em segurança.' },
        { title: '3. Cozinha (Back-end)', detail: 'Confere regras, senhas e prepara a resposta final.' },
      ],
      tip: 'Assim o cliente nunca precisa entrar na cozinha (banco de dados) — muito mais seguro!',
    },
    {
      id: 'ds-l3-xq2',
      type: 'choice',
      prompt: 'Na analogia do restaurante, qual método HTTP significa "apenas consultar o cardápio / buscar dados"?',
      options: ['GET', 'POST', 'DELETE', 'PATCH'],
      correctIndex: 0,
      explanation: 'GET busca informações sem alterar nada no servidor.',
    },
  ],
  'ds-l4': [
    {
      id: 'ds-l4-xq1',
      type: 'choice',
      prompt: 'Qual a vantagem de testar pequenas partes do seu código antes de publicar?',
      options: [
        'Descobrir bugs antes que os usuários reais encontrem',
        'Aumentar o tamanho do arquivo sem motivo',
        'Evitar usar senhas',
        'Remover o botão de salvar',
      ],
      correctIndex: 0,
      explanation: 'Testes reduzem retrabalho e evitam que uma mudança quebre outra área do sistema.',
    },
  ],

  // ===== Programação Multilinguagem =====
  'pm-l1': [
    {
      id: 'pm-l1-xg0',
      type: 'guide',
      badge: 'Explicando do zero',
      title: 'HTML, CSS e JavaScript explicados como um boneco',
      summary: 'Imagine que criar um site é igual montar um boneco articulado!',
      walkthrough: [
        { title: '1. HTML = o esqueleto', detail: 'Define onde fica a cabeça (título), os braços (botões) e o corpo (texto).' },
        { title: '2. CSS = as roupas e cores', detail: 'Deixa tudo bonito, alinhado e adaptado ao tamanho da tela.' },
        { title: '3. JavaScript = o movimento', detail: 'Faz os botões reagirem, abrir janelas e calcular coisas na hora.' },
      ],
      tip: 'Você não precisa aprender os três juntos no primeiro dia — comece sempre pelo HTML!',
    },
    {
      id: 'pm-l1-xq1',
      type: 'choice',
      prompt: 'Qual tag HTML representa um parágrafo comum de texto?',
      options: ['<p>', '<h1>', '<img>', '<a>'],
      correctIndex: 0,
      explanation: '<p> vem de "paragraph" (parágrafo).',
    },
    {
      id: 'pm-l1-xq2',
      type: 'type',
      prompt: 'Escreva a tag HTML usada para criar um botão clicável com o texto "Oi":',
      scenario: 'Use abertura e fechamento.',
      acceptedAnswers: ['<button>Oi</button>', '<button>oi</button>', 'button'],
      displayAnswer: '<button>Oi</button>',
      hint: 'A tag se chama button.',
      explanation: '<button>Oi</button> cria um botão acessível para clique, teclado e leitores de tela.',
    },
  ],
  'pm-l2': [
    {
      id: 'pm-l2-xq1',
      type: 'choice',
      prompt: 'Qual propriedade CSS muda a cor de FUNDO de um elemento?',
      options: ['color', 'background-color', 'font-size', 'border-radius'],
      correctIndex: 1,
      explanation: 'color muda a cor do texto; background-color muda a cor de fundo.',
    },
    {
      id: 'pm-l2-xq2',
      type: 'choice',
      prompt: 'Para deixar os cantos de um card arredondados, usamos:',
      options: ['border-radius', 'font-style', 'gap', 'margin-top'],
      correctIndex: 0,
      explanation: 'Ex.: border-radius: 16px; arredonda suavemente os 4 cantos.',
    },
  ],
  'pm-l3': [
    {
      id: 'pm-l3-xq1',
      type: 'choice',
      prompt: 'O que acontece quando você executa console.log(2 + 3) no JavaScript?',
      options: ['Mostra 5 no console', 'Apaga a página', 'Escreve "23" na tela', 'Dá erro'],
      correctIndex: 0,
      explanation: 'Como ambos são números, o operador + soma e exibe 5.',
    },
    {
      id: 'pm-l3-xq2',
      type: 'fill',
      prompt: 'Complete o método para transformar cada número em dobro:',
      sentenceBefore: 'const dobro = nums.',
      sentenceAfter: '((n) => n * 2);',
      hint: 'Método de array que "mapeia" cada item para um novo valor.',
      options: ['map', 'filter', 'find', 'join'],
      correctIndex: 0,
      explanation: 'map percorre todos os itens e devolve uma nova lista do mesmo tamanho transformada.',
    },
  ],
  'pm-l4': [
    {
      id: 'pm-l4-xq1',
      type: 'choice',
      prompt: 'Em Python, o que acontece se você esquecer os 4 espaços de indentação dentro de um def?',
      options: ['Erro de sintaxe (IndentationError)', 'O código fica mais rápido', 'Ele cria o espaço sozinho', 'Nada acontece'],
      correctIndex: 0,
      explanation: 'A indentação define os blocos em Python — errar os espaços gera IndentationError.',
    },
  ],

  // ===== Pacote Office Completo =====
  'po-l1': [
    {
      id: 'po-l1-xg0',
      type: 'guide',
      badge: 'Explicando do zero',
      title: 'Excel é como um caderno quadriculado mágico',
      summary:
        'Cada quadradinho tem um endereço igual a um jogo de Batalha Naval: coluna (A, B, C...) + linha (1, 2, 3...). O quadradinho B3 fica na coluna B, linha 3!',
      walkthrough: [
        { title: '1. Quadradinho = Célula (ex.: B3)', detail: 'Onde você escreve um número, texto ou fórmula.' },
        { title: '2. O sinal "=" acorda a mágica', detail: 'Se digitar 2+2 ele mostra texto. Se digitar =2+2 ele calcula 4!' },
        { title: '3. Mudou o número, mudou o resultado', detail: 'O Excel refaz todas as contas sozinho em menos de 1 segundo.' },
      ],
      tip: 'Sempre aponte para a célula (ex.: =B2*C2) em vez de digitar os números fixos na fórmula.',
    },
    {
      id: 'po-l1-xq1',
      type: 'choice',
      prompt: 'Em uma planilha, qual é o endereço da célula na coluna C e linha 5?',
      options: ['5C', 'C5', 'C+5', '3-5'],
      correctIndex: 1,
      explanation: 'No Excel, sempre vem a letra da coluna primeiro e o número da linha depois: C5.',
    },
    {
      id: 'po-l1-xq2',
      type: 'type',
      prompt: 'Qual símbolo precisa vir sempre antes de qualquer fórmula no Excel?',
      scenario: 'Apenas 1 caractere.',
      acceptedAnswers: ['=', 'igual'],
      displayAnswer: '=',
      hint: 'É o símbolo matemático de igualdade.',
      explanation: 'Sem o sinal de igual (=), o Excel trata o que você digitou como texto comum.',
    },
  ],
  'po-l2': [
    {
      id: 'po-l2-xq1',
      type: 'choice',
      prompt: 'Qual atalho transforma rapidamente um intervalo de dados em Tabela oficial no Excel?',
      options: ['Ctrl + T (ou Ctrl + Alt + T)', 'Ctrl + P', 'Ctrl + Z', 'Alt + F4'],
      correctIndex: 0,
      explanation: 'Ctrl + T cria uma Tabela estruturada com filtros, cores alternadas e expansão automática nas fórmulas.',
    },
  ],
  'po-l3': [
    {
      id: 'po-l3-xq1',
      type: 'choice',
      prompt: 'Qual atalho salva rapidamente seu documento no Word, Excel e PowerPoint?',
      options: ['Ctrl + B (em PT-BR) / Ctrl + S (em EN)', 'Ctrl + X', 'Ctrl + N', 'Esc'],
      correctIndex: 0,
      explanation: 'No Office em português, Ctrl + B salva (B = backup/salvar); em inglês/web, Ctrl + S.',
    },
  ],
  'po-l4': [
    {
      id: 'po-l4-xq1',
      type: 'choice',
      prompt: 'Por que evitar encher um slide com parágrafos longos?',
      options: [
        'Porque a plateia lê em vez de ouvir você e perde a mensagem principal',
        'Porque o PowerPoint não aceita mais de 5 palavras',
        'Porque muda a cor das letras',
        'Porque desativa o projetor',
      ],
      correctIndex: 0,
      explanation: 'Use tópicos curtos (ou 1 frase forte) no slide e desenvolva os detalhes falando!',
    },
  ],

  // ===== Inteligência Artificial na Prática =====
  'ia-l1': [
    {
      id: 'ia-l1-xg0',
      type: 'guide',
      badge: 'Explicando do zero',
      title: 'Pense na IA como um assistente super rápido que não lê sua mente',
      summary:
        'Se você pedir "faz um bolo", ele não sabe se é de chocolate ou cenoura, grande ou pequeno. Quanto mais detalhes claros você der, mais gostoso fica o resultado!',
      walkthrough: [
        { title: '1. Diga quem ela é', detail: 'Ex.: "Seja um professor paciente".' },
        { title: '2. Conte o seu caso', detail: 'Ex.: "Tenho 13 anos e estou começando do zero".' },
        { title: '3. Peça a tarefa exata', detail: 'Ex.: "Me explique frações usando uma pizza".' },
      ],
      tip: 'Não gostou da primeira resposta? Não desista — peça ajustes como "deixe mais curto" ou "dê mais 2 exemplos".',
    },
    {
      id: 'ia-l1-xq1',
      type: 'choice',
      prompt: 'Se a IA deu uma resposta muito complicada, o que você deve fazer?',
      options: [
        'Fechar o site e desistir',
        'Pedir: "Explique de forma bem mais simples, usando um exemplo do dia a dia"',
        'Enviar a mesma pergunta sem mudar nada',
        'Copiar mesmo sem entender',
      ],
      correctIndex: 1,
      explanation: 'A conversa com a IA é iterativa: ajustar o pedido refina imediatamente a resposta.',
    },
  ],
  'ia-l2': [
    {
      id: 'ia-l2-xq1',
      type: 'choice',
      prompt: 'Qual pedido usa a Técnica Feynman para facilitar qualquer matéria difícil?',
      options: [
        'Explique esse assunto como se eu tivesse 12 anos, com uma analogia simples',
        'Use apenas palavras técnicas em latim',
        'Escreva 10 páginas sem exemplo',
        'Esconda o significado',
      ],
      correctIndex: 0,
      explanation: 'Explicações simples com analogias revelam a essência do conteúdo antes dos detalhes técnicos.',
    },
  ],
  'ia-l3': [
    {
      id: 'ia-l3-xq1',
      type: 'choice',
      prompt: 'Ao usar IA para responder clientes, o que sempre precisa passar por revisão humana?',
      options: [
        'Preços, prazos, promessas de entrega e tom educado',
        'Somente a fonte do celular',
        'Nada, pode mandar direto sem ler',
        'Apenas os emojis',
      ],
      correctIndex: 0,
      explanation: 'Valores e prazos errados geram prejuízo e quebram a confiança do cliente.',
    },
  ],
  'ia-l4': [
    {
      id: 'ia-l4-xq1',
      type: 'choice',
      prompt: 'Qual é a maior vantagem de quebrar um projeto grande em vários prompts menores?',
      options: [
        'Você controla cada etapa, corrige o rumo cedo e obtém respostas muito mais profundas',
        'Gasta menos bateria do monitor',
        'Impede o uso de listas',
        'Elimina a necessidade de revisar',
      ],
      correctIndex: 0,
      explanation: 'Etapas pequenas reduzem erros e garantem qualidade profissional no resultado final.',
    },
  ],

  // ===== Automação de Tarefas =====
  'au-l1': [
    {
      id: 'au-l1-xg0',
      type: 'guide',
      badge: 'Explicando do zero',
      title: 'Automação é igual a uma fileira de peças de dominó',
      summary:
        'Você empurra só a primeira peça (o cliente enviou um formulário) e todas as outras caem sozinhas: salva na planilha, manda e-mail e avisa no celular!',
      walkthrough: [
        { title: '1. Empurrão inicial (Gatilho)', detail: 'Algo acontece: chegou uma mensagem ou pedido novo.' },
        { title: '2. Efeito dominó (Ações)', detail: 'Cada ferramenta faz sua parte automaticamente.' },
        { title: '3. Mais tempo livre', detail: 'Você foca no atendimento e em criar coisas novas.' },
      ],
      tip: 'Mesmo quem nunca programou pode montar fileiras de dominó digitais hoje em dia.',
    },
  ],
  'au-l2': [
    {
      id: 'au-l2-xq1',
      type: 'choice',
      prompt: 'Em uma automação, qual é o papel da condição (SE)?',
      options: [
        'Decidir qual caminho seguir dependendo da informação recebida',
        'Desligar o computador',
        'Duplicar todas as mensagens',
        'Apagar a planilha',
      ],
      correctIndex: 0,
      explanation: 'Ex.: SE o pedido for acima de R$ 500, avise o gerente; SENÃO, siga o fluxo padrão.',
    },
  ],
  'au-l3': [
    {
      id: 'au-l3-xq1',
      type: 'fill',
      prompt: 'Complete o exemplo de campo dinâmico usado em e-mails automáticos:',
      sentenceBefore: 'Olá,',
      sentenceAfter: '! Seu pedido foi confirmado.',
      hint: 'Coloque a variável entre chaves duplas.',
      options: ['{{nome}}', '#nome#', '(data)', 'fixo'],
      correctIndex: 0,
      explanation: '{{nome}} é substituído automaticamente pelo nome real de cada pessoa.',
    },
  ],
  'au-l4': [
    {
      id: 'au-l4-xq1',
      type: 'choice',
      prompt: 'Se um fluxo automático quebrar silenciosamente sem alertas, qual é o risco?',
      options: [
        'Clientes ficam sem resposta e pedidos são perdidos sem ninguém notar',
        'O site fica mais rápido',
        'Os e-mails se respondem sozinhos',
        'Nenhum risco',
      ],
      correctIndex: 0,
      explanation: 'Sempre configure alertas de erro para agir rápido se alguma conexão falhar.',
    },
  ],

  // ===== Criação de Sites com IA e No-Code =====
  'cs-l1': [
    {
      id: 'cs-l1-xg0',
      type: 'guide',
      badge: 'Explicando do zero',
      title: 'Pense no seu site como uma loja na rua mais movimentada',
      summary:
        'A vitrine (Hero) diz rápido o que você vende. Dentro da loja (Serviços) o cliente entende as opções. O caixa (Contato/WhatsApp) fecha a conversa sem fila!',
      walkthrough: [
        { title: '1. Vitrine clara', detail: 'Em 3 segundos a pessoa precisa saber o que você oferece.' },
        { title: '2. Prateleiras organizadas', detail: 'Poucos blocos, bem espaçados e fáceis de ler no celular.' },
        { title: '3. Porta aberta para falar com você', detail: 'Um botão claro e visível para WhatsApp ou formulário.' },
      ],
      tip: 'Se você precisa explicar seu site para alguém entender o que vende, simplifique o título!',
    },
  ],
  'cs-l2': [
    {
      id: 'cs-l2-xq1',
      type: 'choice',
      prompt: 'O que significa "site responsivo"?',
      options: [
        'Um site que se adapta automaticamente ao celular, tablet e computador sem cortar nada',
        'Um site que só abre em notebooks caros',
        'Um site sem texto',
        'Um site que muda de assunto toda hora',
      ],
      correctIndex: 0,
      explanation: 'Responsividade garante leitura confortável e botões fáceis de tocar em qualquer tamanho de tela.',
    },
  ],
  'cs-l3': [
    {
      id: 'cs-l3-xq1',
      type: 'choice',
      prompt: 'Qual arquivo ajuda o Google a descobrir rapidamente todas as páginas do seu site?',
      options: ['sitemap.xml', 'musica.mp3', 'foto.png', 'senha.txt'],
      correctIndex: 0,
      explanation: 'O sitemap.xml funciona como um mapa do seu site entregue ao Google Search Console.',
    },
  ],
  'cs-l4': [
    {
      id: 'cs-l4-xq1',
      type: 'choice',
      prompt: 'Qual é a diferença entre "domínio" e "hospedagem"?',
      options: [
        'Domínio é o endereço (ex.: suaempresa.com.br); hospedagem é a casa onde os arquivos do site ficam no ar',
        'Os dois são a mesma coisa',
        'Hospedagem é a cor dos botões',
        'Domínio é o tamanho da fonte',
      ],
      correctIndex: 0,
      explanation: 'Domínio aponta o caminho; a hospedagem (Render, Cloud Run etc.) mantém o site ligado 24h.',
    },
  ],

  // ===== Design Digital & Canva =====
  'dg-l1': [
    {
      id: 'dg-l1-xg0',
      type: 'guide',
      badge: 'Explicando do zero',
      title: 'Design bom é como um quarto arrumado',
      summary:
        'Quando tudo está amontoado, você não acha nada. Quando cada coisa tem seu lugar e há espaço livre para andar, tudo fica bonito e fácil de usar!',
      walkthrough: [
        { title: '1. Deixe o título gritar baixinho (maior)', detail: 'Quem olha a arte sabe logo por onde começar a leitura.' },
        { title: '2. Dê espaço entre as coisas', detail: 'Não cole texto na borda da imagem.' },
        { title: '3. Repita o mesmo estilo', detail: 'Use sempre suas mesmas 2 fontes e paleta.' },
      ],
      tip: 'Se ficar em dúvida, apague um enfeite em vez de colocar mais um!',
    },
  ],
  'dg-l2': [
    {
      id: 'dg-l2-xq1',
      type: 'choice',
      prompt: 'Por que usar sempre os mesmos códigos de cor (Hex) em todas as artes da marca?',
      options: [
        'Para o público reconhecer sua marca imediatamente em qualquer post ou anúncio',
        'Porque o Canva cobra por cor diferente',
        'Para diminuir o brilho da tela',
        'Porque só existem 3 cores no mundo',
      ],
      correctIndex: 0,
      explanation: 'Consistência visual constrói memória de marca e aparência profissional.',
    },
  ],
  'dg-l3': [
    {
      id: 'dg-l3-xq1',
      type: 'choice',
      prompt: 'Qual proporção vertical é recomendada para posts de Feed que ocupam mais tela no celular?',
      options: ['4:5 (1080 × 1350 px)', '16:9 horizontal pequeno', '1:5 bem fininho', '21:9 cinema'],
      correctIndex: 0,
      explanation: '4:5 ocupa mais altura no feed mobile do que o quadrado 1:1, prendendo mais atenção.',
    },
  ],
  'dg-l4': [
    {
      id: 'dg-l4-xq1',
      type: 'choice',
      prompt: 'Qual a vantagem de montar templates reutilizáveis?',
      options: [
        'Produzir mais rápido mantendo sempre o mesmo padrão visual profissional',
        'Ter que refazer tudo do zero todo dia',
        'Mudar a fonte em cada post',
        'Perder a identidade da marca',
      ],
      correctIndex: 0,
      explanation: 'Com 3 ou 4 modelos base, basta trocar texto e foto para criar novos materiais em minutos.',
    },
  ],

  // ===== Marketing Local & Google Meu Negócio =====
  'ml-l1': [
    {
      id: 'ml-l1-xg0',
      type: 'guide',
      badge: 'Explicando do zero',
      title: 'Google Meu Negócio é a placa da sua loja no mapa da cidade',
      summary:
        'Quando alguém escreve "padaria perto de mim" no celular, o Google mostra primeiro as lojas verificadas, bem preenchidas e bem avaliadas!',
      walkthrough: [
        { title: '1. Coloque a placa certa', detail: 'Nome real, endereço correto e horário verdadeiro.' },
        { title: '2. Mostre fotos de verdade', detail: 'Clientes gostam de ver como é o lugar antes de ir.' },
        { title: '3. Peça opiniões reais', detail: 'Estrelinhas verdadeiras de clientes felizes chamam novos clientes.' },
      ],
      tip: 'É totalmente gratuito criar e manter o Perfil da Empresa no Google.',
    },
  ],
  'ml-l2': [
    {
      id: 'ml-l2-xq1',
      type: 'choice',
      prompt: 'Qual tipo de foto gera mais confiança em um perfil local no Google Maps?',
      options: [
        'Fotos reais e bem iluminadas da fachada, produtos e equipe',
        'Apenas montagens com textos gigantes',
        'Imagens borradas tiradas no escuro',
        'Fotos de outro país copiadas da internet',
      ],
      correctIndex: 0,
      explanation: 'Fotos autênticas ajudam o cliente a reconhecer sua porta na rua e confiam no seu trabalho.',
    },
  ],
  'ml-l3': [
    {
      id: 'ml-l3-xq1',
      type: 'choice',
      prompt: 'Por que responder até as avaliações 5 estrelas?',
      options: [
        'Mostra cuidado real com os clientes e sinaliza ao Google que o perfil está ativo',
        'Não serve para nada',
        'Apaga as estrelas recebidas',
        'Diminui o alcance no mapa',
      ],
      correctIndex: 0,
      explanation: 'Responder agradecendo pelo nome fideliza o cliente e fortalece a reputação para novos visitantes.',
    },
  ],
  'ml-l4': [
    {
      id: 'ml-l4-xq1',
      type: 'choice',
      prompt: 'Qual mensagem pronta no link de WhatsApp ajuda mais você a entender o cliente?',
      options: [
        'Olá! Vim pelo Google e gostaria de saber mais sobre [serviço].',
        'Oi',
        '...',
        'Link sem texto nenhum',
      ],
      correctIndex: 0,
      explanation: 'A mensagem pronta quebra o gelo para o cliente e já identifica que o contato veio do Google!',
    },
  ],
};
