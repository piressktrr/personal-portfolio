/** Bichos das telas de erro: quadro parado e quadro da piscada. */
export const BICHOS = {
  gato: [
    [
      "   /\\_/\\",
      "  ( o.o )   _",
      "   \\_^_/___/ )",
      "   /     ___/",
      "  (  |  |",
      "~~(__|__|",
    ].join('\n'),
    [
      "   /\\_/\\",
      "  ( -.- )",
      "   \\_^_/_____",
      "   /     ____)",
      "  (  |  |",
      "_~(__|__|",
    ].join('\n'),
  ],
  cachorro: [
    [
      "  .-----.",
      " /| o o |\\",
      " U|  _  |U",
      "  | (_) |",
      "  '--u--'",
      "  /|   |\\  /",
      " (_|_|_|_)/",
    ].join('\n'),
    [
      "  .-----.",
      " /| - - |\\",
      " U|  _  |U",
      "  | (_) |",
      "  '--u--'",
      "  /|   |\\",
      " (_|_|_|_)--",
    ].join('\n'),
  ],
} as const

export type Bicho = keyof typeof BICHOS
