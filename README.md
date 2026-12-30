# Microgames

Plataforma de distribuicao de microgames casuais, rápidos e satisfatórios, para a web (e futuramente aplicativos móveis).

**Status:** build técnica inicial — local, sem deploy, sem anúncios nem pagamentos reais, sem infraestrutura paga.

## Stack
- React 19, TypeScript, Vite 8, react-router-dom 7, Vitest + Testing Library.
- Backend previsto: Supabase (Auth, Postgres, Edge Functions em Deno).
- Hospedagem avaliada: Cloudflare Pages / Workers (planos gratuitos); não provisionado.

## Catálogo de jogos
Os jogos aprovados são pacotes isolados em `game-catalog/<jogo>/`, servidos em origem separada da aplicação principal via iframe sandboxed. Licenças e origens estão documentadas em:
- `docs/GAME_CATALOG_AND_LICENSE_REGISTER.md`
- `game-catalog/catalog.index.json` (manifesto legível por máquina)

Jogos incorporados (aprovados, licença MIT comprovada):
- `own-2048` — 2048, Gabriele Cirulli (`github.com/gabrielecirulli/2048`)
- `own-fifteen-puzzle` — Fifteen Puzzle, Lorenzo Cioni (`github.com/lorecioni/fifteen-puzzle-game`)

## Scripts
- `npm run dev` — servidor de desenvolvimento Vite.
- `npm test` — `vitest run` (testes automatizados).
- `npm run build` — `tsc` + `vite build`.
- `npm run lint` — `tsc --noEmit`.
- `npm run audit:static` — auditoria de segredos no bundle e netlify.toml.

## Monetização e anúncios (não ativados)
- Slots de anúncio desativados por feature flag (`ads.adsense_content`, `ads.h5_games_ads`, `admob_app`). Nenhum SDK, ID de publisher ou tag real.
- Stripe apenas em modo de teste (`stripe_checkout_test`); pagamentos reais desabilitados (`real_payments: false`).
- Premium desativado (`premium.enabled: false`).
- Nenhum cartão armazenado; nenhum segredo no frontend nem no repositório.

## Segurança
- Allowlist de origens para iframes de jogos.
- CSP e sandbox mínimo nos iframes dos jogos.
- Jogos sem acesso a credenciais, cookies de autenticação ou tokens da plataforma.
- Métricas anônimas, sem fingerprinting.

## Licença do produto (pendente)
A licença open source do próprio Microgames ainda não foi definida. Compare-se AGPL-3.0 e Apache-2.0 quanto aos efeitos comerciais e de distribuição antes de escolher. Até decisão do proprietário, não há arquivo `LICENSE` no repositório.

## Documentação de arquitetura
- `docs/TECHNOLOGY_ARCHITECTURE_REGISTER.md`
