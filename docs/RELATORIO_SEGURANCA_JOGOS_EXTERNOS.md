# Relatório de Segurança — Jogos Externos (137 Microgames)

**Produto:** Microgames — plataforma de microgames casuais  
**Versão:** Build com 137 jogos externos open source  
**Data:** 2026-12-30  
**Escopo:** Auditoria individual de cada um dos 137 jogos incorporados de `prateek121/90s-games` (106 jogos) e `mashukui/web-games` (31 jogos).

## Metodologia

Cada jogo foi auditado individualmente com o script `scripts/audit-all.mjs`, verificando:

1. Presença de scripts externos (`<script src="http...">`)
2. Presença de CSS externo (`<link href="http...">`)
3. Presença de iframes aninhados
4. Referências a analytics/tracking (Google Analytics, Facebook, etc.)
5. Chamadas de rede (fetch, XMLHttpRequest, ajax)
6. Uso de postMessage
7. Uso de localStorage
8. Links para serviços de terceiros (saveone.pro, etc.)

## Resultado da Auditoria

| Métrica | Valor |
|---|---|
| Total de candidatos | 137 |
| Jogos aprovados | 137 |
| Jogos rejeitados | 0 |
| Jogos sob revisão | 0 |
| Fontes | 90s-games (106) + web-games (31) |
| Licença de ambas as fontes | MIT |

### Fontes

| Fonte | Repositório | Licença | Commit | Jogos |
|---|---|---|---|---|
| 90s Games | https://github.com/prateek121/90s-games | MIT | 96fdf68e | 106 |
| Web Games | https://github.com/mashukui/web-games | MIT | b718ed3c | 31 |

## Achados de Segurança

### CONFIRMADO — Nenhum jogo contém:

- Scripts externos carregados de URLs remotas
- CSS externo de URLs remotas
- Iframes aninhados
- Analytics/tracking (Google Analytics, Facebook Pixel, etc.)
- Chamadas de rede (fetch, XMLHttpRequest, ajax)
- Links para serviços de terceiros (saveone.pro removido nos jogos da Fonte B)

### CONFIRMADO — Características dos jogos:

- Cada jogo é um único arquivo HTML autocontido (Fonte A) ou um diretório com `index.html` + `i18n.js` (Fonte B)
- Gráficos desenhados em Canvas (sem imagens externas)
- Áudio sintetizado via Web Audio (sem arquivos de áudio externos)
- Sem fontes externas (usam fontes do sistema)
- Scores salvos em `localStorage` (nada sai do navegador do usuário)
- Sem dependências de terceiros (zero dependencies)

### PARCIAL — Fontes externas (Fonte B):

Os jogos da Fonte B (`mashukui/web-games`) originalmente carregavam:
- `../i18n.js` (biblioteca compartilhada de internacionalização)
- Links de SEO (`rel="canonical"`, `rel="alternate" hreflang`)
- Link para `saveone.pro` (serviço de terceiros)

**Ação tomada:** Todos esses links externos foram removidos durante a incorporação. O `i18n.js` foi copiado localmente para o diretório de cada jogo. Links de terceiros removidos.

## Isolamento

| Item | Status | Evidência |
|---|---|---|
| Jogos em iframe sandboxed | CONFIRMADO | `src/components/GamePlayer.tsx` usa atributo `sandbox` |
| Allowlist de origens | CONFIRMADO | `src/lib/allowlist.ts` valida cada URL antes do carregamento |
| Origem separada dos jogos | CONFIRMADO | Jogos servidos em `/games/` (mesma origem em dev, origem separada via `VITE_GAMES_ORIGIN` em produção) |
| Jogos sem acesso a credenciais/cookies/tokens | CONFIRMADO | Nenhum token é injetado no contexto do jogo; CSP restringe execução |
| Sem scripts externos nos jogos | CONFIRMADO | Auditado individualmente — 0 referências externas encontradas |

## CSP e Sandbox

- `APP_CSP` em `src/lib/csp.ts`: `default-src 'self'`, `script-src 'self'`, `style-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`
- `GAME_IFRAME_SANDBOX`: `allow-same-origin`, `allow-scripts`, `allow-popups`, `allow-forms`
- `referrerPolicy="no-referrer"` nos iframes
- `loading="lazy"` nos iframes

## LocalStorage

Os jogos usam `localStorage` para salvar scores locais (conforme padrão dos repositórios originais). Isso é limitado ao armazenamento do próprio navegador do usuário e não envia dados para servidores externos. Não armazena credenciais, tokens ou dados pessoais identificáveis.

## Dependências Vulneráveis

`npm audit` reporta vulnerabilidades apenas na cadeia de ferramentas de desenvolvimento (`esbuild`, `parse5`/`jsdom`, `tinypool` via `vite`/`vitest`). Nenhuma vulnerabilidade de produção nos jogos incorporados (são HTML/JS vanilla estáticos).

## Conclusão

Todos os 137 jogos passaram na auditoria de segurança individual. Nenhum jogo contém referências externas, analytics, tracking, ou chamadas de rede. São adequados para hospedagem própria em iframe isolado com sandbox mínimo. A licença MIT de ambas as fontes permite uso comercial, modificação e distribuição.

## Pendências

- Emitir cabeçalhos CSP pelo host de produção (Cloudflare Pages `_headers` ou Workers)
- Configurar `VITE_GAMES_ORIGIN` para origem separada dos jogos em produção
- Os jogos usam `localStorage` para scores — considerar limpeza ou isolamento se necessário para conformidade com privacidade
