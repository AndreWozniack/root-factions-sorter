// MODEL - Internacionalização (i18n)

import type {
  DeckId,
  ExpansionId,
  FactionId,
  MapId,
} from "./factions";

export type Language = "pt-BR" | "en-US" | "es-ES";

export interface Translation {
  // Header
  title: string;
  subtitle: string;

  // Faction Reference
  factionReference: string;
  minReachByPlayers: string;
  players: string;

  // Player Input
  playersLabel: string;
  playersPlaceholder: string;

  // Faction Selector
  factionsAvailable: string;
  selectAll: string;
  selectNone: string;
  factionsSelected: string;
  expansionsLabel: string;
  expansions: Record<ExpansionId, string>;

  // Draw Options
  drawOptions: string;
  ensureValidReach: string;
  instantDraw: string;
  drawMap: string;
  drawDeck: string;
  pinFactions: string;
  randomFaction: string;
  clearPins: string;
  lockFaction: string;
  unlockFaction: string;
  readyToDraw: string;
  readyToDrawHint: string;

  // Shuffle Button
  shuffleButton: string;
  shuffling: string;

  // Countdown
  preparingDraw: string;

  // Results
  resultsTitle: string;
  validDraw: string;
  invalidDraw: string;
  totalReach: string;
  minRecommended: string;
  invalidDrawMessage: string;
  mapLabel: string;
  deckLabel: string;
  maps: Record<MapId, string>;
  decks: Record<DeckId, string>;

  // Extras
  playerCount: string;
  reachShort: string;
  copyResult: string;
  copied: string;
  reroll: string;
  history: string;
  clearHistory: string;
  restore: string;
  errorNeedPlayers: string;
  errorTooManyPlayers: string;
  errorNotEnoughFactions: string;
  errorImpossibleReach: string;
  errorDuplicatePin: string;
  drawnAt: string;
  credits: string;

  // Mobile Tabs
  tabPlayers: string;
  tabFactions: string;
  tabOptions: string;
  tabResults: string;

  // Faction Names
  factionNames: Record<FactionId, string>;
}

