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
    naoEncontrada: { codigo: '404', titulo: 'Signal lost', texto: "This page doesn't exist or has moved." },
    servidor: {
      codigo: '50X',
      titulo: 'Server down',
      texto: "The server didn't respond. A deploy may be running or the VM may be restarting.",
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
  inicio: {
    topo: {
      foto: 'Photo of Pedro',
      papel: 'Backend · Infra · Brazil',
      frase: [
        { texto: 'I design', destaque: 'architectures,' },
        { texto: 'structure', destaque: 'systems' },
        { texto: 'and take care of', destaque: 'delivery.' },
      ],
      subfrase:
        'My focus is taking part in all the structuring behind software, designing applications that are scalable, flexible and state of the art day to day.',
      verProjetos: 'See projects',
      baixarCurriculo: 'Download résumé',
    },
    sobre: {
      texto:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      foraDoTerminal: 'Music, games and books away from the terminal.',
      lerTrajetoria: 'Read the full story',
    },
    stack: {
      janela: 'pedro@pires: ~/stack — bash',
      resumo: '{{pastas}} folders · {{ferramentas}} tools',
      rotuloTerminal: 'Terminal with the stack: {{ferramentas}} tools in {{pastas}} folders',
    },
    projetos: {
      projeto: 'Proj. {{numero}} · {{ano}}',
      progresso: 'Progress',
      verCodigo: 'See code',
      verCodigoDe: 'See code for {{titulo}}',
      status: {
        concluido: 'Done',
        'em-andamento': 'In progress',
        pausado: 'Paused',
        planejado: 'Planned',
      },
      itens: {
        bilheteria: {
          titulo: 'Ticketing without overbooking',
          descricao:
            'Ticket booking API that holds 200 people racing for the same seat with a lock in Postgres. Without the lock, two get a 201.',
        },
        'servidor-fila': {
          titulo: 'HTTP server with a queue',
          descricao:
            'HTTP server in C with a worker pool and a bounded queue. With a single worker, the queue fills up and the rest of the requests get a 503.',
        },
        portfolio: {
          titulo: 'This portfolio',
          descricao:
            'Go + Postgres on an Azure VM set up by hand, with Nginx, Docker Compose and deploys through GitHub Actions. No demo: the site itself is the demo.',
        },
      },
    },
    sincronizacao: 'Synced with GitHub every Monday · last: {{data}}',
    formacao: {
      itens: {
        graduacao: {
          tipo: "Bachelor's degree",
          titulo: 'Computer Science',
          instituicao: 'University (name)',
          texto: 'Courses and certificates go below as smaller items, with the same layout.',
        },
        curso: {
          tipo: 'Course',
          titulo: 'Course · Lorem ipsum dolor',
          instituicao: 'Institution (name)',
          texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        },
        certificacao: {
          tipo: 'Certification',
          titulo: 'Certification · Lorem ipsum',
          instituicao: 'Institution (name)',
          texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        },
      },
    },
    experiencia: {
      itens: {
        extensao1: {
          tipo: 'Extension project',
          titulo: 'Extension project · Lorem ipsum',
          instituicao: 'University extension',
          texto: 'Go backend, deployed with Docker; 300 students using it each semester.',
        },
        extensao2: {
          tipo: 'Extension project',
          titulo: 'Extension project · Dolor sit amet',
          instituicao: 'University extension',
          texto: 'Go backend, deployed with Docker; 300 students using it each semester.',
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
      contribuicoes: '{{total}} contributions in the last year',
      ultimoPush: 'Last push',
      haDias: '{{dias}} days ago',
      diasAtivos: 'Active days',
      diasAtivosValor: '{{dias}} of 365',
      diasAtivosNota: '{{porcentagem}}% of the last year',
      repositorios: 'Public repositories',
      fixados: '{{total}} pinned on the profile',
      maiorSequencia: 'Longest streak',
      dias: '{{dias}} days',
      intervalo: '{{inicio}} to {{fim}}',
      sequenciaAtual: 'Current streak',
      desde: 'since {{data}}',
      melhorDia: 'Best day of the week',
      porcentagemCommits: '{{porcentagem}}% of commits',
      recorde: 'Record in one day',
      commits: '{{total}} commits',
      linguagem: 'Most used language',
      porcentagemCodigo: '{{porcentagem}}% of the code',
      menos: 'less',
      mais: 'more',
      rotuloGrade: 'Contributions per day over the last 53 weeks: {{total}} in total. Stronger color, more commits.',
    },
    infraestrutura: {
      rotuloCaminho: 'Deploy path, from git push to you',
      estados: { inativo: 'waiting', ativo: 'running…', concluido: '✓ ok' },
      nos: {
        push: 'git push',
        actions: 'GitHub Actions',
        ghcr: 'GHCR',
        vm: 'Azure VM',
        nginx: 'Nginx',
        app: 'Go + Postgres',
        voce: 'You',
      },
      rotuloSeguranca: 'VM security',
      seguranca: {
        firewall: 'Firewall · NSG + UFW',
        ssh: 'SSH with keys only',
        fail2ban: 'fail2ban',
        https: 'HTTPS · HSTS · CSP',
      },
      lighthouse: {
        titulo: 'Lighthouse scores',
        nota: 'Lighthouse in CI · on every deploy',
        desempenho: 'Performance',
        acessibilidade: 'Accessibility',
        boasPraticas: 'Best practices',
        seo: 'SEO',
      },
    },
    contato: {
      disponibilidade: 'Open to internships and junior roles',
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      curriculo: 'Download résumé (PDF)',
    },
  },
}
