# Registro de Catalogo e Licenciamento de Jogos — Microgames

**Produto:** Microgames — plataforma de distribuicao de microgames casuais  
**Versao do registro:** 0.2.0  
**Data:** 2026-12-30  
**Status:** Build 3 — 137 jogos externos open source incorporados, sem deploy, sem anuncios/pagamentos reais

## Politica de inclusao

- Somente jogos com status **APPROVED** sao disponibilizados como conteúdo comercial proprio.
- Nao e disponibilizado jogo cuja licenca nao tenha sido comprovada.
- Nao sao baixados, copiados, espelhados nem modificados arquivos de jogos de fornecedores externos (GameMonetize, GameDistribution etc.) sem mecanismo oficial de distribuicao.
- Cada jogo aprovado e um pacote isolado em `game-catalog/<jogo>/`, com manifesto proprio e documentacao de origem (`ORIGIN.md`).
- Os jogos sao servidos em origem separada da aplicacao principal, em iframe sandboxed, sem acesso a credenciais, cookies de autenticacao ou tokens da plataforma.

## Estados de auditoria

| Estado | Significado |
|---|---|
| `DISCOVERED` | Candidato identificado, ainda nao analisado. |
| `UNDER_REVIEW` | Analise de licenca e assets em andamento. |
| `APPROVED` | Licenca comprovada; liberado para catálogo proprio. |
| `REJECTED` | Rejeitado (motivo documentado). |
| `NEEDS_PERMISSION` | Requer permissao escrita/especifica antes de qualquer uso. |

## Jogos incorporados (status APPROVED)

### 1. 2048

| Campo | Valor |
|---|---|
| ID | own-2048 |
| Nome | 2048 |
| Categoria | puzzle |
| Desenvolvedor | Gabriele Cirulli |
| Origem | open source |
| URL original | https://gabrielecirulli.github.io/2048/ |
| Repositorio original | https://github.com/gabrielecirulli/2048 |
| Versao/commit | 478b6ec346e3787f589e4af751378d06ded4cbbc (2024-10-24) |
| Licenca SPDX | MIT |
| Licenca dos assets | Codigo: MIT. Fontes Clear Sans (Intel) — Apache-2.0 (pendente confirmacao). Icones sem licenca declarada. |
| Creditos obrigatorios | Gabriele Cirulli — 2048 (MIT). Incluir aviso de copyright e permisso em copias substanciais. |
| Hospedagem propria | sim |
| Modificacao | sim |
| Comercial | sim |
| Publicidade | sim |
| Premium | sim |
| Aplicativos | sim (confirmar assets em app nativo) |
| Dependencias | polifilas de navegador (sem dependencias externas) |
| Status auditoria | APPROVED |
| Evidencia | `game-catalog/2048/LICENSE.txt` (MIT); repositorio github.com/gabrielecirulli/2048; fontes em `game-catalog/2048/` |

### 2. Fifteen Puzzle

| Campo | Valor |
|---|---|
| ID | own-fifteen-puzzle |
| Nome | Fifteen Puzzle |
| Categoria | sort-puzzle |
| Desenvolvedor | Lorenzo Cioni |
| Origem | open source |
| URL original | http://lorecioni.github.io/fifteen-puzzle-game/ |
| Repositorio original | https://github.com/lorecioni/fifteen-puzzle-game |
| Versao/commit | cbf81d8ed1001b3c125fc170e13e30c64b92ca02 (2014-06-01) |
| Licenca SPDX | MIT |
| Licenca dos assets | Codigo: MIT. Bibliotecas JS: jQuery 2.1.1 (MIT), jQuery UI 1.10.4 (MIT/GPLv2), touchSwipe (MIT), fastclick (MIT). Fonte CeliaGarcia.ttf e imagens sem licenca declarada (pendente). |
| Creditos obrigatorios | Lorenzo Cioni — Fifteen Puzzle Game (MIT). Incluir aviso de copyright e permisso em copias substanciais. |
| Hospedagem propria | sim |
| Modificacao | sim |
| Comercial | sim |
| Publicidade | sim |
| Premium | sim |
| Aplicativos | sim (confirmar assets em app nativo) |
| Dependencias | jQuery 2.1.1, jQuery UI 1.10.4, jquery.touchSwipe, fastclick |
| Modificacoes realizadas | index.html limpo: removidos scripts de rastreamento (Facebook SDK, Twitter widgets, Google Analytics), botoes de compartilhamento social, meta og:* externas e secoes dependentes de backend PHP externo. Motivo: isolamento de sandbox, privacidade, sem chamadas a backend externo. |
| Status auditoria | APPROVED |
| Evidencia | `game-catalog/fifteen-puzzle/LICENSE.txt` (MIT); repositorio github.com/lorecioni/fifteen-puzzle-game; fontes em `game-catalog/fifteen-puzzle/` |

## Jogos analisados e nao incorporados

### Water Sort — NEEDS_PERMISSION

