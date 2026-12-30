# Origem do jogo — Fifteen Puzzle

## Identificacao
- **ID:** own-fifteen-puzzle
- **Nome:** Fifteen Puzzle
- **Categoria:** sort-puzzle
- **Desenvolvedor:** Lorenzo Cioni
- **Origem:** open source

## URLs e repositorio
- URL original: http://lorecioni.github.io/fifteen-puzzle-game/
- Repositorio original: https://github.com/lorecioni/fifteen-puzzle-game
- Versao/commit incorporado: cbf81d8ed1001b3c125fc170e13e30c64b92ca02 (2014-06-01)

## Licenca
- **SPDX:** MIT
- Texto da licenca: `game-catalog/fifteen-puzzle/LICENSE.txt` (copyright 2014 Lorenzo Cioni)

## Permissoes verificadas
| Permissao | Valor | Base |
|---|---|---|
| Hospedagem propria | sim | MIT permite copiar, distribuir e vender |
| Modificacao | sim | MIT permite modificar |
| Uso comercial | sim | MIT permite uso comercial |
| Publicidade | sim | MIT permite (inventario proprio da plataforma) |
| Premium | sim | MIT permite experiencia sem anuncios |
| Aplicativos moveis | sim | MIT permite distribuicao (confirmar restricoes de assets em app nativo) |

## Assets e dependencias
- Codigo: MIT (Lorenzo Cioni).
- Bibliotecas JS: jQuery 2.1.1 (MIT), jQuery UI 1.10.4 (MIT ou GPLv2), jquery.touchSwipe (MIT), fastclick (MIT).
- Fonte: CeliaGarcia.ttf — licenca NAO declarada no repositorio (pendente verificacao, candidato SIL OFL).
- Imagens: do autor, sem licenca declarada individual (pendente).
- Icones: img/favicon.* — sem licenca declarada (pendente).

## Modificacoes realizadas (documentadas)
1. `index.html` limpo para embarcacao em iframe:
   - Removidos scripts de rastreamento/terceiros: Facebook SDK (`connect.facebook.net`), Twitter widgets (`platform.twitter.com`), Google Analytics (`google-analytics.com`, UA-30452652-5).
   - Removidas meta tags `og:*` externas e botoes de compartilhamento social (Facebook/Twitter).
2. Removidas secoes de placar e desafios que dependiam de backend PHP externo (`bastapuntoesclamativo.it`). O jogo base (grade, movimento por teclado/toque, cronometro, movimentos) funciona sem dependencias externas.
3. Referencias ao endereco `lorecioni.github.io` removidas do HTML.

Essas modificacoes estao autorizadas pela licenca MIT e servem a conformidade com isolamento de sandbox, privacidade (sem rastreamento) e ausência de chamadas a backend externo.

## Observacoes
Licenca do codigo comprovada (MIT). Algumas fontes/imagens nao tem licenca declarada no repositorio (pendente verificacao); nao bloqueiam aprovacao do codigo, mas devem ser resolvidas antes de uso em app nativo ou merchandising.

## Evidencia documental
- `game-catalog/fifteen-puzzle/LICENSE.txt` (MIT)
- Repositorio original: github.com/lorecioni/fifteen-puzzle-game
- Arquivos fonte: `game-catalog/fifteen-puzzle/`
