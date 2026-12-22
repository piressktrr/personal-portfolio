/**
 * Textos da interface em português (fonte). O inglês em en.ts é tradução revisada pelo Pedro.
 * Posts do blog não passam por aqui: são só em português.
 */
export const pt = {
  meta: {
    titulo: 'Pedro Pires · desenvolvedor backend',
    descricao: 'Portfólio do Pedro Pires: backend, infraestrutura e o caminho de cada deploy.',
  },
  geral: {
    pularParaConteudo: 'Pular para o conteúdo',
    abreEmNovaAba: '(abre em nova aba)',
  },
  menu: {
    rotuloPrincipal: 'Seções do portfólio',
    rotuloComplementos: 'Mais sobre mim',
    portfolio: 'Portfólio',
    abrir: 'Abrir menu',
    fechar: 'Fechar menu',
    sobreMim: 'Sobre mim',
    blog: 'Blog',
    idioma: 'Idioma',
    mudarParaClaro: 'Mudar para o tema claro',
    mudarParaEscuro: 'Mudar para o tema escuro',
    temaEscuro: 'Escuro',
    temaClaro: 'Claro',
    ligarSom: 'Ligar o som dos cliques',
    desligarSom: 'Desligar o som dos cliques',
    somOn: 'Som on',
    somOff: 'Som off',
  },
  secoes: {
    sobre: { menu: 'Sobre', referencia: 'Sobre · quem escreve', titulo: 'Quem', destaque: 'sou eu' },
    stack: { menu: 'Stack', referencia: 'Stack · o que uso', titulo: 'Ferramentas do', destaque: 'dia a dia' },
    projetos: { menu: 'Projetos', referencia: 'Projetos · seleção 2026', titulo: 'Coisas que', destaque: 'construí' },
    formacao: {
      menu: 'Formação',
      referencia: 'Formação · faculdade, cursos e certificados',
      titulo: 'Onde',
      destaque: 'aprendi',
    },
    experiencia: { menu: 'Experiência', referencia: 'Experiência', titulo: 'Onde', destaque: 'pratiquei' },
    principios: {
      menu: 'Princípios',
      referencia: 'Princípios · como eu trabalho',
      titulo: 'O que',
      destaque: 'não negocio',
    },
    github: { menu: 'GitHub', referencia: 'GitHub · últimos 12 meses', titulo: 'O que', destaque: 'commitei' },
    infraestrutura: {
      menu: 'Infraestrutura do Portfólio',
      referencia: 'Infraestrutura do Portfólio',
      titulo: 'Como esse portfólio',
      destaque: 'chega até você',
    },
    contato: { menu: 'Contato', referencia: 'Contato · links diretos', titulo: 'Vamos', destaque: 'conversar' },
  },
  sobre: {
    trajetoria: { referencia: 'Trajetória completa', titulo: 'Minha', destaque: 'trajetória' },
    comoComecei: { referencia: 'Como comecei', titulo: 'Como', destaque: 'comecei' },
    estudandoAgora: { referencia: 'Estudando agora', titulo: 'O que estou', destaque: 'estudando agora' },
    foraDoTerminal: { referencia: 'Fora do terminal', titulo: 'Quando não', destaque: 'estou codando' },
  },
  blog: {
    cabecalho: { referencia: 'O que estou aprendendo', titulo: 'Anotações de', destaque: 'quem aprende' },
    voltar: 'Voltar para o blog',
  },
  erros: {
    naoEncontrada: { codigo: '404', titulo: 'sinal perdido', texto: 'Esse endereço não existe ou mudou de lugar. O resto do site continua no ar.' },
    servidor: {
      titulo: 'servidor fora do ar',
      texto: 'O servidor do portfólio não respondeu (erros 500, 502, 503 ou 504). Pode ser um deploy em andamento ou a VM reiniciando. Tente de novo em alguns segundos.',
      tentarDeNovo: 'Tentar de novo',
    },
    voltarInicio: 'Voltar para o início',
  },
  rodape: {
    sincronizacao: 'Sincronizado com o GitHub toda semana · último sync: {{data}}',
    email: 'e-mail',
    linkedin: 'linkedin',
    rotuloLinks: 'Contatos',
  },
  provisorio: {
    emConstrucao: 'Conteúdo desta seção entra na próxima etapa.',
  },
  movimento: {
    boot: {
      monitor: 'ligando o monitor de fósforo',
      stack: 'montando ~/stack',
      secoes: 'conferindo 9 seções',
      pronto: 'pronto. boas-vindas.',
      pular: 'Pular',
    },
  },
  ascii: {
    figura: 'Ilustração: mascotes de tecnologias que eu uso, desenhados com caracteres.',
    console: 'Oi! Que bom que você veio olhar por dentro.',
    naoEncontrada: {
      ilustracao: 'Ilustração: um computador sem sinal, com o cabo fora da tomada e um gato ao lado.',
      semSinal: 'SEM SINAL · 404',
      legenda: 'SEU LADO · O ENDEREÇO NÃO EXISTE',
      terminal: '# o gato puxou o cabo da tomada',
      irParaBlog: 'Ir para o blog',
    },
    servidor: {
      ilustracao: 'Ilustração: um servidor soltando fumaça, com um cachorro de plantão ao lado.',
      legenda: 'MEU LADO · O SERVIDOR CAIU',
      terminalPanico: 'servidor caiu',
      terminalCachorro: 'cachorro de plantão: já está olhando',
      codigoDoErro: 'Código do erro: {{codigo}} · {{data}}',
    },
  },
}

/** Formato dos textos: o inglês precisa ter as mesmas chaves. */
type Textos<T> = { [K in keyof T]: T[K] extends string ? string : Textos<T[K]> }
export type Recursos = Textos<typeof pt>
