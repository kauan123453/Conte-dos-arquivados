import type { TechCourse } from '../../types/techCourses';

export const PROGRAMMING_COURSES: TechCourse[] = [
  {
    id: 'desenvolvimento-sistemas',
    category: 'Programação & Sistemas',
    title: 'Desenvolvimento de Sistemas (do 0 ao Profissional)',
    shortTitle: 'Desenv. de Sistemas',
    tagline:
      'Lógica, banco de dados, APIs, front-end, back-end, arquitetura e publicação de projetos reais passo a passo.',
    accent: 'blue',
    iconKey: 'layers',
    lessons: [
      {
        id: 'ds-l1',
        level: 'Nível 0',
        order: 1,
        title: 'Lógica e Algoritmos na Prática',
        subtitle: 'Aprenda a pensar como um programa: entrada, processamento, decisão e saída.',
        estimatedMinutes: 6,
        xpReward: 40,
        steps: [
          {
            id: 'ds-l1-g1',
            type: 'guide',
            badge: 'Passo a passo · Base',
            title: 'Todo sistema segue o ciclo Entrada → Processamento → Saída',
            summary:
              'Antes de escolher qualquer linguagem, um desenvolvedor transforma um problema real em passos claros e sem ambiguidade (algoritmo).',
            walkthrough: [
              {
                title: '1. Defina a Entrada',
                detail: 'Quais dados o usuário fornece? Ex.: nota1 e nota2 de um aluno.',
              },
              {
                title: '2. Planeje o Processamento',
                detail: 'Qual regra transforma os dados? Ex.: soma = nota1 + nota2; media = soma / 2.',
              },
              {
                title: '3. Tome uma Decisão (se/senão)',
                detail: 'SE media >= 6 então "Aprovado", SENÃO "Recuperação".',
              },
              {
                title: '4. Mostre a Saída',
                detail: 'Exiba o resultado final de forma clara na tela.',
              },
            ],
            snippet: {
              label: 'Pseudocódigo',
              content:
                'LEIA nota1, nota2\nmedia = (nota1 + nota2) / 2\nSE media >= 6 ENTAO\n  ESCREVA "Aprovado"\nSENAO\n  ESCREVA "Recuperação"',
            },
            tip: 'Use parênteses em (nota1 + nota2) / 2! Sem eles, o computador divide nota2 por 2 antes de somar.',
          },
          {
            id: 'ds-l1-o1',
            type: 'order',
            prompt: 'Coloque as etapas de um algoritmo de login na ordem correta:',
            items: [
              'Mostrar tela inicial ou aviso de erro',
              'Receber e-mail e senha digitados',
              'Comparar os dados com o cadastro',
              'Validar se os campos não estão vazios',
            ],
            correctOrder: [
              'Receber e-mail e senha digitados',
              'Validar se os campos não estão vazios',
              'Comparar os dados com o cadastro',
              'Mostrar tela inicial ou aviso de erro',
            ],
            explanation:
              'Primeiro coletamos a entrada, validamos se existe conteúdo, processamos a comparação e só depois exibimos a saída ao usuário.',
          },
          {
            id: 'ds-l1-c1',
            type: 'choice',
            prompt:
              'Em media = nota1 + nota2 / 2, se nota1 = 8 e nota2 = 6, qual valor o computador calcula?',
            contextHint: 'Lembre da ordem matemática das operações (divisão antes da soma).',
            options: ['7', '11', '14', '6'],
            correctIndex: 1,
            explanation:
              'Sem parênteses, a divisão acontece primeiro: 6 / 2 = 3, e depois 8 + 3 = 11. O correto é (nota1 + nota2) / 2.',
          },
          {
            id: 'ds-l1-g2',
            type: 'guide',
            badge: 'Passo a passo · Repetição',
            title: 'Variáveis e Laços de Repetição',
            summary:
              'Variáveis guardam valores na memória com nomes claros. Laços (for/while) repetem uma tarefa sem copiar e colar código.',
            walkthrough: [
              {
                title: '1. Nomeie variáveis pelo significado',
                detail: 'Prefira precoUnitario e quantidade em vez de x e y.',
              },
              {
                title: '2. Use laço PARA percorrer listas',
                detail: 'Quando você tem uma lista de clientes ou produtos, um laço aplica a mesma regra em todos.',
              },
              {
                title: '3. Evite laços infinitos',
                detail: 'Em laços ENQUANTO (while), sempre garanta que a condição vai mudar em algum momento.',
              },
            ],
            tip: 'Antes de programar, teste sua lógica no papel com 2 ou 3 valores reais.',
          },
          {
            id: 'ds-l1-t1',
            type: 'type',
            prompt: 'Escreva a fórmula correta para calcular a média entre nota1 e nota2:',
            scenario: 'Corrija a precedência usando parênteses.',
            acceptedAnswers: [
              '(nota1 + nota2) / 2',
              '(nota1+nota2)/2',
              'media = (nota1 + nota2) / 2',
            ],
            displayAnswer: '(nota1 + nota2) / 2',
            hint: 'Some as duas notas dentro de parênteses e divida por 2.',
            explanation:
              'Os parênteses garantem que a soma aconteça antes da divisão por 2.',
          },
        ],
      },
      {
        id: 'ds-l2',
        level: 'Iniciante',
        order: 2,
        title: 'Banco de Dados Relacional & SQL',
        subtitle: 'Organize tabelas, chaves primárias/estrangeiras e consulte dados com segurança.',
        estimatedMinutes: 7,
        xpReward: 45,
        steps: [
          {
            id: 'ds-l2-g1',
            type: 'guide',
            badge: 'Passo a passo · Modelagem',
            title: 'Como estruturar tabelas sem duplicar dados',
            summary:
              'Em um banco relacional (PostgreSQL, MySQL), cada entidade vira uma tabela ligada por IDs únicos.',
            walkthrough: [
              {
                title: '1. Crie uma tabela para cada assunto',
                detail: 'Ex.: alunos, cursos e matriculas — nunca misture tudo em uma planilha gigante.',
              },
              {
                title: '2. Defina a Chave Primária (PRIMARY KEY)',
                detail: 'É o identificador único de cada linha, como id = 1, 2, 3.',
              },
              {
                title: '3. Ligue tabelas com Chave Estrangeira (FOREIGN KEY)',
                detail: 'Na tabela matriculas, guarde aluno_id e curso_id apontando para as outras tabelas.',
              },
            ],
            snippet: {
              label: 'SQL',
              content:
                'SELECT nome, email\nFROM alunos\nWHERE ativo = true\nORDER BY nome ASC;',
            },
            tip: 'Nunca rode UPDATE ou DELETE sem a cláusula WHERE — senão você altera ou apaga a tabela inteira!',
          },
          {
            id: 'ds-l2-f1',
            type: 'fill',
            prompt: 'Complete a consulta SQL para filtrar apenas alunos ativos:',
            sentenceBefore: 'SELECT nome FROM alunos',
            sentenceAfter: 'ativo = true;',
            hint: 'Cláusula SQL usada para aplicar condições de filtro.',
            options: ['ORDER BY', 'WHERE', 'GROUP BY', 'LIMIT'],
            correctIndex: 1,
            explanation:
              'WHERE filtra quais linhas serão retornadas (ou alteradas) na consulta SQL.',
          },
          {
            id: 'ds-l2-c1',
            type: 'choice',
            prompt: 'Para que serve uma chave estrangeira (FOREIGN KEY)?',
            contextHint: 'Pense em como ligar um pedido ao cliente que fez a compra.',
            options: [
              'Deixar o site mais colorido',
              'Relacionar um registro de uma tabela a um registro existente em outra',
              'Substituir senhas de login',
              'Aumentar a memória RAM do servidor',
            ],
            correctIndex: 1,
            explanation:
              'A chave estrangeira garante integridade relacional: um pedido só pode apontar para um cliente válido.',
          },
          {
            id: 'ds-l2-t1',
            type: 'type',
            prompt: 'Escreva o comando SQL para listar todas as colunas da tabela produtos:',
            scenario: 'Use o curinga * após SELECT.',
            acceptedAnswers: ['SELECT * FROM produtos', 'SELECT * FROM produtos;'],
            displayAnswer: 'SELECT * FROM produtos;',
            hint: 'Começa com SELECT * FROM ...',
            explanation:
              'SELECT * FROM produtos; busca todos os registros e colunas. Em produção, prefira listar só as colunas necessárias.',
          },
        ],
      },
      {
        id: 'ds-l3',
        level: 'Intermediário',
        order: 3,
        title: 'Front-end, Back-end & APIs REST',
        subtitle: 'Entenda como o navegador conversa com o servidor via HTTP e JSON.',
        estimatedMinutes: 7,
        xpReward: 50,
        steps: [
          {
            id: 'ds-l3-g1',
            type: 'guide',
            badge: 'Passo a passo · Integração',
            title: 'Como o Front-end conversa com o Back-end',
            summary:
              'O front-end é a tela que o usuário vê. O back-end valida regras, protege dados sensíveis e conversa com o banco via APIs REST.',
            walkthrough: [
              {
                title: '1. Escolha o verbo HTTP certo',
                detail: 'GET busca dados, POST cria, PUT/PATCH atualiza e DELETE remove.',
              },
              {
                title: '2. Trafegue dados em JSON',
                detail: 'Um formato leve com pares chave: valor, fácil de ler em qualquer linguagem.',
              },
              {
                title: '3. Retorne o status correto',
                detail: '200 (OK), 201 (Criado), 400 (Erro de dados), 401 (Não autenticado), 404 (Não encontrado), 500 (Erro interno).',
              },
            ],
            snippet: {
              label: 'JSON',
              content: '{\n  "id": 42,\n  "produto": "Teclado Mecânico",\n  "preco": 249.90\n}',
            },
            tip: 'Chaves de API, senhas de banco e regras de pagamento NUNCA ficam no front-end — sempre no back-end!',
          },
          {
            id: 'ds-l3-c1',
            type: 'choice',
            prompt: 'Qual método HTTP é o padrão para CRIAR um novo registro em uma API REST?',
            contextHint: 'Pense em "postar" um novo item no servidor.',
            options: ['GET', 'POST', 'DELETE', 'HEAD'],
            correctIndex: 1,
            explanation:
              'POST envia dados no corpo da requisição para criar novos recursos, normalmente retornando status 201 (Created).',
          },
          {
            id: 'ds-l3-f1',
            type: 'fill',
            prompt: 'Complete o código de status HTTP quando um endereço não existe:',
            sentenceBefore: 'Erro',
            sentenceAfter: '— Recurso não encontrado.',
            hint: 'É o código mais famoso da internet.',
            options: ['200', '201', '404', '500'],
            correctIndex: 2,
            explanation:
              'O status 404 indica que o endpoint ou recurso solicitado não foi encontrado no servidor.',
          },
          {
            id: 'ds-l3-o1',
            type: 'order',
            prompt: 'Ordene o fluxo completo ao salvar um cadastro:',
            items: [
              'Back-end valida dados e grava no banco',
              'Usuário preenche o formulário no front-end',
              'Front-end exibe confirmação na tela',
              'Front-end envia requisição POST com JSON',
            ],
            correctOrder: [
              'Usuário preenche o formulário no front-end',
              'Front-end envia requisição POST com JSON',
              'Back-end valida dados e grava no banco',
              'Front-end exibe confirmação na tela',
            ],
            explanation:
              'Sempre valide os dados também no back-end antes de persistir no banco, depois responda para atualizar a interface.',
          },
        ],
      },
      {
        id: 'ds-l4',
        level: 'Pro',
        order: 4,
        title: 'Arquitetura, Segurança & Deploy Real',
        subtitle: 'Separe responsabilidades, proteja variáveis de ambiente e publique com confiança.',
        estimatedMinutes: 8,
        xpReward: 60,
        steps: [
          {
            id: 'ds-l4-g1',
            type: 'guide',
            badge: 'Passo a passo · Nível Pro',
            title: 'Checklist profissional antes de colocar no ar',
            summary:
              'Sistemas profissionais são fáceis de manter, seguros e previsíveis quando vão para produção.',
            walkthrough: [
              {
                title: '1. Separe camadas',
                detail: 'Deixe rotas (controllers), regras de negócio (services) e acesso a dados (repositories) organizados em pastas distintas.',
              },
              {
                title: '2. Use variáveis de ambiente (.env)',
                detail: 'Nunca suba senhas ou chaves de API para o GitHub. Coloque-as nas configurações do provedor (ex.: Render, Cloud Run).',
              },
              {
                title: '3. Valide toda entrada e trate erros',
                detail: 'Retorne mensagens claras para o usuário e guarde detalhes técnicos apenas nos logs do servidor.',
              },
              {
                title: '4. Configure build e deploy contínuo',
                detail: 'Conecte o repositório Git com testes/linting automáticos antes de publicar.',
              },
            ],
            tip: 'Crie sempre um arquivo .env.example (sem valores secretos) para documentar quais variáveis o projeto precisa.',
          },
          {
            id: 'ds-l4-c1',
            type: 'choice',
            prompt: 'Onde devem ser armazenadas senhas de banco e chaves privadas de API?',
            contextHint: 'Nunca no código versionado no Git.',
            options: [
              'Direto no arquivo App.tsx',
              'Em variáveis de ambiente no servidor (.env fora do Git)',
              'Em um comentário no README.md',
              'No título da página HTML',
            ],
            correctIndex: 1,
            explanation:
              'Variáveis de ambiente mantêm segredos fora do código-fonte e permitem usar valores diferentes em desenvolvimento e produção.',
          },
          {
            id: 'ds-l4-c2',
            type: 'choice',
            prompt: 'Qual é o papel do arquivo .gitignore?',
            options: [
              'Acelerar o CSS do site',
              'Impedir que pastas pesadas e segredos (como node_modules e .env) sejam enviados ao GitHub',
              'Criar tabelas no banco automaticamente',
              'Compactar imagens em PNG',
            ],
            correctIndex: 1,
            explanation:
              'O .gitignore protege seu repositório contra arquivos sensíveis (.env) e dependências desnecessárias (node_modules).',
          },
          {
            id: 'ds-l4-t1',
            type: 'type',
            prompt: 'Qual o nome do arquivo oculto padrão usado para impedir que o .env suba ao Git?',
            scenario: 'Começa com um ponto.',
            acceptedAnswers: ['.gitignore', 'gitignore'],
            displayAnswer: '.gitignore',
            hint: 'Começa com .git...',
            explanation:
              'Coloque ".env" e "node_modules/" dentro do arquivo .gitignore logo no início de qualquer projeto.',
          },
        ],
      },
    ],
  },
  {
    id: 'programacao-multilinguagem',
    category: 'Programação & Sistemas',
    title: 'Programação Multilinguagem (HTML, CSS, JS & Python)',
    shortTitle: 'Prog. Multilinguagem',
    tagline:
      'Domine na prática as linguagens essenciais do mercado: estrutura web, visual responsivo, interatividade e Python.',
    accent: 'green',
    iconKey: 'terminal',
    lessons: [
      {
        id: 'pm-l1',
        level: 'Nível 0',
        order: 1,
        title: 'HTML5: A Estrutura da Web',
        subtitle: 'Monte páginas semânticas com títulos, links, imagens e botões acessíveis.',
        estimatedMinutes: 6,
        xpReward: 40,
        steps: [
          {
            id: 'pm-l1-g1',
            type: 'guide',
            badge: 'Passo a passo · HTML',
            title: 'Tags semânticas deixam seu site organizado e bem ranqueado',
            summary:
              'O HTML é o esqueleto da página. Cada tag diz ao navegador e ao Google o significado daquele bloco.',
            walkthrough: [
              {
                title: '1. Estrutura base',
                detail: 'Use <header> para o topo, <main> para o conteúdo principal e <footer> para o rodapé.',
              },
              {
                title: '2. Hierarquia de títulos',
                detail: 'Use apenas um <h1> por página (título principal) e organize subtítulos com <h2> e <h3>.',
              },
              {
                title: '3. Acessibilidade em imagens e links',
                detail: 'Sempre adicione o atributo alt descrevendo a imagem em <img src="..." alt="...">.',
              },
            ],
            snippet: {
              label: 'HTML',
              content:
                '<main>\n  <h1>Meu Portfólio</h1>\n  <p>Projetos criados com HTML5.</p>\n  <a href="#contato">Entrar em contato</a>\n</main>',
            },
            tip: 'Evite usar apenas <div> para tudo! Tags semânticas ajudam leitores de tela e SEO.',
          },
          {
            id: 'pm-l1-f1',
            type: 'fill',
            prompt: 'Complete a tag para criar um link clicável em HTML:',
            sentenceBefore: '<a',
            sentenceAfter: '"https://exemplo.com">Visitar site</a>',
            hint: 'Atributo que define o endereço de destino do link.',
            options: ['src=', 'href=', 'alt=', 'type='],
            correctIndex: 1,
            explanation:
              'Links (<a>) usam href="..."; imagens (<img>) usam src="...".',
          },
          {
            id: 'pm-l1-c1',
            type: 'choice',
            prompt: 'Qual atributo em <img> descreve a imagem para acessibilidade e SEO?',
            options: ['alt', 'href', 'border', 'color'],
            correctIndex: 0,
            explanation:
              'O atributo alt exibe um texto alternativo caso a imagem não carregue e permite que leitores de tela a descrevam.',
          },
          {
            id: 'pm-l1-t1',
            type: 'type',
            prompt: 'Escreva a tag de abertura do título principal de uma página HTML:',
            scenario: 'A tag de maior importância semântica.',
            acceptedAnswers: ['<h1>', 'h1'],
            displayAnswer: '<h1>',
            hint: 'Começa com <h e termina com >.',
            explanation:
              '<h1> marca o título principal da página; subtítulos usam <h2>, <h3> e assim por diante.',
          },
        ],
      },
      {
        id: 'pm-l2',
        level: 'Iniciante',
        order: 2,
        title: 'CSS3 & Layouts Responsivos',
        subtitle: 'Alinhe elementos com Flexbox, crie espaçamentos limpos e adapte para celular.',
        estimatedMinutes: 6,
        xpReward: 45,
        steps: [
          {
            id: 'pm-l2-g1',
            type: 'guide',
            badge: 'Passo a passo · CSS',
            title: 'Flexbox resolve 80% dos alinhamentos modernos',
            summary:
              'O CSS define cores, fontes, margens e posicionamento. Com Flexbox e Grid, o site funciona no PC e no celular.',
            walkthrough: [
              {
                title: '1. Ative o container flexível',
                detail: 'Aplique display: flex no elemento pai.',
              },
              {
                title: '2. Alinhe nos dois eixos',
                detail: 'justify-content controla o eixo horizontal; align-items controla o vertical.',
              },
              {
                title: '3. Use gap para espaçar',
                detail: 'gap: 16px dá espaço igual entre os itens sem gambiarra de margens.',
              },
            ],
            snippet: {
              label: 'CSS',
              content:
                '.cabecalho {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}',
            },
            tip: 'Sempre teste suas páginas em tela estreita (360px) para garantir que nada fique cortado no celular.',
          },
          {
            id: 'pm-l2-c1',
            type: 'choice',
            prompt: 'Qual propriedade CSS cria espaçamento automático entre itens de um Flexbox ou Grid?',
            options: ['gap', 'opacity', 'z-index', 'font-weight'],
            correctIndex: 0,
            explanation:
              'gap aplica espaçamento uniforme somente entre os itens filhos, deixando as bordas externas limpas.',
          },
          {
            id: 'pm-l2-f1',
            type: 'fill',
            prompt: 'Complete a propriedade para centralizar verticalmente itens em uma linha Flexbox:',
            sentenceBefore: 'display: flex;',
            sentenceAfter: 'center;',
            hint: 'Controla o alinhamento no eixo transversal.',
            options: ['align-items:', 'font-size:', 'display:', 'float:'],
            correctIndex: 0,
            explanation:
              'align-items: center alinha verticalmente (no eixo transversal) quando a direção padrão é row.',
          },
          {
            id: 'pm-l2-t1',
            type: 'type',
            prompt: 'Qual declaração CSS ativa o modo Flexbox?',
            scenario: 'Propriedade e valor separados por dois-pontos.',
            acceptedAnswers: ['display: flex', 'display: flex;', 'display:flex'],
            displayAnswer: 'display: flex;',
            hint: 'Usa a propriedade display.',
            explanation:
              'display: flex transforma o elemento em um container flexível, liberando justify-content, align-items e gap.',
          },
        ],
      },
      {
        id: 'pm-l3',
        level: 'Intermediário',
        order: 3,
        title: 'JavaScript: Interatividade no Navegador',
        subtitle: 'Use const/let, funções, arrays e eventos para dar vida às suas páginas.',
        estimatedMinutes: 7,
        xpReward: 50,
        steps: [
          {
            id: 'pm-l3-g1',
            type: 'guide',
            badge: 'Passo a passo · JavaScript',
            title: 'Manipulando dados e cliques em 3 passos',
            summary:
              'JavaScript é a linguagem nativa da web. Com ela você reage a cliques, valida formulários e consome APIs.',
            walkthrough: [
              {
                title: '1. Prefira const (e let só quando o valor muda)',
                detail: 'Isso evita reatribuições acidentais e deixa o código mais previsível.',
              },
              {
                title: '2. Transforme listas com map e filter',
                detail: 'filter seleciona itens; map transforma cada item em um novo formato.',
              },
              {
                title: '3. Escute ações com addEventListener',
                detail: 'Reaja a cliques, digitação e envio de formulários sem poluir o HTML.',
              },
            ],
            snippet: {
              label: 'JavaScript',
              content:
                'const precos = [10, 25, 50, 80];\nconst caros = precos.filter((p) => p >= 50);\nconsole.log(caros); // [50, 80]',
            },
            tip: 'Use === (igualdade estrita) em vez de == para evitar surpresas como "5" == 5 retornar verdadeiro.',
          },
          {
            id: 'pm-l3-c1',
            type: 'choice',
            prompt: 'Qual método de array cria uma nova lista apenas com os itens que passam em uma condição?',
            options: ['filter', 'pop', 'push', 'sort'],
            correctIndex: 0,
            explanation:
              'filter retorna um novo array mantendo somente os elementos onde a função retorna true.',
          },
          {
            id: 'pm-l3-f1',
            type: 'fill',
            prompt: 'Complete a comparação segura em JavaScript:',
            sentenceBefore: 'if (idade',
            sentenceAfter: '18) { liberar(); }',
            hint: 'Compara valor e tipo sem conversão automática.',
            options: ['=', '==', '===', '=>'],
            correctIndex: 2,
            explanation:
              '=== verifica valor e tipo ao mesmo tempo, evitando bugs silenciosos.',
          },
          {
            id: 'pm-l3-t1',
            type: 'type',
            prompt: 'Escreva a palavra-chave para declarar uma constante em JavaScript:',
            scenario: 'Mais recomendada que var.',
            acceptedAnswers: ['const'],
            displayAnswer: 'const',
            hint: 'Tem 5 letras e vem de "constante".',
            explanation:
              'Use const por padrão; troque para let apenas quando a variável precisar receber outro valor depois.',
          },
        ],
      },
      {
        id: 'pm-l4',
        level: 'Pro',
        order: 4,
        title: 'Python na Prática: Lógica e Automação',
        subtitle: 'Escreva scripts limpos com funções, dicionários e compreensão de listas.',
        estimatedMinutes: 7,
        xpReward: 60,
        steps: [
          {
            id: 'pm-l4-g1',
            type: 'guide',
            badge: 'Passo a passo · Python',
            title: 'Por que Python é tão produtiva',
            summary:
              'Python troca chaves {} por indentação clara, sendo ideal para automações, scripts, ciência de dados e IA.',
            walkthrough: [
              {
                title: '1. Respeite a indentação (4 espaços)',
                detail: 'Em Python, os espaços à esquerda definem o que pertence ao if, for ou def.',
              },
              {
                title: '2. Organize registros com dicionários',
                detail: 'cliente = {"nome": "Ana", "plano": "Pro"} funciona de forma semelhante ao JSON.',
              },
              {
                title: '3. Formate textos com f-strings',
                detail: 'f"Olá, {nome}!" é mais legível e rápido que concatenar com +.',
              },
            ],
            snippet: {
              label: 'Python',
              content:
                'def saudar(nome):\n    return f"Olá, {nome}! Bem-vindo."\n\nprint(saudar("Lucas"))',
            },
            tip: 'Use nomes em snake_case (ex.: calcular_desconto) para seguir o padrão oficial da comunidade Python (PEP 8).',
          },
          {
            id: 'pm-l4-c1',
            type: 'choice',
            prompt: 'Qual palavra-chave define uma função em Python?',
            options: ['function', 'def', 'func', 'var'],
            correctIndex: 1,
            explanation:
              'Em Python, funções começam com def nome_da_funcao(parametros): seguido de bloco indentado.',
          },
          {
            id: 'pm-l4-f1',
            type: 'fill',
            prompt: 'Complete o comando Python para exibir um texto na tela:',
            sentenceBefore: '',
            sentenceAfter: '("Olá, mundo!")',
            hint: 'Função nativa de saída no terminal.',
            options: ['console.log', 'echo', 'print', 'show'],
            correctIndex: 2,
            explanation:
              'print() imprime valores no terminal em Python.',
          },
          {
            id: 'pm-l4-t1',
            type: 'type',
            prompt: 'Escreva uma f-string Python que exibe "Oi, Ana" usando a variável nome:',
            scenario: 'Use f"..." com chaves ao redor da variável.',
            acceptedAnswers: ['f"Oi, {nome}"', "f'Oi, {nome}'", 'print(f"Oi, {nome}")'],
            displayAnswer: 'f"Oi, {nome}"',
            hint: 'Coloque a letra f antes das aspas e {nome} dentro.',
            explanation:
              'As f-strings interpolam variáveis diretamente dentro da string usando chaves {}.',
          },
        ],
      },
    ],
  },
];
