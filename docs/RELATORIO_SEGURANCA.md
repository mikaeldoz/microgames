# Relatório de Segurança — Microgames

**Produto:** Microgames — plataforma de microgames casuais  
**Versão:** Build 2 (catálogo próprio)  
**Data:** 2026-12-30  
**Estado:** local, sem deploy, sem anúncios/pagamentos reais, sem infraestrutura paga

## Metodologia

Auditoria baseada em inspeção do código-fonte, configuração, testes e dependências locais. Não houve acesso a ambiente de produção nem a dados reais de usuários. Classificação de achados: CONFIRMADO / PARCIAL / PROPOSTA / NÃO ENCONTRADO / NÃO VERIFICÁVEL.

## 1. Isolamento dos jogos

| Item | Status | Evidência / arquivo:linha |
|---|---|---|
| Jogos em iframe sandboxed | CONFIRMADO | `src/components/GamePlayer.tsx:74` (atributo `sandbox`) |
| Sandbox mínimo (sem scripts/popups fora do sandbox) | CONFIRMADO | `src/lib/csp.ts:37-42` (`GAME_IFRAME_SANDBOX`) |
| Allowlist de origens para iframes | CONFIRMADO | `src/lib/allowlist.ts`, `src/lib/gameAdapter.ts:84` |
| Origem separada dos jogos (VITE_GAMES_ORIGIN) | PARCIAL | `src/lib/gameOrigin.ts`; em desenvolvimento local recai sobre `window.location.origin` (mesma origem). Produção exige origem separada na allowlist. |
| Jogos sem acesso a credenciais/cookies/tokens da plataforma | CONFIRMADO (arquitetura) | Jogos rodam em iframe de origem separada; nenhum token é injetado no contexto do jogo (`src/lib/csp.ts` comentário, `src/components/GamePlayer.tsx`). |
| Nenhum domínio arbitrário carregado | CONFIRMADO | `validateIframeUrl` rejeita origens fora da allowlist (`src/lib/gameAdapter.ts:87`) |

**Observação:** `GAME_IFRAME_SANDBOX` inclui `allow-same-origin` e `allow-scripts`, necessários para os jogos próprios funcionarem, mas deve ser revisado criticamente em produção para não exceder o mínimo indispensável. `allow-popups` e `allow-forms` estão presentes; avaliar remoção se não forem usados pelos jogos próprios.

## 2. Content Security Policy (CSP)

| Item | Status | Evidência / arquivo:linha |
|---|---|---|
| CSP definida em código | CONFIRMADO | `src/lib/csp.ts:14-24` (`APP_CSP`) |
| `default-src 'self'`, `script-src 'self'`, `style-src 'self'` | CONFIRMADO | `src/lib/csp.ts:15-17` |
| `object-src 'none'`, `frame-ancestors 'none'` | CONFIRMADO | `src/lib/csp.ts:21-23` |
| Sem inline scripts/styles | CONFIRMADO | `script-src`/`style-src` sem `'unsafe-inline'` |
| `frame-src` preenchido dinamicamente da allowlist | CONFIRMADO | `src/lib/csp.ts:29-31` (`buildFrameSrc`) |
| Cabeçalhos HTTP CSP aplicados pelo servidor | NÃO VERIFICÁVEL | `APP_CSP` é uma estrutura em código; ainda não é emitida como cabeçalho HTTP pelo host (Cloudflare Pages `_headers` ou Workers). Pendente de implantação/configuração de produção. |

## 3. Proteção de credenciais e sessões

| Item | Status | Evidência / arquivo:linha |
|---|---|---|
| Nenhum segredo no frontend nem no repositório | CONFIRMADO | `src/lib/stripe.ts` usa placeholders (`pk_test_placeholder`, `sk_test_placeholder`, `whsec_placeholder`); `import.meta.env` lê variáveis de ambiente fora do repositório. |
| Nenhum arquivo `.env` no repositório | CONFIRMADO | Verificado: ausência de `.env*`. |
| Stripe não ativado em modo live | CONFIRMADO | `src/lib/featureFlags.ts:30-33` (`real_payments: false`, `stripe_checkout_test` apenas modo de teste local). |
| Entitlement Premium concedido apenas por webhook confirmado e idempotente | CONFIRMADO (lógica) | `src/lib/entitlements.ts:51-85` (`applyWebhookEvent` com `processedEventIds` e idempotência por `eventId`). |
| Sessão/autenticação (Supabase Auth) | NÃO ENCONTRADO | Código de autenticação do usuário ainda não implementado no front-end (pendente). |

## 4. Controle de acesso e entitlements

| Item | Status | Evidência / arquivo:linha |
|---|---|---|
| Entitlement centralizado (Premium) | CONFIRMADO | `src/lib/entitlements.ts` (`checkPremiumEntitlement`, `applyWebhookEvent`). |
| Frontend não define sozinho que o usuário é Premium | CONFIRMADO | Documentação em `src/lib/entitlements.ts:5-6`; estado vem do backend/webhook. |
| Matriz de permissões por jogo e fornecedor | PARCIAL | `src/types/index.ts` (`GamePermission`) e `ownCatalog.ts` preenchem permissões; adaptadores expõem `commercialRights()` (`src/lib/gameAdapter.ts`). Pendente integração completa com fornecedores externos. |
| Sem entitlements/flags de premium em localStorage/sessionStorage | CONFIRMADO | Não há uso de `localStorage`/`sessionStorage` para entitlements no código novo. |

## 5. Proteção contra XSS