export const translations: Record<Language, Translation> = {
  "pt-BR": {
    // Header
    title: "Sorteador de Facções de Root",
    subtitle: "Insira um nome por linha e sorteie!",

    // Faction Reference
    factionReference: "Referência de Alcance das Facções",
    minReachByPlayers: "Alcance mínimo por jogadores",
    players: "jogadores",

    // Player Input
    playersLabel: "Jogadores",
    playersPlaceholder: "Player1\nPlayer2\nPlayer3...",

    // Faction Selector
    factionsAvailable: "Facções Disponíveis",
    selectAll: "Todas",
    selectNone: "Nenhuma",
    factionsSelected: "facção(ões) selecionada(s)",
    expansionsLabel: "Expansões",
    expansions: {
      base: "Base",
      riverfolk: "Ribeirinhos",
      underworld: "Submundo",
      marauder: "Saqueadores",
      homeland: "Terra Natal",
    },

    // Draw Options
    drawOptions: "Opções do sorteio",
    ensureValidReach: "Garantir alcance válido",
    instantDraw: "Sorteio instantâneo (sem contagem)",
    drawMap: "Sortear mapa",
    drawDeck: "Sortear baralho",
    pinFactions: "Fixar facção por jogador",
    randomFaction: "Aleatória",
    clearPins: "Limpar fixações",
    lockFaction: "Fixar facção",
    unlockFaction: "Desafixar facção",
    readyToDraw: "Pronto para sortear",
    readyToDrawHint:
      "Adicione os jogadores e clique em Sortear para ver o resultado aqui.",

    // Shuffle Button
    shuffleButton: "Sortear!",
    shuffling: "Sorteando...",

    // Countdown
    preparingDraw: "Preparando o sorteio...",

    // Results
    resultsTitle: "Resultados do Sorteio",
    validDraw: "Sorteio Válido!",
    invalidDraw: "Sorteio Inválido",
    totalReach: "Alcance Total",
    minRecommended: "Mínimo Recomendado",
    invalidDrawMessage:
      "O alcance das facções selecionadas é menor que o recomendado para {count} jogadores. Considere adicionar facções com maior alcance ou fazer um novo sorteio.",
    mapLabel: "Mapa",
    deckLabel: "Baralho",
    maps: {
      autumn: "Outono",
      winter: "Inverno",
      lake: "Lago",
      mountain: "Montanha",
    },
    decks: {
      standard: "Padrão",
      exiles: "Exilados e Partisans",
    },

    playerCount: "{count} jogador(es)",
    reachShort: "Alcance",
    copyResult: "Copiar resultado",
    copied: "Copiado!",
    reroll: "Re-sortear",
    history: "Sorteios anteriores",
    clearHistory: "Limpar",
    restore: "Reabrir",
    errorNeedPlayers: "Adicione pelo menos 2 jogadores, um por linha.",
    errorTooManyPlayers: "Root suporta no máximo 6 jogadores.",
    errorNotEnoughFactions:
      "São {players} jogadores, mas só {factions} facções marcadas. Marque mais facções.",
    errorImpossibleReach:
      "As facções marcadas não atingem o alcance mínimo ({minReach}) para {players} jogadores.",
    errorDuplicatePin: "Dois jogadores não podem fixar a mesma facção.",
    drawnAt: "às",
    credits:
      "Ferramenta gratuita feita por fãs. Root e ilustrações das facções são propriedade de Leder Games e Kyle Ferrin. Imagens obtidas via The Root Database.",
    tabPlayers: "Jogadores",
    tabFactions: "Facções",
    tabOptions: "Opções",
    tabResults: "Resultado",

    // Faction Names
    factionNames: {
      marquise: "Marqueses",
      eyrie: "Dinastia das Rapinas",
      alliance: "Aliança da Floresta",
      vagabond1: "Malandro (1º)",
      vagabond2: "Malandro (2º)",
      cult: "Lagartos Cultistas",
      riverfolk: "Companhia Ribeirinha",
      duchy: "Ducado Subterrâneo",
      corvid: "Conspiração Corvídea",
      lord: "Senhor das Centenas",
      keepers: "Guardiões de Ferro",
      lilypad: "Diáspora dos Nenúfares",
      twilight: "Conselho do Crepúsculo",
      knaves: "Patifes da Floresta Profunda",
    },
  },

  "en-US": {
    // Header
    title: "Root Faction Sorter",
    subtitle: "Enter one name per line and draw your fate!",

    // Faction Reference
    factionReference: "Faction Reach Reference",
    minReachByPlayers: "Minimum reach per players",
    players: "players",

    // Player Input
    playersLabel: "Players",
    playersPlaceholder: "Player1\nPlayer2\nPlayer3...",

    // Faction Selector
    factionsAvailable: "Available Factions",
    selectAll: "All",
    selectNone: "None",
    factionsSelected: "faction(s) selected",
    expansionsLabel: "Expansions",
    expansions: {
      base: "Base",
      riverfolk: "Riverfolk",
      underworld: "Underworld",
      marauder: "Marauder",
      homeland: "Homeland",
    },

    // Draw Options
    drawOptions: "Draw options",
    ensureValidReach: "Guarantee valid reach",
    instantDraw: "Instant draw (skip countdown)",
    drawMap: "Randomize map",
    drawDeck: "Randomize deck",
    pinFactions: "Pin faction per player",
    randomFaction: "Random",
    clearPins: "Clear pins",
    lockFaction: "Pin faction",
    unlockFaction: "Unpin faction",
    readyToDraw: "Ready to draw",
    readyToDrawHint:
      "Add players and click Draw to see the results right here.",

    // Shuffle Button
    shuffleButton: "Draw!",
    shuffling: "Shuffling...",

    // Countdown
    preparingDraw: "Preparing the draw...",

    // Results
    resultsTitle: "Draw Results",
    validDraw: "Valid Draw!",
    invalidDraw: "Invalid Draw",
    totalReach: "Total Reach",
    minRecommended: "Minimum Recommended",
    invalidDrawMessage:
      "The reach of the selected factions is less than recommended for {count} players. Consider adding factions with higher reach or drawing again.",
    mapLabel: "Map",
    deckLabel: "Deck",
    maps: {
      autumn: "Autumn",
      winter: "Winter",
      lake: "Lake",
      mountain: "Mountain",
    },
    decks: {
      standard: "Standard",
      exiles: "Exiles & Partisans",
    },

    playerCount: "{count} player(s)",
    reachShort: "Reach",
    copyResult: "Copy result",
    copied: "Copied!",
    reroll: "Re-roll",
    history: "Previous draws",
    clearHistory: "Clear",
    restore: "Restore",
    errorNeedPlayers: "Add at least 2 players, one per line.",
    errorTooManyPlayers: "Root supports at most 6 players.",
    errorNotEnoughFactions:
      "{players} players but only {factions} factions checked. Check more factions.",
    errorImpossibleReach:
      "Checked factions cannot reach the minimum ({minReach}) for {players} players.",
    errorDuplicatePin: "Two players cannot pin the same faction.",
    drawnAt: "at",
    credits:
      "Free fan-made tool. Root and faction artwork are property of Leder Games and Kyle Ferrin. Images sourced via The Root Database.",
    tabPlayers: "Players",
    tabFactions: "Factions",
    tabOptions: "Options",
    tabResults: "Results",

    // Faction Names
    factionNames: {
      marquise: "Marquise de Cat",
      eyrie: "Eyrie Dynasties",
      alliance: "Woodland Alliance",
      vagabond1: "Vagabond (1st)",
      vagabond2: "Vagabond (2nd)",
      cult: "Lizard Cult",
      riverfolk: "Riverfolk Company",
      duchy: "Underground Duchy",
      corvid: "Corvid Conspiracy",
      lord: "Lord of the Hundreds",
      keepers: "Keepers in Iron",
      lilypad: "Lilypad Diaspora",
      twilight: "Twilight Council",
      knaves: "Knaves of the Deepwood",
    },
  },

  "es-ES": {
    // Header
    title: "Sorteo de Facciones de Root",
    subtitle: "¡Ingresa un nombre por línea y sortea!",

    // Faction Reference
    factionReference: "Referencia de Alcance de Facciones",
    minReachByPlayers: "Alcance mínimo por jugadores",
    players: "jugadores",

    // Player Input
    playersLabel: "Jugadores",
    playersPlaceholder: "Jugador1\nJugador2\nJugador3...",

    // Faction Selector
    factionsAvailable: "Facciones Disponibles",
    selectAll: "Todas",
    selectNone: "Ninguna",
    factionsSelected: "facción(es) seleccionada(s)",
    expansionsLabel: "Expansiones",
    expansions: {
      base: "Base",
      riverfolk: "Ribereños",
      underworld: "Subterráneo",
      marauder: "Merodeadores",
      homeland: "Patria",
    },

    // Draw Options
    drawOptions: "Opciones del sorteo",
    ensureValidReach: "Garantizar alcance válido",
    instantDraw: "Sorteo instantáneo (sin cuenta regresiva)",
    drawMap: "Sortear mapa",
    drawDeck: "Sortear mazo",
    pinFactions: "Fijar facción por jugador",
    randomFaction: "Aleatoria",
    clearPins: "Limpiar fijaciones",
    lockFaction: "Fijar facción",
    unlockFaction: "Soltar facción",
    readyToDraw: "Listo para sortear",
    readyToDrawHint:
      "Agrega jugadores y pulsa Sortear para ver el resultado aquí.",

    playerCount: "{count} jugador(es)",
    reachShort: "Alcance",
    copyResult: "Copiar resultado",
    copied: "¡Copiado!",
    reroll: "Re-sortear",
    history: "Sorteos anteriores",
    clearHistory: "Borrar",
    restore: "Restaurar",
    errorNeedPlayers: "Agrega al menos 2 jugadores, uno por línea.",
    errorTooManyPlayers: "Root admite como máximo 6 jugadores.",
    errorNotEnoughFactions:
      "Son {players} jugadores pero solo {factions} facciones marcadas. Marca más facciones.",
    errorImpossibleReach:
      "Las facciones marcadas no alcanzan el mínimo ({minReach}) para {players} jugadores.",
    errorDuplicatePin: "Dos jugadores no pueden fijar la misma facción.",
    drawnAt: "a las",
    credits:
      "Herramienta gratuita hecha por fans. Root y las ilustraciones de facciones son propiedad de Leder Games y Kyle Ferrin. Imágenes obtenidas a través de The Root Database.",
    tabPlayers: "Jugadores",
    tabFactions: "Facciones",
    tabOptions: "Opciones",
    tabResults: "Resultado",

    // Faction Names
    factionNames: {
      marquise: "El Marquesado",
      eyrie: "El Nido de Águilas",
      alliance: "La Alianza Woodland",
      vagabond1: "El Vagabundo (1º)",
      vagabond2: "El Vagabundo (2º)",
      cult: "El Culto Reptiliano",
      riverfolk: "Los Ribereños",
      duchy: "El Ducado Subterráneo",
      corvid: "La Conspiración Córvida",
      lord: "El Señor de las Centenas",
      keepers: "Los Guardianes de Hierro",
      lilypad: "Diáspora del Nenúfar",
      twilight: "Consejo del Crepúsculo",
      knaves: "Pícaros del Bosque Profundo",
    },
    // Shuffle Button
    shuffleButton: "¡Sortear!",
    shuffling: "Sorteando...",

    // Countdown
    preparingDraw: "Preparando el sorteo...",

    // Results
    resultsTitle: "Resultados del Sorteo",
    validDraw: "Sorteo Válido!",
    invalidDraw: "Sorteo Inválido",
    totalReach: "Alcance Total",
    minRecommended: "Mínimo Recomendado",
    invalidDrawMessage:
      "El alcance de las facciones seleccionadas es menor que el recomendado para {count} jugadores. Considera agregar facciones con mayor alcance o hacer un nuevo sorteo.",
    mapLabel: "Mapa",
    deckLabel: "Mazo",
    maps: {
      autumn: "Otoño",
      winter: "Invierno",
      lake: "Lago",
      mountain: "Montaña",
    },
    decks: {
      standard: "Estándar",
      exiles: "Exiliados y Partisanos",
    },
  },
};

export const languageNames: Record<Language, string> = {
  "pt-BR": "Português",
  "en-US": "English",
  "es-ES": "Español",
};

export const languageFlags: Record<Language, string> = {
  "pt-BR": "🇧🇷",
  "en-US": "🇺🇸",
  "es-ES": "🇪🇸",
};

export function getTranslation(language: Language): Translation {
  return translations[language];
}
