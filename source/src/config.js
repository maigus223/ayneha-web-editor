/* ============================================================
   CONFIGURATION DE L'ÉCRITURE ET DU THÈME
   ------------------------------------------------------------
   Tout ce qui est propre à AYNEHA est ici. Pour faire une
   version Dogon NÈNÈ (ou une autre écriture), on remplace
   seulement ce fichier : nom, couleurs, police, lettres,
   ordre alphabétique et clavier. Le reste de l'éditeur ne
   change pas.
   ============================================================ */
window.EDITOR_CONFIG = {
  // appName : identifiant interne des fichiers .ayneha (ne pas changer, pour que
  // les documents s'ouvrent dans les deux versions). displayName : nom affiché,
  // remplacé par build.py selon la version (web ou Android).
  appName: "AYNEHA Editor",
  displayName: "AYNEHA Editor",
  scriptName: "AYNEHA",
  version: "1.2.0",
  site: "https://ayneha.org",
  sourceCode: "https://github.com/maigus223/ayneha-editor",
  devContact: "gwokmt2q@duck.com",
  author: "Mahamadou Issiaka Maïga (Maïgus)",
  footer: {
    fr: "Mahamadou Issiaka Maïga (Maïgus) - concepteur et créateur de l'écriture AYNEHA et de cet outil - https://ayneha.org",
    en: "Mahamadou Issiaka Maïga (Maïgus) - designer and creator of the AYNEHA script and of this tool - https://ayneha.org"
  },
  fontFamily: "AynehaPro",
  // L'écriture s'écrit de droite à gauche sur tous ses caractères
  rtl: true,
  theme: {
    night: "#0B1F3A",
    nightDeep: "#06132A",
    nightSoft: "#16305A",
    orange: "#FF6600",
    orangeSoft: "#FF8A3D",
    paper: "#FFFFFF",
    ink: "#111827",
    link: "#0B3D91"
  },
  // Glyphe utilisé comme logo (H)
  logoChar: 0xE01E,

  /* Lettres de base. code = point de code, lat = repère latin,
     variants = variantes de la même lettre (double, nasalisée,
     ouverte, muette), dans l'ordre affiché sur le clavier. */
  vowels: [
    { code: 0xE020, lat: "a", variants: [[0xE025, "aa"], [0xE026, "ã"]] },
    { code: 0xE021, lat: "e", variants: [[0xE027, "ee"], [0xE028, "ẽ"], [0xE029, "ɛ"]] },
    { code: 0xE022, lat: "i", variants: [[0xE02A, "ii"], [0xE02B, "ĩ"]] },
    { code: 0xE023, lat: "o", variants: [[0xE02C, "oo"], [0xE02D, "õ"], [0xE02E, "ɔ"]] },
    { code: 0xE024, lat: "u", variants: [[0xE02F, "uu"], [0xE030, "ũ"]] }
  ],
  consonants: [
    { code: 0xE00A, lat: "b", variants: [[0xE031, "bb"], [0xE032, "b muet"]] },
    { code: 0xE00B, lat: "p", variants: [[0xE033, "pp"], [0xE034, "p muet"]] },
    { code: 0xE00C, lat: "m", variants: [[0xE035, "mm"], [0xE036, "m muet"]] },
    { code: 0xE00D, lat: "f", variants: [[0xE037, "ff"], [0xE038, "f muet"]] },
    { code: 0xE00E, lat: "w", variants: [[0xE039, "ww"], [0xE03A, "w muet"]] },
    { code: 0xE00F, lat: "d", variants: [[0xE03B, "dd"], [0xE03C, "d muet"]] },
    { code: 0xE010, lat: "t", variants: [[0xE03D, "tt"], [0xE03E, "t muet"]] },
    { code: 0xE011, lat: "n", variants: [[0xE03F, "nn"], [0xE040, "n muet"]] },
    { code: 0xE012, lat: "l", variants: [[0xE041, "ll"], [0xE042, "l muet"]] },
    { code: 0xE013, lat: "r", variants: [[0xE043, "rr"], [0xE044, "r muet"]] },
    { code: 0xE014, lat: "s", variants: [[0xE045, "ss"], [0xE046, "s muet"]] },
    { code: 0xE015, lat: "z", variants: [[0xE047, "zz"], [0xE048, "z muet"]] },
    { code: 0xE016, lat: "sh", variants: [[0xE049, "shsh"]] },
    { code: 0xE017, lat: "c", variants: [[0xE04A, "cc"]] },
    { code: 0xE018, lat: "j", variants: [[0xE04B, "jj"]] },
    { code: 0xE019, lat: "dj", variants: [[0xE04C, "djdj"], [0xE04D, "dj muet"]] },
    { code: 0xE01A, lat: "ɲ", variants: [[0xE04E, "ɲɲ"]] },
    { code: 0xE01B, lat: "y", variants: [[0xE04F, "yy"], [0xE050, "y muet"]] },
    { code: 0xE01C, lat: "g", variants: [[0xE051, "gg"], [0xE052, "g muet"]] },
    { code: 0xE01D, lat: "k", variants: [[0xE053, "kk"], [0xE054, "k muet"]] },
    { code: 0xE01E, lat: "h", variants: [] },
    { code: 0xE01F, lat: "ŋ", variants: [[0xE055, "ŋŋ"], [0xE056, "ŋ muet"]] }
  ],
  digits: [0xE000, 0xE001, 0xE002, 0xE003, 0xE004, 0xE005, 0xE006, 0xE007, 0xE008, 0xE009],
  punctuation: [[0xE060, "virgule"], [0xE061, "point-virgule"], [0x2E, "point"], [0x2E2E, "?"], [0x21, "!"], [0x3A, ":"]],

  /* Plages de caractères. Les codes ci-dessus sont les codes de référence de la
     matrice officielle (U+E000-U+E061). L'éditeur écrit les documents dans la
     plage actuelle de la police Ayneha Pro, celle du site, du transcripteur et
     de AYNEHA School : plan 16 (U+10FF7C-U+10FFDD), même ordre, décalage fixe.
     Un texte reçu dans l'ancienne plage est converti automatiquement. */
  legacyRangeStart: 0xE000,
  legacyRangeEnd: 0xE061,
  writeRangeStart: 0x10FF7C,
  writeRangeEnd: 0x10FFDD,

  /* Clavier : même disposition que l'application Android AYNEHA Keyboard
     (première touche de chaque rangée = touche la plus à droite). Les
     variantes de chaque lettre (appui long sur Android) viennent des listes
     vowels / consonants ci-dessus. "bs" = effacer, "enter" = retour à la ligne. */
  keyboard: {
    letters: [
      [0xE020, 0xE00D, 0xE021, 0xE023, 0xE00B, 0xE022, 0xE014, 0xE017, 0xE012, 0xE00E],
      [0xE01E, 0xE00C, 0xE011, 0xE00A, 0xE010, 0xE01D, 0xE013, 0xE024, 0xE00F, 0xE016],
      ["bs", 0xE015, 0xE018, 0xE019, 0xE01A, 0xE01B, 0xE01C, 0xE01F, "enter"]
    ],
    symbols: [
      [0xE001, 0xE002, 0xE003, 0xE004, 0xE005, 0xE006, 0xE007, 0xE008, 0xE009, 0xE000],
      [0xE061, "'", ":", "…", "!", "؟", "»", "«", "(", ")"],
      ["@", "#", "€", "&", "_", "%", "+", "-", "/", "bs"]
    ],
    // Dernière rangée, commune aux deux pages
    bottom: [0xE060, ".", "space", 0x2E2E, "enter"],
    // Mot affiché sur la barre d'espace (« ayneha » en AYNEHA)
    spaceWord: [0xE020, 0xE01B, 0xE011, 0xE021, 0xE01E, 0xE020]
  },

  // Couleurs proposées pour le texte (comme dans l'ancienne version de AYNEHA Editor)
  colors: [
    ["#18213A", { fr: "Encre", en: "Ink" }],
    ["#C25F12", { fr: "Orange", en: "Orange" }],
    ["#2E7A58", { fr: "Vert doum", en: "Doum green" }],
    ["#B03A24", { fr: "Terre", en: "Earth" }],
    ["#2B4C8C", { fr: "Bleu", en: "Blue" }]
  ],

  // Dictionnaires disponibles (colonne de droite = AYNEHA)
  dictionaries: [
    { id: "fr", label: { fr: "AYNEHA - Français", en: "AYNEHA - French" }, other: { fr: "Français", en: "French" }, otherDir: "ltr" },
    { id: "en", label: { fr: "AYNEHA - Anglais", en: "AYNEHA - English" }, other: { fr: "Anglais", en: "English" }, otherDir: "ltr" },
    { id: "nko", label: { fr: "AYNEHA - N'ko", en: "AYNEHA - N'ko" }, other: { fr: "N'ko", en: "N'ko" }, otherDir: "rtl" }
  ]
};