| Item | Status | Evidência / arquivo:linha |
|---|---|---|
| CSP restringe execução de scripts não autorizados | CONFIRMADO | `src/lib/csp.ts` |
| Sem `dangerouslySetInnerHTML` nem inserção de HTML não sanitizado identificada | CONFIRMADO | Inspeção de `src/` — renderização via JSX padrão do React. |
| `referrerPolicy="no-referrer"` nos iframes de jogo | CONFIRMADO | `src/components/GamePlayer.tsx:79` |

## 6. Validação de mensagens entre origens (postMessage)

| Item | Status | Evidência / arquivo:linha |
|---|---|---|
| Uso de `postMessage` entre aplicação e iframes de jogo | NÃO ENCONTRADO | Não há comunicação postMessage implementada atualmente. Pendente se houver necessidade de sincronização de progresso (Premium). |
| Validação de origem em mensagens postMessage | NÃO APLÍCÁVEL | Não implementado ainda; quando implementar, validar `event.origin` contra allowlist. |

## 7. Prevenção de abuso de APIs e webhooks

| Item | Status | Evidência / arquivo:linha |
|---|---|---|
| Webhook Stripe com validação de assinatura criptográfica | PARCIAL (placeholder) | `src/lib/stripe.ts:51-60` (`verifyStripeWebhookSignature`); retorna `false` se segredo é placeholder. Implementação real pendente de chave `STRIPE_WEBHOOK_SECRET` no backend. |
| Idempotência de eventos de webhook | CONFIRMADO (lógica) | `src/lib/entitlements.ts:57-59` (`processedEventIds`). |
| Registro de eventos processados | PARCIAL | Estrutura `WebhookEvent` em `src/types/index.ts:90-97`; persistência/registro real pendente (banco/backend). |
| Prevenção de abuso de APIs (rate limiting) | NÃO ENCONTRADO | Nenhum mecanismo de rate limiting implementado. Pendente para produção (ex: Cloudflare Workers rate limiting). |

## 8. Publicidade (não ativada)

| Item | Status | Evidência / arquivo:linha |
|---|---|---|
| Nenhum SDK/tag de anúncio real injetado | CONFIRMADO | `src/components/AdSlot.tsx` renderiza `null` quando desativado; placeholders sem ID real. |
| Feature flags independentes por tipo de inventário | CONFIRMADO | `src/lib/featureFlags.ts` (`ads.adsense_content`, `ads.h5_games_ads`, `admob_app`, todas `false`). |
| Nenhum anúncio junto a controles de jogo | CONFIRMADO | `AdSlot` posicionado fora da área de jogo (`placement` em `src/types/index.ts:58`); slots desativados. |
| Nenhum SDK injetado em iframes externos | CONFIRMADO | Jogos externos não são modificados; não há injeção de SDK em iframes de terceiros. |

## 9. Privacidade e dados

| Item | Status | Evidência / arquivo:linha |
|---|---|---|
| Métricas sem fingerprinting | CONFIRMADO | `src/lib/metrics.ts` (`anonymous: true`, nenhum identificador de dispositivo/usuário único; eventos de teste separados). |
| Nenhum rastreamento individual nos jogos próprios | CONFIRMADO | Fifteen Puzzle limpo: removidos Facebook SDK, Twitter widgets, Google Analytics (`game-catalog/fifteen-puzzle/ORIGIN.md`). |
| Política de privacidade | NÃO ENCONTRADO | Pendente de elaboração e aprovação. |
| Sem armazenamento de dados de cartão | CONFIRMADO | Checkout hospedado pela Stripe; frontend não lida com cartões. |

## 10. Dependências e vulnerabilidades (`npm audit`)

`npm audit` reporta 8 vulnerabilidades (3 moderadas, 2 altas, 3 críticas) **apenas na cadeia de ferramentas de desenvolvimento** (`esbuild`, `parse5`/`jsdom`, `tinypool` via `vite`/`vitest`). Não são vulnerabilidades de produção do bundle da aplicação. Corrigi-las exigiria `npm audit fix --force`, que instala versões com mudanças quebradas (ex: `vitest@5`). **Decisão:** manter como está; revisar antes de qualquer atualização de dependência de desenvolvimento, com aprovação. Nenhuma vulnerabilidade de produção identificada no bundle.

## 11. Resposta a vulnerabilidades

| Item | Status |
|---|---|
| Política de segurança (`SECURITY.md`) | NÃO ENCONTRADO — pendente de criação. |
| Processo de relato/divulgação de vulnerabilidades | NÃO ENCONTRADO — pendente. |

## 12. Lacunas a resolver antes de produção

1. Emitir cabeçalhos CSP pelo host de produção (Cloudflare Pages `_headers` ou Workers).
2. Definir `VITE_GAMES_ORIGIN` para origem separada dos jogos e adicioná-la à allowlist.
3. Implementar autenticação de usuário (Supabase Auth) e vinculação cliente Stripe ↔ usuário.
4. Implementar backend de webhook Stripe com validação de assinatura, idempotência persistente e registro de eventos.
5. Implementar rate limiting e política de segurança (`SECURITY.md`).
6. Escolher e adicionar licença do produto (AGPL-3.0 vs Apache-2.0).
7. Política de privacidade e termos de uso.

## Conclusão

A arquitetura estabelece isolamento de jogos, allowlist, CSP em código, sem credenciais no frontend, anúncios/pagamentos desativados por flags e métricas sem fingerprinting. Os itens marcados PARCIAL/NÃO ENCONTRADO dependem de implantação e backend, e não devem ser considerados ativados sem aprovação explícita do proprietário.
