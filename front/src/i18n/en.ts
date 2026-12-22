import type { Recursos } from './pt'

/** Tradução da interface. Rascunho do Claude: o Pedro revisa antes de publicar. */
export const en: Recursos = {
  meta: {
    titulo: 'Pedro Pires · backend developer',
    descricao: "Pedro Pires's portfolio: backend, infrastructure and the path of every deploy.",
  },
  geral: {
    pularParaConteudo: 'Skip to content',
    abreEmNovaAba: '(opens in a new tab)',
  },
  menu: {
    rotuloPrincipal: 'Portfolio sections',
    rotuloComplementos: 'More about me',
    portfolio: 'Portfolio',
    abrir: 'Open menu',
    fechar: 'Close menu',
    sobreMim: 'About me',
    blog: 'Blog',
    idioma: 'Language',
    mudarParaClaro: 'Switch to light theme',
    mudarParaEscuro: 'Switch to dark theme',
    temaEscuro: 'Dark',
    temaClaro: 'Light',
    ligarSom: 'Turn click sounds on',
    desligarSom: 'Turn click sounds off',
    somOn: 'Sound on',
    somOff: 'Sound off',
  },
  secoes: {
    sobre: { menu: 'About', referencia: 'About · who writes this', titulo: 'Who', destaque: 'I am' },
    stack: { menu: 'Stack', referencia: 'Stack · what I use', titulo: 'Everyday', destaque: 'tools' },
    projetos: { menu: 'Projects', referencia: 'Projects · 2026 selection', titulo: 'Things I', destaque: 'built' },
    formacao: {
      menu: 'Education',
      referencia: 'Education · college, courses and certificates',
      titulo: 'Where I',
      destaque: 'learned',
    },
    experiencia: { menu: 'Experience', referencia: 'Experience', titulo: 'Where I', destaque: 'practiced' },
    principios: {
      menu: 'Principles',
      referencia: 'Principles · how I work',
      titulo: "What I don't",
      destaque: 'compromise on',
    },
    github: { menu: 'GitHub', referencia: 'GitHub · last 12 months', titulo: 'What I', destaque: 'committed' },
    infraestrutura: {
      menu: 'Portfolio Infrastructure',
      referencia: 'Portfolio Infrastructure',
      titulo: 'How this portfolio',
      destaque: 'reaches you',
    },
    contato: { menu: 'Contact', referencia: 'Contact · direct links', titulo: "Let's", destaque: 'talk' },
  },
  sobre: {
    trajetoria: { referencia: 'Full story', titulo: 'My', destaque: 'story' },
    comoComecei: { referencia: 'How I started', titulo: 'How I', destaque: 'started' },
    estudandoAgora: { referencia: 'Studying now', titulo: "What I'm", destaque: 'studying now' },
    foraDoTerminal: { referencia: 'Away from the terminal', titulo: "When I'm not", destaque: 'coding' },
  },
  blog: {
    cabecalho: { referencia: "What I'm learning", titulo: 'Notes from', destaque: 'a learner' },
    voltar: 'Back to the blog',
  },
  erros: {
    naoEncontrada: { codigo: '404', titulo: 'signal lost', texto: "This address doesn't exist or has moved. The rest of the site is still up." },
    servidor: {
      titulo: 'server down',
      texto: "The portfolio server didn't respond (error 500, 502, 503 or 504). A deploy may be running or the VM may be restarting. Try again in a few seconds.",
      tentarDeNovo: 'Try again',
    },
    voltarInicio: 'Back to the start',
  },
  rodape: {
    sincronizacao: 'Synced with GitHub every week · last sync: {{data}}',
    email: 'email',
    linkedin: 'linkedin',
    rotuloLinks: 'Contacts',
  },
  provisorio: {
    emConstrucao: 'The content of this section comes in the next step.',
  },
  movimento: {
    boot: {
      monitor: 'warming up the phosphor monitor',
      stack: 'mounting ~/stack',
      secoes: 'checking 9 sections',
      pronto: 'ready. welcome.',
      pular: 'Skip',
    },
  },
  ascii: {
    figura: 'Illustration: mascots of technologies I use, drawn with characters.',
    console: 'Hi! Glad you looked under the hood.',
    naoEncontrada: {
      ilustracao: 'Illustration: a computer with no signal, its cable unplugged and a cat next to it.',
      semSinal: 'NO SIGNAL · 404',
      legenda: "YOUR SIDE · ADDRESS DOESN'T EXIST",
      terminal: '# the cat pulled the plug',
      irParaBlog: 'Go to the blog',
    },
    servidor: {
      ilustracao: 'Illustration: a smoking server with a dog on call next to it.',
      legenda: 'MY SIDE · THE SERVER IS DOWN',
      terminalPanico: 'server down',
      terminalCachorro: 'dog on call: already on it',
      codigoDoErro: 'Error code: {{codigo}} · {{data}}',
    },
  },
}
