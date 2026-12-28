import type { TechCourse } from '../../types/techCourses';

export const DIGITAL_COURSES: TechCourse[] = [
  {
    id: 'criacao-sites-ia-nocode',
    category: 'Negócios & Digital',
    title: 'Criação de Sites com IA e No-Code',
    shortTitle: 'Sites com IA',
    tagline:
      'Planeje, monte, otimize para Google e publique sites profissionais e rápidos usando IA e ferramentas visuais.',
    accent: 'blue',
    iconKey: 'globe',
    lessons: [
      {
        id: 'cs-l1',
        level: 'Nível 0',
        order: 1,
        title: 'Estrutura de um Site Que Converte',
        subtitle: 'Antes de abrir qualquer editor, organize as seções que guiam o visitante.',
        estimatedMinutes: 5,
        xpReward: 40,
        steps: [
          {
            id: 'cs-l1-g1',
            type: 'guide',
            badge: 'Passo a passo · Planejamento',
            title: 'As 5 seções essenciais de uma página profissional',
            summary:
              'Um site bonito que não deixa claro o que você faz nem como entrar em contato perde clientes em 5 segundos.',
            walkthrough: [
              {
                title: '1. Dobra inicial (Hero)',
                detail: 'Título claro do benefício + subtítulo curto + 1 botão principal de ação (CTA).',
              },
              {
                title: '2. Prova de valor / Serviços',
                detail: 'Mostre de forma escaneável o que você entrega (3 a 6 cards objetivos).',
              },
              {
                title: '3. Prova social',
                detail: 'Depoimentos reais, portfólio ou números que comprovem confiança.',
              },
              {
                title: '4. Perguntas frequentes (FAQ)',
                detail: 'Tire as objeções mais comuns (preço, prazo, garantia, atendimento).',
              },
              {
                title: '5. Contato fácil',
                detail: 'Botão de WhatsApp, formulário curto e rodapé organizado.',
              },
            ],
            tip: 'Defina UM objetivo principal por página (ex.: agendar orçamento no WhatsApp).',
          },
          {
            id: 'cs-l1-order',
            type: 'order',
            prompt: 'Ordene as seções de uma landing page do topo até o rodapé:',
            items: [
              'Chamada final e formulário/WhatsApp',
              'Hero com título claro e botão principal',
              'Depoimentos e resultados (prova social)',
              'Lista clara de serviços ou benefícios',
            ],
            correctOrder: [
              'Hero com título claro e botão principal',
              'Lista clara de serviços ou benefícios',
              'Depoimentos e resultados (prova social)',
              'Chamada final e formulário/WhatsApp',
            ],
            explanation:
              'Primeiro capturamos atenção (Hero), mostramos o valor, geramos confiança com provas e encerramos com a conversão.',
          },
          {
            id: 'cs-l1-c1',
            type: 'choice',
            prompt: 'O que significa a sigla CTA em criação de sites?',
            options: [
              'Call to Action (Chamada para Ação, como "Solicitar orçamento")',
              'Cópia Total do Arquivo',
              'Cor da Tela Atual',
              'Cadastro Temporário Aberto',
            ],
            correctIndex: 0,
            explanation:
              'CTA é o botão ou link principal que orienta o próximo passo do visitante.',
          },
        ],
      },
      {
        id: 'cs-l2',
        level: 'Iniciante',
        order: 2,
        title: 'Montagem Visual & Responsividade Mobile',
        subtitle: 'Deixe seu site leve e fácil de usar tanto no celular quanto no computador.',
        estimatedMinutes: 6,
        xpReward: 45,
        steps: [
          {
            id: 'cs-l2-g1',
            type: 'guide',
            badge: 'Passo a passo · Mobile First',
            title: 'Mais de 70% dos acessos locais vêm do celular',
            summary:
              'Ao montar páginas com IA ou construtores No-Code, revise sempre a visualização mobile antes de publicar.',
            walkthrough: [
              {
                title: '1. Tamanho legível e áreas de toque',
                detail: 'Use fontes de pelo menos 16px no corpo e botões confortáveis para clicar com o polegar.',
              },
              {
                title: '2. Imagens otimizadas',
                detail: 'Prefira formato WebP ou JPG leve para o site abrir rápido no 4G.',
              },
              {
                title: '3. Contraste forte',
                detail: 'Evite cinza claro sobre fundo branco ou texto sobre foto sem camada escura por trás.',
              },
            ],
            tip: 'Use sempre o mesmo par de fontes e paleta enxuta para transmitir profissionalismo imediato.',
          },
          {
            id: 'cs-l2-c1',
            type: 'choice',
            prompt: 'Por que otimizar o peso das imagens antes de publicar um site?',
            options: [
              'Para o site carregar rápido no celular e melhorar a posição no Google',
              'Para deixar as letras maiores',
              'Para mudar o nome do domínio',
              'Para remover o botão de voltar',
            ],
            correctIndex: 0,
            explanation:
              'Sites lentos fazem visitantes desistirem antes mesmo de ler a oferta e prejudicam o SEO.',
          },
        ],
      },
      {
        id: 'cs-l3',
        level: 'Intermediário',
        order: 3,
        title: 'Textos, SEO Básico & Aceleração com IA',
        subtitle: 'Configure título, descrição e palavras-chave para aparecer nas buscas.',
        estimatedMinutes: 6,
        xpReward: 50,
        steps: [
          {
            id: 'cs-l3-g1',
            type: 'guide',
            badge: 'Passo a passo · SEO',
            title: 'Os 4 ajustes de SEO que todo site precisa ter',
            summary:
              'SEO (Search Engine Optimization) ajuda o Google a entender sobre o que é sua página e mostrá-la para quem procura.',
            walkthrough: [
              {
                title: '1. Title Tag clara (até ~60 caracteres)',
                detail: 'Ex.: "Clínica Sorriso | Dentista no Centro de Campinas".',
              },
              {
                title: '2. Meta Description persuasiva (até ~155 caracteres)',
                detail: 'Explique o que a pessoa encontra e incentive o clique.',
              },
              {
                title: '3. Um único H1 com a palavra-chave',
                detail: 'Alinhe o título principal com o que seu cliente digita no Google.',
              },
              {
                title: '4. Sitemap.xml e Search Console',
                detail: 'Envie o endereço do site no Google Search Console para acelerar a indexação.',
              },
            ],
            tip: 'Use a IA para gerar rascunhos de títulos e meta descriptions, mas revise sempre para soar natural e real.',
          },
          {
            id: 'cs-l3-f1',
            type: 'fill',
            prompt: 'Complete o nome da ferramenta gratuita do Google para enviar o sitemap e acompanhar cliques:',
            sentenceBefore: 'Google',
            sentenceAfter: 'Console.',
            hint: 'Relacionado a busca (search).',
            options: ['Drive', 'Search', 'Sheets', 'Meet'],
            correctIndex: 1,
            explanation:
              'O Google Search Console permite verificar a propriedade do site, enviar o sitemap.xml e monitorar palavras-chave.',
          },
        ],
      },
      {
        id: 'cs-l4',
        level: 'Pro',
        order: 4,
        title: 'Domínio Próprio, SSL & Publicação Profissional',
        subtitle: 'Conecte seu .com.br, garanta cadeado HTTPS e teste tudo após subir.',
        estimatedMinutes: 6,
        xpReward: 60,
        steps: [
          {
            id: 'cs-l4-g1',
            type: 'guide',
            badge: 'Passo a passo · Publicação',
            title: 'Checklist de lançamento sem dor de cabeça',
            summary:
              'Publicar o site é só metade do caminho: valide domínio, HTTPS, links e experiência real.',
            walkthrough: [
              {
                title: '1. Registre um domínio simples (.com.br)',
                detail: 'Curto, fácil de pronunciar e sem hífens desnecessários (ex.: registro.br).',
              },
              {
                title: '2. Aponte DNS e ative HTTPS (SSL)',
                detail: 'Adicione o domínio na hospedagem (Render, Vercel, etc.) e confirme o cadeado de segurança.',
              },
              {
                title: '3. Teste formulários e links no celular',
                detail: 'Clique em cada botão, link de WhatsApp e menu como se fosse um cliente real.',
              },
              {
                title: '4. Configure redirecionamento www ↔ raiz',
                detail: 'Evita conteúdo duplicado e garante que qualquer variação funcione.',
              },
            ],
            tip: 'Após trocar o domínio, lembre de atualizar os domínios autorizados de login (ex.: Firebase Auth) e o Search Console.',
          },
          {
            id: 'cs-l4-c1',
            type: 'choice',
            prompt: 'O que garante o "cadeado" de segurança (HTTPS) no endereço do site?',
            options: [
              'Certificado SSL/TLS configurado no servidor ou hospedagem',
              'Deixar o fundo da página escuro',
              'Adicionar mais imagens na home',
              'Desativar o menu móvel',
            ],
            correctIndex: 0,
            explanation:
              'O certificado SSL/TLS criptografa a comunicação entre o navegador do visitante e o servidor.',
          },
          {
            id: 'cs-l4-t1',
            type: 'type',
            prompt: 'Qual protocolo seguro aparece no início do endereço de sites com certificado SSL?',
            scenario: '4 ou 5 letras.',
            acceptedAnswers: ['https', 'https://'],
            displayAnswer: 'https://',
            hint: 'Igual a http, mas com uma letra de segurança no final.',
            explanation:
              'HTTPS (HyperText Transfer Protocol Secure) é obrigatório para confiança, segurança e bom ranqueamento no Google.',
          },
        ],
      },
    ],
  },
  {
    id: 'design-digital-canva',
    category: 'Negócios & Digital',
    title: 'Design Digital & Canva para Negócios',
    shortTitle: 'Design & Canva',
    tagline:
      'Crie artes profissionais, identidade visual coerente, posts que prendem atenção e catálogos prontos para vender.',
    accent: 'green',
    iconKey: 'palette',
    lessons: [
      {
        id: 'dg-l1',
        level: 'Nível 0',
        order: 1,
        title: 'Hierarquia Visual, Cores & Contraste',
        subtitle: 'Aplique 4 regras simples para suas artes nunca mais parecerem amadoras.',
        estimatedMinutes: 5,
        xpReward: 40,
        steps: [
          {
            id: 'dg-l1-g1',
            type: 'guide',
            badge: 'Passo a passo · Fundamentos',
            title: 'A regra 60-30-10 para combinar cores sem errar',
            summary:
              'Design não é enfeitar: é organizar a leitura para que o olho encontre primeiro o mais importante.',
            walkthrough: [
              {
                title: '1. Paleta 60-30-10',
                detail: '60% cor dominante neutra (fundo), 30% cor secundária (cards/blocos), 10% cor de destaque (botão/preço).',
              },
              {
                title: '2. Máximo de 2 fontes',
                detail: 'Uma forte para títulos e uma simples e legível para textos corridos.',
              },
              {
                title: '3. Espaço em branco respira',
                detail: 'Não preencha cada canto da arte! Margens generosas dão aspecto premium.',
              },
              {
                title: '4. Contraste real',
                detail: 'Texto claro em fundo escuro (ou vice-versa). Evite amarelo claro em fundo branco.',
              },
            ],
            tip: 'Antes de postar, afaste o celular da vista ou diminua o zoom: você ainda consegue ler o título principal?',
          },
          {
            id: 'dg-l1-c1',
            type: 'choice',
            prompt: 'Na regra 60-30-10, para que serve os 10% da cor de destaque?',
            options: [
              'Pintar o fundo inteiro',
              'Chamar atenção para botões, ofertas ou palavras-chave importantes',
              'Escrever textos longos em parágrafo',
              'Preencher bordas aleatórias',
            ],
            correctIndex: 1,
            explanation:
              'Quando a cor forte é usada com moderação (10%), ela guia instantaneamente o olhar do cliente para a ação.',
          },
        ],
      },
      {
        id: 'dg-l2',
        level: 'Iniciante',
        order: 2,
        title: 'Montando Sua Identidade Visual no Canva',
        subtitle: 'Configure paleta, fontes e variações de logo para manter consistência.',
        estimatedMinutes: 6,
        xpReward: 45,
        steps: [
          {
            id: 'dg-l2-g1',
            type: 'guide',
            badge: 'Passo a passo · Canva',
            title: 'Crie um kit de marca enxuto que funciona em qualquer lugar',
            summary:
              'Sua marca deve ser reconhecida mesmo antes de a pessoa ler o nome do perfil.',
            walkthrough: [
              {
                title: '1. Escolha códigos Hex exatos',
                detail: 'Ex.: #0B0B0D (preto), #F8FAFC (branco), #00A3FF (azul). Salve no Kit de Marca ou numa folha guia.',
              },
              {
                title: '2. Crie 2 versões do logo',
                detail: 'Horizontal (para site e cabeçalhos) e ícone quadrado (para foto de perfil do Instagram/WhatsApp).',
              },
              {
                title: '3. Salve um arquivo "Guia Visual"',
                detail: 'Reúna logo, cores, fontes e estilo de fotos em uma página só para consultar sempre.',
              },
            ],
            tip: 'Exporte logos com fundo transparente em PNG para aplicar sobre qualquer foto ou fundo.',
          },
          {
            id: 'dg-l2-f1',
            type: 'fill',
            prompt: 'Complete o formato de imagem ideal para salvar um logo com fundo transparente:',
            sentenceBefore: 'Exporte o logotipo em formato',
            sentenceAfter: 'com fundo transparente.',
            hint: '3 letras, diferente de JPG.',
            options: ['JPG', 'PNG', 'MP3', 'TXT'],
            correctIndex: 1,
            explanation:
              'PNG preserva transparência e bordas nítidas em logos e ícones; JPG sempre preenche o fundo.',
          },
        ],
      },
      {
        id: 'dg-l3',
        level: 'Intermediário',
        order: 3,
        title: 'Posts, Carrosséis & Catálogos de Venda',
        subtitle: 'Use formatos corretos (4:5, 9:16) e estrutura que segura a leitura.',
        estimatedMinutes: 6,
        xpReward: 50,
        steps: [
          {
            id: 'dg-l3-g1',
            type: 'guide',
            badge: 'Passo a passo · Redes',
            title: 'Dimensões certas ocupam mais espaço na tela do cliente',
            summary:
              'Criar na medida certa evita cortes automáticos e aumenta a taxa de leitura no feed.',
            walkthrough: [
              {
                title: '1. Feed / Carrossel vertical: 1080 × 1350 px (4:5)',
                detail: 'Ocupa mais tela no celular do que o antigo formato quadrado (1080×1080).',
              },
              {
                title: '2. Stories / Reels: 1080 × 1920 px (9:16)',
                detail: 'Deixe margem segura no topo e na base para não ficar atrás dos botões do app.',
              },
              {
                title: '3. Estrutura de carrossel que prende',
                detail: 'Capa com promessa clara → slides curtos (1 ideia cada) → último slide com CTA direto.',
              },
            ],
            tip: 'Alinhe sempre textos à esquerda em carrosséis educativos — fica muito mais rápido de ler do que centralizado.',
          },
          {
            id: 'dg-l3-c1',
            type: 'choice',
            prompt: 'Qual dimensão em pixels é ideal para Stories e Reels verticais (9:16)?',
            options: ['1080 × 1920 px', '500 × 500 px', '1920 × 400 px', '800 × 600 px'],
            correctIndex: 0,
            explanation:
              '1080 × 1920 px (proporção 9:16) preenche a tela inteira do celular em alta nitidez.',
          },
        ],
      },
      {
        id: 'dg-l4',
        level: 'Pro',
        order: 4,
        title: 'Templates Reutilizáveis & Exportação Profissional',
        subtitle: 'Produza em escala mantendo padrão e qualidade para redes ou impressão.',
        estimatedMinutes: 6,
        xpReward: 60,
        steps: [
          {
            id: 'dg-l4-g1',
            type: 'guide',
            badge: 'Passo a passo · Nível Pro',
            title: 'Organize templates para criar uma semana de artes em 30 minutos',
            summary:
              'Profissionais não começam do zero todo dia: constroem uma biblioteca enxuta de modelos próprios.',
            walkthrough: [
              {
                title: '1. Crie 4 templates-mestre',
                detail: '1 de dica/educativo, 1 de depoimento, 1 de oferta/produto e 1 de capa de carrossel.',
              },
              {
                title: '2. Nomeie páginas e pastas',
                detail: 'Separe por cliente/projeto e formato para achar tudo rápido.',
              },
              {
                title: '3. Exporte no formato certo para o destino',
                detail: 'Digital: PNG ou JPG leve (RGB). Impressão (panfleto/cartão): PDF para Impressão com marcas de corte e sangria.',
              },
            ],
            tip: 'Em materiais impressos, sempre ative "Sangria" para evitar filetes brancos após o corte na gráfica.',
          },
          {
            id: 'dg-l4-c1',
            type: 'choice',
            prompt: 'Qual opção de exportação no Canva é a mais indicada para enviar um cartão de visita à gráfica?',
            options: [
              'GIF animado',
              'PDF para Impressão com marcas de corte e sangria',
              'PNG de baixa resolução',
              'Vídeo MP4',
            ],
            correctIndex: 1,
            explanation:
              'PDF para Impressão mantém alta nitidez vetorial/300dpi e a sangria evita bordas brancas indesejadas após o corte.',
          },
        ],
      },
    ],
  },
  {
    id: 'marketing-local-gmn',
    category: 'Negócios & Digital',
    title: 'Marketing Local e Google Meu Negócio',
    shortTitle: 'Marketing Local',
    tagline:
      'Faça comércios e empresas aparecerem no topo das buscas locais, conquistem avaliações e atraiam clientes no WhatsApp.',
    accent: 'blue',
    iconKey: 'mappin',
    lessons: [
      {
        id: 'ml-l1',
        level: 'Nível 0',
        order: 1,
        title: 'Criando e Verificando o Perfil da Empresa no Google',
        subtitle: 'Garanta os dados certos (nome, categoria, horário e área atendida).',
        estimatedMinutes: 5,
        xpReward: 40,
        steps: [
          {
            id: 'ml-l1-g1',
            type: 'guide',
            badge: 'Passo a passo · Google Maps',
            title: 'Configure o Perfil da Empresa sem risco de suspensão',
            summary:
              'Aparecer no Google Maps é uma das formas gratuitas mais fortes de gerar ligações e visitas locais.',
            walkthrough: [
              {
                title: '1. Use o nome real do negócio',
                detail: 'Não encha o nome de palavras-chave falsas (isso pode suspender o perfil!).',
              },
              {
                title: '2. Escolha a categoria principal exata',
                detail: 'Ex.: "Barbearia", "Pizzaria", "Oficina mecânica". Ela pesa muito no ranqueamento.',
              },
              {
                title: '3. Preencha endereço, horário e telefone reais',
                detail: 'Mantenha o mesmo nome, endereço e telefone (NAP) no site e nas redes sociais.',
              },
              {
                title: '4. Conclua a verificação oficial',
                detail: 'Por vídeo, telefone ou carta conforme o Google solicitar para o perfil ficar visível.',
              },
            ],
            tip: 'Mantenha horários de feriados sempre atualizados — nada frustra mais um cliente local do que dar de cara na porta fechada.',
          },
          {
            id: 'ml-l1-c1',
            type: 'choice',
            prompt: 'Qual é o fator de configuração mais importante para o Google saber quando mostrar sua empresa?',
            options: [
              'Encher o nome de emojis',
              'Escolher a categoria principal exata e manter dados completos e consistentes',
              'Deixar o horário em branco',
              'Usar uma foto genérica da internet',
            ],
            correctIndex: 1,
            explanation:
              'A categoria correta + consistência de nome, endereço e telefone ajudam o Google a confiar e recomendar o perfil.',
          },
        ],
      },
      {
        id: 'ml-l2',
        level: 'Iniciante',
        order: 2,
        title: 'SEO Local: Fotos, Serviços & Descrição',
        subtitle: 'Complete cada aba para ganhar mais cliques que os concorrentes do bairro.',
        estimatedMinutes: 6,
        xpReward: 45,
        steps: [
          {
            id: 'ml-l2-g1',
            type: 'guide',
            badge: 'Passo a passo · Otimização',
            title: 'Um perfil completo converte muito mais que um perfil vazio',
            summary:
              'O Google avalia relevância, distância e destaque. Você controla relevância e destaque com conteúdo real.',
            walkthrough: [
              {
                title: '1. Cadastre todos os serviços/produtos',
                detail: 'Descreva cada serviço com as palavras que seu cliente realmente busca.',
              },
              {
                title: '2. Suba fotos reais frequentes',
                detail: 'Fachada, interior, equipe em ação, produtos reais e bastidores.',
              },
              {
                title: '3. Escreva uma descrição direta',
                detail: 'Diga o que faz, para quem, em qual cidade/bairro atende e qual é o diferencial.',
              },
            ],
            tip: 'Tire fotos nítidas e bem iluminadas na horizontal — elas funcionam melhor nos cards do Google Maps.',
          },
          {
            id: 'ml-l2-c1',
            type: 'choice',
            prompt: 'Quais são os 3 critérios principais que o Google usa para ranquear buscas locais?',
            options: [
              'Relevância, distância e destaque',
              'Cor do logo, idade do dono e número de stories',
              'Quantidade de hashtags e música de fundo',
              'Ter site apenas em inglês',
            ],
            correctIndex: 0,
            explanation:
              'Relevância (combinação com a busca), distância (proximidade do usuário) e destaque (avaliações e presença online) definem a ordem.',
          },
        ],
      },
      {
        id: 'ml-l3',
        level: 'Intermediário',
        order: 3,
        title: 'Avaliações 5 Estrelas & Prova Social',
        subtitle: 'Peça avaliações no momento certo e responda até as críticas com profissionalismo.',
        estimatedMinutes: 6,
        xpReward: 50,
        steps: [
          {
            id: 'ml-l3-g1',
            type: 'guide',
            badge: 'Passo a passo · Reputação',
            title: 'Como transformar clientes satisfeitos em avaliações reais',
            summary:
              'Avaliações recentes e respostas atenciosas aumentam confiança e melhoram sua posição nas buscas.',
            walkthrough: [
              {
                title: '1. Gere o link curto de avaliação',
                detail: 'No painel do perfil, copie o link direto "Pedir avaliações" para facilitar em 1 clique.',
              },
              {
                title: '2. Peça logo após uma entrega feliz',
                detail: 'Mande mensagem educada no WhatsApp agradecendo e enviando o link direto.',
              },
              {
                title: '3. Responda TODAS as avaliações',
                detail: 'Agradeça as positivas pelo nome e responda as negativas com calma, oferecendo solução no privado.',
              },
            ],
            tip: 'Nunca compre avaliações falsas — o Google remove e pode punir permanentemente o perfil.',
          },
          {
            id: 'ml-l3-c1',
            type: 'choice',
            prompt: 'Qual é a postura mais profissional ao receber uma avaliação negativa real no Google?',
            options: [
              'Apagar a empresa do mapa',
              'Responder com educação, reconhecer o problema e oferecer contato direto para resolver',
              'Discutir publicamente culpando o cliente',
              'Ignorar todas as avaliações',
            ],
            correctIndex: 1,
            explanation:
              'Novos clientes observam como você resolve problemas — uma resposta serena e resolutiva gera ainda mais confiança.',
          },
        ],
      },
      {
        id: 'ml-l4',
        level: 'Pro',
        order: 4,
        title: 'Conversão Direta no WhatsApp & Acompanhamento',
        subtitle: 'Encurte o caminho entre a busca no Google e o pedido fechado no WhatsApp.',
        estimatedMinutes: 6,
        xpReward: 60,
        steps: [
          {
            id: 'ml-l4-g1',
            type: 'guide',
            badge: 'Passo a passo · Nível Pro',
            title: 'Da busca no Google ao fechamento no WhatsApp',
            summary:
              'Atrair cliques é só o início: você precisa medir e atender rápido para transformar visitas em receita.',
            walkthrough: [
              {
                title: '1. Use link direto com mensagem pronta',
                detail: 'https://wa.me/55DDDNUMERO?text=Olá!+Vim+pelo+Google+e+quero+saber+mais.',
              },
              {
                title: '2. Publique atualizações semanais',
                detail: 'Use a aba Atualizações/Novidades do Google com ofertas, horários e fotos novas.',
              },
              {
                title: '3. Configure WhatsApp Business',
                detail: 'Adicione mensagem de saudação, catálogo de serviços e etiquetas (Novo, Orçamento, Fechado).',
              },
              {
                title: '4. Analise os insights mensais',
                detail: 'Acompanhe quantas ligações, rotas e cliques no site vieram do perfil e quais palavras geraram buscas.',
              },
            ],
            snippet: {
              label: 'Link direto WhatsApp',
              content: 'https://wa.me/5511999999999?text=Ol%C3%A1!%20Vim%20pelo%20Google.',
            },
            tip: 'Responder no WhatsApp em menos de 5 minutos multiplica drasticamente as chances de fechar o atendimento.',
          },
          {
            id: 'ml-l4-f1',
            type: 'fill',
            prompt: 'Complete o domínio oficial curto usado para criar links diretos para o WhatsApp:',
            sentenceBefore: 'https://',
            sentenceAfter: '/5511999999999',
            hint: 'Abreviação com ponto (wa...)',
            options: ['wa.me', 'wp.com', 'g.co', 't.me'],
            correctIndex: 0,
            explanation:
              'wa.me/55DDDNUMERO abre diretamente a conversa no WhatsApp sem o cliente precisar salvar o número na agenda.',
          },
          {
            id: 'ml-l4-c1',
            type: 'choice',
            prompt: 'Qual hábito simples ajuda a identificar de onde vêm seus melhores clientes locais?',
            options: [
              'Usar mensagem pré-preenchida ("Vim pelo Google") e acompanhar os relatórios mensais do perfil',
              'Desativar o telefone do perfil',
              'Nunca responder mensagens fora de hora',
              'Trocar o nome da empresa toda semana',
            ],
            correctIndex: 0,
            explanation:
              'Rastrear a origem ("Vim pelo Google") mostra o retorno real do seu trabalho de marketing local.',
          },
        ],
      },
    ],
  },
];
