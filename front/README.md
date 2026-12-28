# portfolio-front

SPA do portfólio (React + TypeScript + Vite). Visual em `DESIGN.md` e decisões em `CLAUDE.md` (os dois ficam só no PC, fora do git).

## Rodar

Precisa do Node 20.19 ou mais novo.

```bash
npm install
npm run dev        # http://localhost:5173 (proxy de /api para :8080)
npm run lint       # oxlint
npm run typecheck  # tsc
npm run build      # gera dist/, que o Nginx serve
npm run preview    # abre o dist/ em http://localhost:4173
npm run e2e        # testes no navegador (Playwright + axe), em desktop e celular
```

Antes do primeiro `npm run e2e`, baixe o navegador dos testes: `npx playwright install chromium`.

## Onde fica cada coisa

| Pasta | O quê |
|---|---|
| `src/styles/` | `tokens.css` (cópia do apêndice do DESIGN.md), `fontes.css`, `global.css` (Tailwind v4 + estilos de texto + foco) |
| `src/app/` | rotas (React Router) e a moldura das páginas |
| `src/paginas/` | uma página por rota: início, sobre, blog, post, 404, 50X |
| `src/componentes/ui/` | peças pequenas: botão, link, tag, status, interruptor |
| `src/componentes/layout/` | menu, rodapé, cabeçalho de seção, seção |
| `src/componentes/marca/` | logo PP e assinatura |
| `src/i18n/` | textos da interface em PT (fonte) e EN |
| `src/preferencias/` | tema claro/escuro e som, salvos no navegador |
| `src/movimento/`, `src/som/` | abertura, títulos digitados, CRT, caminho do deploy e som dos cliques |
| `src/ascii/` | mascotes do topo, logo do rodapé, telas de erro e console |
| `src/componentes/demos/` | simulações dos cards de projeto |
| `testes/` | testes no navegador: acessibilidade, navegação e preferências |
| `src/dados/` | dados fixos do site e dados de exemplo até a API existir |

Tema: `data-tema` e `data-contexto` no `<html>`. Componentes só usam as cores `--cor-*` (no Tailwind: `bg-fundo`, `text-texto-suave`, `border-borda-controle`...).