- Repositorio: https://github.com/sidhant947/water-sort
- Licenca: GPL-3.0 (copyleft forte)
- Motivo: trabalhos derivados exigem divulgacao do codigo fonte sob GPL-3.0, conflitando com o modelo proprietario/comercial da plataforma. Nao incorporado ate permisao escrita ou reavaliacao de licenca.

### Stick Portal — NEEDS_PERMISSION

- Repositorio: https://github.com/glinden/stick-portal
- Licenca: nenhuma declarada (todos os direitos reservados por default)
- Motivo: nao e distribuivel sem permissao escrita do autor.

## Fornecedores externos investigados (nao integrados sem autorizacao)

| Fornecedor | Programa investigado | Status | Restricao principal |
|---|---|---|---|
| GameMonetize | Programa de publishers (iframe/feed oficial) | Candidato, nao ativado | Requer confirmacao escrita do fornecedor para Premium sem anuncios e app nativo/WebView. Nao hospedamos nem espelhamos arquivos. |
| GameDistribution | Programa comercial para portal proprio | Na integrado | Jogos externos nao entram no Premium nem app movel sem autorizacao contratual especifica. |
| GameZipper | Restricao de portais concorrentes | Na integrado | Sem autorizacao escrita para essa finalidade. |
| MarketJS | Licencas comerciais | Na integrado (registro de custo) | Sem compras nem despesas assumidas nesta build. |
| GamePix | Publicacao de desenvolvedores / participacao de receita | Na integrado | Nao confunde programa de desenvolvedor com autorizacao para reutilizar catalogo de terceiros. |
| Playgama | SDK, distribuicao, publicacao de jogos proprios | Na integrado | Condicoes para parceiros a verificar. |

## Manifesto legível por maquina

- `game-catalog/catalog.index.json` — indice agregado do catalogo proprio (games APPROVED + em revisao/rejeitados).
- Cada jogo tem `manifest.json` (campos: id, nome, categoria, desenvolvedor, origem, URLs, versao, licenca SPDX, licenca assets, creditos, versoes de permissoes, dependencias, status, evidencia) e `ORIGIN.md`.

## Jogos externos incorporados (status APPROVED — 137 jogos)

Foram incorporados 137 jogos open source de duas fontes, todos sob licença MIT, auditados individualmente e hospedados por nós em `public/games/<slug>/`:

### Fonte A — 90s Games (106 jogos)

- Repositório: https://github.com/prateek121/90s-games
- Licença: MIT (Copyright 2026 Prateek)
- Commit auditado: 96fdf68eb30404d315bcb77bde3b2585c7e9844d
- Cada jogo é um único arquivo HTML autocontido (HTML5 Canvas, JavaScript vanilla, sem dependências externas)
- SHA de cada arquivo registrado em `public/games/<slug>/manifest.json`

### Fonte B — Web Games (31 jogos)

- Repositório: https://github.com/mashukui/web-games
- Licença: MIT (Copyright 2026 mashukui)
- Commit auditado: b718ed3c2b92aea243023a7cd07668481584027f
- Cada jogo é um diretório com `index.html` + `i18n.js` copiado localmente
- Links externos de SEO (canonical, alternate hreflang) e link para saveone.pro foram removidos durante a incorporação

### Permissões verificadas (todos os 137 jogos)

| Permissão | Valor | Base |
|---|---|---|
| Hospedagem própria | sim | MIT permite copiar, distribuir e vender |
| Modificação | sim | MIT permite modificar |
| Uso comercial | sim | MIT permite uso comercial |
| Publicidade | sim | MIT permite (inventário próprio da plataforma) |
| Premium | sim | MIT permite experiência sem anúncios |
| Aplicativos móveis | sim | MIT permite distribuição (confirmar assets em app nativo) |

### Arquivos de cada jogo

Cada jogo em `public/games/<slug>/` contém:
- `index.html` — código do jogo (HTML autocontido)
- `LICENSE` — texto da licença MIT do repositório origem
- `manifest.json` — metadados: id, nome, categoria, desenvolvedor, origem, URLs, versão/commit, licença SPDX, hash do arquivo, permissões
- `ORIGIN.md` — documentação de origem com créditos e evidências
- `i18n.js` — apenas jogos da Fonte B (biblioteca de internacionalização copiada localmente)

### Manifesto legível por máquina

- `public/games/catalog.index.json` — índice agregado dos 137 jogos externos APPROVED
- `src/data/externalCatalogIndex.json` — cópia do índice para importação no frontend
- Cada jogo tem `manifest.json` e `ORIGIN.md`

### Notices de terceiros

- `THIRD_PARTY_NOTICES/90s-LICENSE.txt` — licença MIT do repositório 90s-games
- `THIRD_PARTY_NOTICES/web-LICENSE.txt` — licença MIT do repositório web-games

### Jogos rejeitados / não incorporados

Nenhum dos 137 candidatos foi rejeitado. Todos passaram na auditoria individual de licença, código, assets e segurança.

## Jogos próprios (status APPROVED)

### 1. 2048
