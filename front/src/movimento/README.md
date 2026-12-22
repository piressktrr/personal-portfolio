# Movimento e som

Regras e tempos: `DESIGN.md`, seção 5. Tudo abaixo já está ligado; a tabela serve para usar as peças em telas novas.

| Peça | Onde ligar | Como |
|---|---|---|
| `Boot` | `Layout`, uma vez | `<Boot />`. Decide sozinho se roda |
| `Crt` | `Layout`, uma vez | `<Crt />`. Some no post aberto e no tema claro |
| `SomDosCliques` (`@/som/SomDosCliques`) | `Layout`, uma vez | `<SomDosCliques />`. Vale para todo link, botão e interruptor |
| `TituloDigitado` | dentro do `h1`/`h2` do `CabecalhoSecao` | `<TituloDigitado partes={[{ texto: titulo, className: 't-display-l text-texto' }, { texto: destaque, className: 't-serif-destaque text-destaque brilho' }]} />`. Não usar na frase do topo, em card nem em post |
| `Surgir` | em volta do conteúdo da seção | `<Surgir ordem={i}>`; `ordem` cria a fila de 60 ms |
| `useDecodificar` + `TextoDecodificado` | links soltos e título do card de projeto | `const { eventos, controle } = useDecodificar()`; `eventos` no link ou card, `controle` no texto. No card, `useDecodificar(DECODIFICAR_CARD)`. Não usar em menu, botão nem link dentro do post |
| `CaminhoAnimado` | diagrama do deploy | `<CaminhoAnimado quantidade={7}>{renderizarNos}</CaminhoAnimado>`; cada nó com `data-no-deploy`, `relative` e fundo opaco. Roda sem parar enquanto está na tela e já traz o botão de pausa |
| `fimDoBoot` | figura ASCII do topo | `figura(el, { quando: fimDoBoot })` |
| `useNaTela` + `BotaoPausa` (`@/componentes/ui`) | o que roda sem parar (deploy, logo do rodapé) | para fora da tela e deixa a pessoa pausar; sem botão com movimento reduzido |
| `useVisto` + classes `cascata` e `cascata-coluna` | heatmap do GitHub | `ref` e `data-visto={visto}` no mapa; `--coluna` (0 a 52) em cada coluna |
| classe `cursor-terminal` | cursor da stack | pisca menos de 5 s e fica aceso |
| classe `menu-animado` | `Dialog.Content` do `MenuCelular` | abre e fecha em 240 ms |
| classes `brilho` e `brilho-no` | palavra em destaque; nó ativo do deploy | só aparecem no escuro |

O `Boot` precisa estar no `Layout`: é ele que libera a `fimDoBoot`, que os títulos e a figura esperam.
A biblioteca Motion só é usada no `CaminhoAnimado` e é baixada em um arquivo separado. O resto é CSS e código próprio.
