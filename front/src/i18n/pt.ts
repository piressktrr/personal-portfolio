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
  demos: {
    pausar: 'Pausar: {{nome}}',
    continuar: 'Continuar: {{nome}}',
    repetir: 'Rodar de novo: {{nome}}',
    bilheteria: {
      nome: 'Simulação da bilheteria',
      descricao: 'Simulação · {{total}} compradores, 1 assento',
      tecnica: 'Lock',
      vendido: 'vendido',
      vendidoDuasVezes: 'mesmo assento vendido 2 vezes',
      recusado: 'recusado',
      comprando: 'comprando',
      esperandoLock: 'esperando o lock',
      vendidos_zero: '{{count}} vendidos',
      vendidos_one: '{{count}} vendido',
      vendidos_other: '{{count}} vendidos',
      recusados_zero: '{{count}} recusados',
      recusados_one: '{{count}} recusado',
      recusados_other: '{{count}} recusados',
      conclusaoDesligado: 'overbooking sem lock',
      conclusaoLigado: 'lock segura a corrida',
    },
    servidor: {
      nome: 'Simulação do servidor com fila',
      descricao: 'Simulação · {{total}} requisições, fila de {{vagas}}',
      tecnica: 'Workers',
      workers: 'Workers',
      fila: 'Fila',
      cheia: 'cheia',
      folgada: 'folgada',
      vazia: 'vazia',
      atendida: 'atendida',
      recusada: 'recusada',
      naFila: 'na fila',
      processando: 'processando',
      atendidas_zero: '{{count}} atendidas',
      atendidas_one: '{{count}} atendida',
      atendidas_other: '{{count}} atendidas',
      recusadas_zero: '{{count}} recusadas',
      recusadas_one: '{{count}} recusada',
      recusadas_other: '{{count}} recusadas',
      conclusaoDesligado: '1 worker, fila estoura',
      conclusaoLigado: '{{workers}} workers dão conta',
    },
  },
  inicio: {
    topo: {
      foto: 'Foto do Pedro',
      papel: 'Backend · Infra · Brasil',
      frase: [
        { texto: 'Desenho', destaque: 'arquiteturas,' },
        { texto: 'estruturo', destaque: 'sistemas' },
        { texto: 'e cuido da', destaque: 'entrega.' },
      ],
      subfrase:
        'Meu foco é participar de toda a estruturação por trás do software, focando em desenhar aplicações que sejam escaláveis, flexíveis e de ponta no dia a dia.',
      verProjetos: 'Ver projetos',
      baixarCurriculo: 'Baixar currículo',
    },
    sobre: {
      texto:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      foraDoTerminal: 'Música, jogos e livros fora do terminal.',
      lerTrajetoria: 'Ler a trajetória completa',
    },
    stack: {
      janela: 'pedro@pires: ~/stack — bash',
      resumo: '{{pastas}} pastas · {{ferramentas}} ferramentas',
      rotuloTerminal: 'Terminal com a stack: {{ferramentas}} ferramentas em {{pastas}} pastas',
    },
    projetos: {
      projeto: 'Proj. {{numero}} · {{ano}}',
      progresso: 'Progresso',
      verCodigo: 'Ver código',
      verCodigoDe: 'Ver código de {{titulo}}',
      status: {
        concluido: 'Concluído',
        'em-andamento': 'Em andamento',
        pausado: 'Pausado',
        planejado: 'Planejado',
      },
      itens: {
        bilheteria: {
          titulo: 'Bilheteria sem overbooking',
          descricao:
            'API de reserva de ingressos que segura a corrida de 200 pessoas pelo mesmo assento com lock no Postgres. Sem lock, dois recebem 201.',
        },
        'servidor-fila': {
          titulo: 'Servidor HTTP com fila',
          descricao:
            'Servidor HTTP em C com pool de workers e fila limitada. Com um worker só, a fila enche e o resto das requisições volta 503.',
        },
        portfolio: {
          titulo: 'Este portfólio',
          descricao:
            'Go + Postgres numa VM Azure configurada à mão, com Nginx, Docker Compose e deploy pelo GitHub Actions. Sem demo: o próprio site é a demo.',
        },
      },
    },
    sincronizacao: 'Sincronizado com o GitHub toda segunda · último: {{data}}',
    formacao: {
      itens: {
        graduacao: {
          tipo: 'Graduação',
          titulo: 'Ciência da Computação',
          instituicao: 'Universidade (nome)',
          texto: 'Cursos e certificados entram como itens menores abaixo, com o mesmo layout.',
        },
        curso: {
          tipo: 'Curso',
          titulo: 'Curso · Lorem ipsum dolor',
          instituicao: 'Instituição (nome)',
          texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        },
        certificacao: {
          tipo: 'Certificação',
          titulo: 'Certificação · Lorem ipsum',
          instituicao: 'Instituição (nome)',
          texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        },
      },
    },
    experiencia: {
      itens: {
        extensao1: {
          tipo: 'Projeto de extensão',
          titulo: 'Projeto de extensão · Lorem ipsum',
          instituicao: 'Extensão universitária',
          texto: 'Backend em Go, deploy com Docker; 300 alunos usando por semestre.',
        },
        extensao2: {
          tipo: 'Projeto de extensão',
          titulo: 'Projeto de extensão · Dolor sit amet',
          instituicao: 'Extensão universitária',
          texto: 'Backend em Go, deploy com Docker; 300 alunos usando por semestre.',
        },
      },
    },
    principios: {
      um: {
        titulo: 'Lorem ipsum dolor',
        texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla.',
      },
      dois: {
        titulo: 'Lorem ipsum dolor',
        texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla.',
      },
      tres: {
        titulo: 'Lorem ipsum dolor',
        texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla.',
      },
    },
    github: {
      conta: 'GitHub · @{{usuario}}',
      contribuicoes: '{{total}} contribuições no último ano',
      ultimoPush: 'Último push',
      haDias: 'há {{dias}} dias',
      diasAtivos: 'Dias ativos',
      diasAtivosValor: '{{dias}} de 365',
      diasAtivosNota: '{{porcentagem}}% do último ano',
      repositorios: 'Repositórios públicos',
      fixados: '{{total}} fixados no perfil',
      maiorSequencia: 'Maior sequência',
      dias: '{{dias}} dias',
      intervalo: '{{inicio}} a {{fim}}',
      sequenciaAtual: 'Sequência atual',
      desde: 'desde {{data}}',
      melhorDia: 'Melhor dia da semana',
      porcentagemCommits: '{{porcentagem}}% dos commits',
      recorde: 'Recorde em um dia',
      commits: '{{total}} commits',
      linguagem: 'Linguagem mais usada',
      porcentagemCodigo: '{{porcentagem}}% do código',
      menos: 'menos',
      mais: 'mais',
      rotuloGrade: 'Contribuições por dia nas últimas 53 semanas: {{total}} no total. Cor mais forte, mais commits.',
    },
    infraestrutura: {
      rotuloCaminho: 'Caminho do deploy, do git push até você',
      estados: { inativo: 'aguardando', ativo: 'rodando…', concluido: '✓ ok' },
      nos: {
        push: 'git push',
        actions: 'GitHub Actions',
        ghcr: 'GHCR',
        vm: 'VM Azure',
        nginx: 'Nginx',
        app: 'Go + Postgres',
        voce: 'Você',
      },
      rotuloSeguranca: 'Segurança da VM',
      seguranca: {
        firewall: 'Firewall · NSG + UFW',
        ssh: 'SSH só com chave',
        fail2ban: 'fail2ban',
        https: 'HTTPS · HSTS · CSP',
      },
      lighthouse: {
        titulo: 'Notas do Lighthouse',
        nota: 'Lighthouse no CI · a cada deploy',
        desempenho: 'Desempenho',
        acessibilidade: 'Acessibilidade',
        boasPraticas: 'Boas práticas',
        seo: 'SEO',
      },
    },
    contato: {
      disponibilidade: 'Aberto a estágio e vaga júnior',
      email: 'E-mail',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      curriculo: 'Baixar currículo (PDF)',
    },
  },
}

/** Formato dos textos: o inglês precisa ter as mesmas chaves. */
type Textos<T> = { [K in keyof T]: T[K] extends string ? string : Textos<T[K]> }
export type Recursos = Textos<typeof pt>
