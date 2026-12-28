import type { LabScenario, LabTile } from '../utils/codeFarmEngine';

function buildSoilGrid(
  width: number,
  height: number,
  custom?: (x: number, y: number) => Partial<LabTile>,
): LabTile[] {
  const tiles: LabTile[] = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const base: LabTile = {
        x,
        y,
        kind: 'soil',
        crop: 'none',
        growth: 0,
        water: 30,
      };
      tiles.push(custom ? { ...base, ...custom(x, y) } : base);
    }
  }
  return tiles;
}

export const CODE_FARM_SCENARIOS: LabScenario[] = [
  // =====================================================================
  // PROGRAMAÇÃO MULTILINGUAGEM — MODO FAZENDA DE CÓDIGO
  // =====================================================================
  {
    id: 'pm-lab-1',
    courseId: 'programacao-multilinguagem',
    mode: 'farm',
    level: 'Nível 0',
    title: 'Colha seu primeiro trigo',
    subtitle: 'Comande o drone passo a passo: ande até a planta dourada e colha!',
    missionText:
      'O trigo maduro está à direita do drone. Escreva dois comandos para andar para o Leste ("East") e colher ("harvest()").',
    width: 4,
    height: 2,
    startDrone: { x: 0, y: 0, dir: 'East' },
    tiles: buildSoilGrid(4, 2, (x, y) => {
      if (y === 0 && x === 1) return { crop: 'wheat', growth: 2, water: 80 };
      if (y === 0 && x === 2) return { crop: 'wheat', growth: 2, water: 80 };
      return {};
    }),
    goal: {
      harvestWheat: 2,
      summary: 'Colha os 2 trigos maduros',
    },
    starterCode: `# Dica: cada linha roda de cima para baixo!\nmove("East")\nharvest()\n# Agora ande mais uma vez e colha o segundo trigo:\n`,
    solutionCode: `move("East")\nharvest()\nmove("East")\nharvest()`,
    hints: [
      'O drone já colhe o primeiro trigo na casa (1, 0). Falta andar mais uma vez para o Leste.',
      'Copie as duas linhas finais: move("East") e depois harvest().',
    ],
    quickCommands: [
      { label: 'move("East")', insert: 'move("East")\n', desc: 'Anda para a direita' },
      { label: 'move("West")', insert: 'move("West")\n', desc: 'Anda para a esquerda' },
      { label: 'harvest()', insert: 'harvest()\n', desc: 'Colhe a planta madura' },
      { label: 'print("Oi!")', insert: 'print("Colhi trigo!")\n', desc: 'Escreve no console' },
    ],
    xpReward: 35,
  },
  {
    id: 'pm-lab-2',
    courseId: 'programacao-multilinguagem',
    mode: 'farm',
    level: 'Iniciante',
    title: 'Plante e regue uma fileira com "for"',
    subtitle: 'Em vez de repetir código, use um laço para plantar e regar 4 canteiros!',
    missionText:
      'Use "for i in range(4):" para plantar trigo, regar o canteiro e avançar para o Leste até completar os 4 espaços da fileira.',
    width: 4,
    height: 2,
    startDrone: { x: 0, y: 0, dir: 'East' },
    tiles: buildSoilGrid(4, 2, (_x, _y) => ({ water: 15 })),
    goal: {
      planted: 4,
      watered: 4,
      summary: 'Plante 4 sementes e regue 4 canteiros',
    },
    starterCode: `# Tudo que tiver 4 espaços à esquerda repete 4 vezes!\nfor i in range(4):\n    plant("wheat")\n    # Adicione water() e move("East") aqui dentro:\n`,
    solutionCode: `for i in range(4):\n    plant("wheat")\n    water()\n    move("East")`,
    hints: [
      'Use 4 espaços antes de water() e move("East") para ficar dentro do for.',
      'Regar faz a planta crescer imediatamente até ficar madura!',
    ],
    quickCommands: [
      { label: 'for i in range(4):', insert: 'for i in range(4):\n    ', desc: 'Repete 4 vezes' },
      { label: 'plant("wheat")', insert: 'plant("wheat")\n', desc: 'Planta trigo' },
      { label: 'water()', insert: 'water()\n', desc: 'Rega o solo' },
      { label: 'move("East")', insert: 'move("East")\n', desc: 'Vai para direita' },
    ],
    xpReward: 45,
  },
  {
    id: 'pm-lab-3',
    courseId: 'programacao-multilinguagem',
    mode: 'farm',
    level: 'Intermediário',
    title: 'Colheita inteligente com "if"',
    subtitle: 'Algumas plantas estão prontas e outras ainda estão crescendo. Use decisão!',
    missionText:
      'Percorra a fileira de 4 casas. Se can_harvest() for verdadeiro, colha e replante cenoura ("carrot"). Caso contrário, regue para acelerar!',
    width: 4,
    height: 2,
    startDrone: { x: 0, y: 0, dir: 'East' },
    tiles: buildSoilGrid(4, 2, (x, y) => {
      if (y === 0 && x === 0) return { crop: 'wheat', growth: 2, water: 80 };
      if (y === 0 && x === 1) return { crop: 'carrot', growth: 1, water: 20 };
      if (y === 0 && x === 2) return { crop: 'wheat', growth: 2, water: 80 };
      if (y === 0 && x === 3) return { crop: 'carrot', growth: 1, water: 20 };
      return {};
    }),
    goal: {
      harvestTotal: 2,
      planted: 2,
      watered: 2,
      summary: 'Colha 2 prontos, plante 2 e regue 2',
    },
    starterCode: `for i in range(4):\n    if can_harvest():\n        harvest()\n        plant("carrot")\n    else:\n        water()\n    move("East")`,
    solutionCode: `for i in range(4):\n    if can_harvest():\n        harvest()\n        plant("carrot")\n    else:\n        water()\n    move("East")`,
    hints: [
      'Clique em "Executar" para ver como o "if/else" toma decisões diferentes em cada canteiro!',
      'Depois tente trocar "carrot" por "pumpkin" (abóbora) para testar!',
    ],
    quickCommands: [
      { label: 'if can_harvest():', insert: 'if can_harvest():\n    ', desc: 'Testa se está maduro' },
      { label: 'else:', insert: 'else:\n    ', desc: 'Senão faz outra coisa' },
      { label: 'harvest()', insert: 'harvest()\n', desc: 'Colhe' },
      { label: 'plant("carrot")', insert: 'plant("carrot")\n', desc: 'Planta cenoura' },
      { label: 'water()', insert: 'water()\n', desc: 'Rega' },
    ],
    xpReward: 55,
  },
  {
    id: 'pm-lab-4',
    courseId: 'programacao-multilinguagem',
    mode: 'farm',
    level: 'Pro',
    title: 'Automação total com função "def"',
    subtitle: 'Crie seu próprio comando e faça o drone cuidar de toda a fazenda 4×3!',
    missionText:
      'Use "def cuidar_linha():" para criar uma rotina reutilizável que colhe o que estiver pronto, planta abóbora ("pumpkin") e rega cada casa. Limpe toda a fazenda!',
    width: 4,
    height: 3,
    startDrone: { x: 0, y: 0, dir: 'East' },
    tiles: buildSoilGrid(4, 3, (x, y) => {
      if ((x + y) % 2 === 0) return { crop: 'wheat', growth: 2, water: 70 };
      return { crop: 'pumpkin', growth: 1, water: 20 };
    }),
    goal: {
      harvestTotal: 6,
      planted: 4,
      summary: 'Colha 6 plantas maduras e replante 4',
    },
    starterCode: `def cuidar_casa():\n    if can_harvest():\n        harvest()\n        plant("pumpkin")\n    if needs_water():\n        water()\n\nfor linha in range(3):\n    for col in range(4):\n        cuidar_casa()\n        if col < 3:\n            move("East")\n    # Volte para a coluna 0 e desça uma linha:\n    for volta in range(3):\n        move("West")\n    move("South")\n`,
    solutionCode: `def cuidar_casa():\n    if can_harvest():\n        harvest()\n        plant("pumpkin")\n    if needs_water():\n        water()\n\nfor linha in range(3):\n    for col in range(4):\n        cuidar_casa()\n        if col < 3:\n            move("East")\n    for volta in range(3):\n        move("West")\n    move("South")`,
    hints: [
      'A função cuidar_casa() funciona como um "novo botão" que você inventou!',
      'Clique em Executar e acompanhe no modo 2x ou 4x o drone varrendo cada linha!',
    ],
    quickCommands: [
      { label: 'def cuidar_casa():', insert: 'def cuidar_casa():\n    ', desc: 'Cria uma função' },
      { label: 'if needs_water():', insert: 'if needs_water():\n    water()\n', desc: 'Verifica solo seco' },
      { label: 'plant("pumpkin")', insert: 'plant("pumpkin")\n', desc: 'Planta abóbora' },
      { label: 'move("South")', insert: 'move("South")\n', desc: 'Desce uma linha' },
    ],
    xpReward: 70,
  },

  // =====================================================================
  // DESENVOLVIMENTO DE SISTEMAS — MODO SERVIDOR & PIPELINE DE API
  // =====================================================================
  {
    id: 'ds-lab-1',
    courseId: 'desenvolvimento-sistemas',
    mode: 'systems',
    level: 'Nível 0',
    title: 'Seu primeiro fluxo Entrada → Saída',
    subtitle: 'Veja como um sistema busca um dado, processa e devolve uma resposta ao usuário.',
    missionText:
      'O robô começa na fila de entrada (IN). Use fetch() para pegar o pedido, ande para o Leste até a saída (OK) e execute send_response()!',
    width: 3,
    height: 1,
    startDrone: { x: 0, y: 0, dir: 'East' },
    tiles: [
      {
        x: 0,
        y: 0,
        kind: 'in',
        crop: 'none',
        growth: 0,
        water: 0,
        packets: [{ id: 1, label: 'POST /login', valid: true, validated: false }],
      },
      { x: 1, y: 0, kind: 'floor', crop: 'none', growth: 0, water: 0 },
      { x: 2, y: 0, kind: 'ok', crop: 'none', growth: 0, water: 0, storedCount: 0 },
    ],
    goal: {
      servedOk: 1,
      summary: 'Entregue 1 resposta 200 OK',
    },
    starterCode: `# 1. Pegue o pedido na fila IN:\nfetch()\n# 2. Ande 2 casas para o Leste e envie a resposta:\n`,
    solutionCode: `fetch()\nmove("East")\nmove("East")\nsend_response()`,
    hints: [
      'A saída OK está em (2, 0), então você precisa chamar move("East") duas vezes.',
      'No final, chame send_response() para devolver 200 OK!',
    ],
    quickCommands: [
      { label: 'fetch()', insert: 'fetch()\n', desc: 'Pega pedido da fila IN' },
      { label: 'move("East")', insert: 'move("East")\n', desc: 'Avança para direita' },
      { label: 'send_response()', insert: 'send_response()\n', desc: 'Envia 200 OK' },
    ],
    xpReward: 35,
  },
  {
    id: 'ds-lab-2',
    courseId: 'desenvolvimento-sistemas',
    mode: 'systems',
    level: 'Iniciante',
    title: 'Pipeline: Validar → Banco (DB) → OK',
    subtitle: 'Passe o pedido pela validação antes de salvar no banco de dados!',
    missionText:
      'Pegue o pedido em IN, valide em VAL (validate()), grave no Banco DB (save_db()) e responda em OK (send_response()).',
    width: 4,
    height: 1,
    startDrone: { x: 0, y: 0, dir: 'East' },
    tiles: [
      {
        x: 0,
        y: 0,
        kind: 'in',
        crop: 'none',
        growth: 0,
        water: 0,
        packets: [{ id: 101, label: 'Cadastro #101', valid: true, validated: false }],
      },
      { x: 1, y: 0, kind: 'val', crop: 'none', growth: 0, water: 0 },
      { x: 2, y: 0, kind: 'db', crop: 'none', growth: 0, water: 0, storedCount: 0 },
      { x: 3, y: 0, kind: 'ok', crop: 'none', growth: 0, water: 0, storedCount: 0 },
    ],
    goal: {
      validated: 1,
      savedDb: 1,
      servedOk: 1,
      summary: 'Valide, salve no DB e envie 200 OK',
    },
    starterCode: `fetch()\nmove("East")\nvalidate()\n# Agora vá para o DB (save_db) e depois para OK (send_response):\n`,
    solutionCode: `fetch()\nmove("East")\nvalidate()\nmove("East")\nsave_db()\nmove("East")\nsend_response()`,
    hints: [
      'Cada estação faz uma etapa: VAL -> validate(), DB -> save_db(), OK -> send_response().',
      'Entre cada estação, mova uma casa para o Leste com move("East").',
    ],
    quickCommands: [
      { label: 'fetch()', insert: 'fetch()\n', desc: 'Pega da fila IN' },
      { label: 'validate()', insert: 'validate()\n', desc: 'Valida os dados' },
      { label: 'save_db()', insert: 'save_db()\n', desc: 'Grava no Banco' },
      { label: 'send_response()', insert: 'send_response()\n', desc: 'Retorna 200 OK' },
      { label: 'move("East")', insert: 'move("East")\n', desc: 'Move para direita' },
    ],
    xpReward: 45,
  },
  {
    id: 'ds-lab-3',
    courseId: 'desenvolvimento-sistemas',
    mode: 'systems',
    level: 'Intermediário',
    title: 'Proteja o Banco com "if / else"',
    subtitle: 'Nem todo pedido que chega da internet é válido! Bloqueie os dados ruins.',
    missionText:
      'Há 4 pedidos na fila IN (2 válidos e 2 inválidos). Use "if is_valid():" para mandar os bons até VAL → DB → OK e os ruins para a quarentena ERR (reject())!',
    width: 4,
    height: 2,
    startDrone: { x: 0, y: 0, dir: 'East' },
    tiles: [
      {
        x: 0,
        y: 0,
        kind: 'in',
        crop: 'none',
        growth: 0,
        water: 0,
        packets: [
          { id: 1, label: 'Ana (OK)', valid: true, validated: false },
          { id: 2, label: 'SQL Inj!', valid: false, validated: false },
          { id: 3, label: 'Lucas (OK)', valid: true, validated: false },
          { id: 4, label: 'Email vazio', valid: false, validated: false },
        ],
      },
      { x: 1, y: 0, kind: 'val', crop: 'none', growth: 0, water: 0 },
      { x: 2, y: 0, kind: 'db', crop: 'none', growth: 0, water: 0, storedCount: 0 },
      { x: 3, y: 0, kind: 'ok', crop: 'none', growth: 0, water: 0, storedCount: 0 },
      { x: 0, y: 1, kind: 'err', crop: 'none', growth: 0, water: 0, storedCount: 0 },
      { x: 1, y: 1, kind: 'floor', crop: 'none', growth: 0, water: 0 },
      { x: 2, y: 1, kind: 'floor', crop: 'none', growth: 0, water: 0 },
      { x: 3, y: 1, kind: 'floor', crop: 'none', growth: 0, water: 0 },
    ],
    goal: {
      savedDb: 2,
      servedOk: 2,
      rejectedErr: 2,
      summary: 'Salve e responda 2 válidos; bloqueie 2 inválidos',
    },
    starterCode: `while has_queue():\n    fetch()\n    if is_valid():\n        move("East")\n        validate()\n        move("East")\n        save_db()\n        move("East")\n        send_response()\n        move("West")\n        move("West")\n        move("West")\n    else:\n        move("South")\n        reject()\n        move("North")\n`,
    solutionCode: `while has_queue():\n    fetch()\n    if is_valid():\n        move("East")\n        validate()\n        move("East")\n        save_db()\n        move("East")\n        send_response()\n        move("West")\n        move("West")\n        move("West")\n    else:\n        move("South")\n        reject()\n        move("North")`,
    hints: [
      'Clique em Executar para ver o Firewall lógico separando pedidos válidos e maliciosos em tempo real!',
      'Repare como o robô sempre volta para (0, 0) antes do próximo ciclo do while.',
    ],
    quickCommands: [
      { label: 'while has_queue():', insert: 'while has_queue():\n    ', desc: 'Enquanto houver pedidos' },
      { label: 'if is_valid():', insert: 'if is_valid():\n    ', desc: 'Checa se é válido' },
      { label: 'reject()', insert: 'reject()\n', desc: 'Bloqueia na ERR' },
      { label: 'print("OK")', insert: 'print("Processado!")\n', desc: 'Log no console' },
    ],
    xpReward: 55,
  },
  {
    id: 'ds-lab-4',
    courseId: 'desenvolvimento-sistemas',
    mode: 'systems',
    level: 'Pro',
    title: 'Arquitetura limpa com função "def"',
    subtitle: 'Organize seu back-end em funções reutilizáveis para processar qualquer fila!',
    missionText:
      'Divida a responsabilidade em funções (igual um sistema profissional): aprovar_pedido() e bloquear_pedido(). Processe todos os 5 pedidos da fila IN!',
    width: 4,
    height: 2,
    startDrone: { x: 0, y: 0, dir: 'East' },
    tiles: [
      {
        x: 0,
        y: 0,
        kind: 'in',
        crop: 'none',
        growth: 0,
        water: 0,
        packets: [
          { id: 1, label: 'Pedido #1', valid: true, validated: false },
          { id: 2, label: 'Pedido #2', valid: true, validated: false },
          { id: 3, label: 'Bot Spam', valid: false, validated: false },
          { id: 4, label: 'Pedido #4', valid: true, validated: false },
          { id: 5, label: 'Token inválido', valid: false, validated: false },
        ],
      },
      { x: 1, y: 0, kind: 'val', crop: 'none', growth: 0, water: 0 },
      { x: 2, y: 0, kind: 'db', crop: 'none', growth: 0, water: 0, storedCount: 0 },
      { x: 3, y: 0, kind: 'ok', crop: 'none', growth: 0, water: 0, storedCount: 0 },
      { x: 0, y: 1, kind: 'err', crop: 'none', growth: 0, water: 0, storedCount: 0 },
      { x: 1, y: 1, kind: 'floor', crop: 'none', growth: 0, water: 0 },
      { x: 2, y: 1, kind: 'floor', crop: 'none', growth: 0, water: 0 },
      { x: 3, y: 1, kind: 'floor', crop: 'none', growth: 0, water: 0 },
    ],
    goal: {
      validated: 3,
      savedDb: 3,
      servedOk: 3,
      rejectedErr: 2,
      summary: 'Sirva 3 válidos (VAL→DB→OK) e bloqueie 2',
    },
    starterCode: `def aprovar_pedido():\n    move("East")\n    validate()\n    move("East")\n    save_db()\n    move("East")\n    send_response()\n    for i in range(3):\n        move("West")\n\ndef bloquear_pedido():\n    move("South")\n    reject()\n    move("North")\n\nwhile has_queue():\n    fetch()\n    if is_valid():\n        aprovar_pedido()\n    else:\n        bloquear_pedido()\n`,
    solutionCode: `def aprovar_pedido():\n    move("East")\n    validate()\n    move("East")\n    save_db()\n    move("East")\n    send_response()\n    for i in range(3):\n        move("West")\n\ndef bloquear_pedido():\n    move("South")\n    reject()\n    move("North")\n\nwhile has_queue():\n    fetch()\n    if is_valid():\n        aprovar_pedido()\n    else:\n        bloquear_pedido()`,
    hints: [
      'Separar em aprovar_pedido() e bloquear_pedido() é o mesmo princípio de camadas (services) de um sistema real!',
      'Tente adicionar print("200 OK") ou print("400 Bloqueado") dentro das funções para ver os logs!',
    ],
    quickCommands: [
      { label: 'def nome():', insert: 'def minha_funcao():\n    ', desc: 'Define função' },
      { label: 'aprovar_pedido()', insert: 'aprovar_pedido()\n', desc: 'Chama função' },
      { label: 'print("Log")', insert: 'print("Etapa OK!")\n', desc: 'Registra no log' },
    ],
    xpReward: 70,
  },
];

export function getLabScenario(id: string): LabScenario | undefined {
  return CODE_FARM_SCENARIOS.find((s) => s.id === id);
}

export function getLabScenariosForCourse(courseId: string): LabScenario[] {
  return CODE_FARM_SCENARIOS.filter((s) => s.courseId === courseId);
}
