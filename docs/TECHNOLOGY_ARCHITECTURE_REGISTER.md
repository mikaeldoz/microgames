# Technology Architecture Register — Microgames (Build 1)

Este registro documenta cada tecnologia candidata adotada na Build técnica inicial, com responsabilidade, justificativa, dependências, alternativas, riscos e critérios de validação. Nenhuma tecnologia entra ou sai sem análise documentada.

Status: Build técnica inicial — local, sem deploy, sem anúncios/pagamentos reais, sem infraestrutura paga.

---

## 1. Vite (v6)

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Build server e empacotador do frontend web (ESM). |
| Problema que resolve | Servir a aplicação React com hot-reload em dev e build otimizado para produção. |
| Por que escolhida | Stack definida no AGENTS.md (React 19, Vite 8, ESM). Rápida, padrão, baixo custo. |
| Integrações/dependências | React, TypeScript, @vitejs/plugin-react. |
| Alternativas avaliadas | Webpack, Parcel (mais pesados, configuração mais complexa). |
| Riscos/limitações | Apenas build-time; não é runtime. |
| Requisitos de segurança | Nenhum segredo no bundle; variáveis VITE_* são públicas por definição. |
| Impacto desempenho/acessibilidade | Build rápido, bom tempo de carregamento inicial. |
| Custo dev/operação | Baixo (open source). |
| Testes/evidências | `npm run build` bem-sucedido (273 KB JS, 86 KB gzip). |

---

## 2. React (v19)

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Interface de usuário componentizada da aplicação web. |
| Problema que resolve | Renderização declarativa, gerenciamento de estado de UI, rotas. |
| Por que escolhida | Stack definida no handoff; ampla adoção, ecossistema maduro. |
| Integrações/dependências | ReactDOM, react-router-dom, TypeScript. |
| Alternativas avaliadas | Vue, Svelte, vanilla JS (não alinhados com stack do projeto). |
| Riscos/limitações | Nenhum identificado nesta fase. |
| Requisitos de segurança | Sem secrets no frontend; CSP aplicada. |
| Impacto desempenho/acessibilidade | Renderização condicional, lazy load de rotas. |
| Custo dev/operação | Baixo (open source). |
| Testes/evidências | Testes de renderização (25 testes passando). |

---

## 3. TypeScript (v5.6)

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Tipagem estática do código-fonte. |
| Problema que resolve | Prevenir erros de tipos, documentar contratos de dados. |
| Por que escolhida | Padrão do projeto; previne regressões em refatoração. |
| Integrações/dependências | React, Vite. |
| Alternativas avaliadas | JavaScript (sem tipagem — rejeitado por risco de erro). |
| Riscos/limitações | Custo inicial de configuração. |
| Requisitos de segurança | N/A (tipagem não é segurança). |
| Impacto desempenho/acessibilidade | Sem impacto runtime (apenas compile-time). |
| Custo dev/operação | Baixo (open source). |
| Testes/evidências | `npx tsc --noEmit` sem erros. |

---

## 4. react-router-dom (v7)

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Roteamento do lado do cliente (catálogo, detalhes, player). |
| Problema que resolve | Navegação entre telas sem recarregar a página. |
| Por que escolhida | Padrão para React; já citado no AGENTS.md (react-router-dom 7). |
| Integrações/dependências | React. |
| Alternativas avaliadas | Reach Router (descontinuado), roteamento manual (não justificado). |
| Riscos/limitações | Requer Router context em testes (usado MemoryRouter). |
| Requisitos de segurança | N/A. |
| Impacto desempenho/acessibilidade | Navegação rápida, URLs compartilháveis. |
| Custo dev/operação | Baixo (open source). |
| Testes/evidências | Rotas funcionando em build e testes. |

---

## 5. vitest + @testing-library/react + jsdom

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Testes unitários e de renderização de componentes. |
| Problema que validar | Isolamento do player, allowlist, erros, responsividade estrutural, entitlements. |
| Por que escolhida | Integra nativa com Vite, jsdom para DOM em teste, sem dependência de navegador real. |
| Integrações/dependências | Vite, jsdom, @testing-library/jest-dom. |
| Alternativas avaliadas | Jest, Playwright (mais pesado; não justificado para Build 1). |
| Riscos/limitações | jsdom não é navegador real; testes de renderização estrutural apenas. |
| Requisitos de segurança | Nenhum dado real usado em testes. |
| Impacto desempenho/acessibilidade | Testes rápidos, sem footprint de memória significativo. |
| Custo dev/operação | Baixo (open source). |
| Testes/evidências | 25 testes passando em 5 arquivos. |

---

## 6. GameAdapterRegistry (próprio) — desacoplamento de provedor

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Interface desacoplada para integração de provedores de jogos (GameMonetize candidato, demo local). |
| Problema que evita | Acoplar a aplicação diretamente a um fornecedor específico; permitir troca de provedor sem alterar a aplicação. |
| Por que escolhida | Handoff exige adaptador de provedor sem acoplamento direto. |
| Integrações/dependências | DemoGameAdapter, GameMonetizeAdapter (estrutural apenas). |
| Alternativas avaliadas | Injeção direta de GameMonetize (rejeitado — acoplamento proibido). |
| Riscos/limitações | GameMonetize não ativado (aguardar confirmação escrita do fornecedor). |
| Requisitos de segurança | Allowlist de origens; nenhum iframe de domínio arbitrário. |
| Impacto desempenho/acessibilidade | Overhead insignificante (dispatch de método). |
| Custo dev/operação | Baixo (código próprio). |
| Testes/evidências | Testes de allowlist e validação de iframe passando. |

---

## 7. Allowlist de origens (próprio)

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Lista de origens permitidas para iframes de jogos. |
| Problema que resolve | Bloquear carregamento de iframes de domínios arbitrários (isolamento). |
| Por que escolhida | Segurança central: jogos de terceiros são não confiáveis. |
| Integrações/dependências | Usado por GamePlayer e gameAdapter. |
| Alternativas avaliadas | Permitir qualquer origem (rejeitado — risco de segurança). |
| Riscos/limitações | Lista vazia em demonstração; substituir por origens aprovadas em produção. |
| Requisitos de segurança | Nenhum domínio arbitrário; origem separada para jogos. |
| Impacto desempenho/acessibilidade | Nenhum impacto mensurável. |
| Custo dev/operação | Baixo (código próprio). |
| Testes/evidências | Testes de allowlist passando (rejeita origem não listada, aceita listada, não duplica). |

---

## 8. CSP + sandbox de iframe (próprio)

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Content Security Policy da aplicação e atributo sandbox do iframe do jogo. |
| Problema que resolve | Impedir execução de scripts não autorizados, popups, navegação fora do sandbox. |
| Por que escolhida | Controle técnico obrigatório para execução de conteúdo de terceiros. |
| Integrações/dependências | GamePlayer (iframe). |
| Alternativas avaliadas | Sem CSP (rejeitado — risco de XSS). |
| Riscos/limitações | frame-src preenchido dinamicamente a partir da allowlist. |
| Requisitos de segurança | Sem inline scripts/styles; object-src 'none'; frame-ancestors 'none'. |
| Impacto desempenho/acessibilidade | Nenhum impacto mensurável. |
| Custo dev/operação | Baixo (código próprio). |
| Testes/evidências | Estrutura definida; validação em build. |

---

## 9. Feature flags (próprio)

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Desativar integrações de anúncios, pagamentos e Premium até aprovação humana. |
| Problema que resolve | Garantir que nenhum anúncio real, pagamento real ou assinatura ative antes de aprovação. |
| Por que escolhida | Handoff proíbe ativação de anúncios/pagamentos reais nesta build. |
| Integrações/dependências | AdSlot, Stripe (placeholder), entitlements. |
| Alternativas avaliadas | Remover código de integração (rejeitado — prepara para futura ativação controlada). |
| Riscos/limitações | Flags default false; mudar exige revisão humana. |
| Requisitos de segurança | Nenhum ID real, SDK ou tag ativo. |
| Impacto desempenho/acessibilidade | Nenhum (flags são booleanos em memória). |
| Custo dev/operação | Baixo (código próprio). |
| Testes/evidências | AdSlot renderiza null quando desativado. |

---

## 10. Métricas sem fingerprinting (próprio)

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Coleta mínima de eventos de produto, sem identificador de dispositivo/usuário. |
| Problema que resolve | Medir uso sem rastrear indivíduos (privacidade por padrão). |
| Por que escolhida | Handoff exige coleta mínima e sem fingerprinting. |
| Integrações/dependências | GamePlayer, Catalog, AdSlot, Player. |
| Alternativas avaliadas | Google Analytics, outras ferramentas de rastreamento (rejeitadas — rastreamento individual). |
| Riscos/limitações | Limitado a eventos agregados anônimos; sem identificação de usuário único. |
| Requisitos de segurança | anonymous: true em todos os eventos; eventos de teste separados dos de produção. |
| Impacto desempenho/acessibilidade | Armazenamento em memória limitado a 1000 eventos. |
| Custo dev/operação | Baixo (código próprio). |
| Testes/evidências | Métricas registradas em testes de interação. |

---

## 11. Stripe Billing/Checkout (placeholder, modo de teste)

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Interface preparada para assinaturas web (Stripe Checkout), webhooks, idempotência, entitlements. |
| Problema que resolve | Preparar pagamento recorrente sem ativar cobranças reais. |
| Por que escolhida | Stripe selecionado como primeiro provedor de assinatura web (handoff seção 25). |
| Integrações/dependências | Backend (a implementar), webhook de Stripe, serviço de entitlements. |
| Alternativas avaliadas | Mercado Pago (alternativa futura), Wise (não é gateway recorrente — rejeitado). |
| Riscos/limitações | Chaves de teste apenas; nenhum pagamento ao vivo; preço configurado no servidor, nunca do frontend. |
| Requisitos de segurança | Segredos apenas no backend (variáveis de ambiente fora do repositório); verificação de assinatura de webhook com corpo bruto; idempotência por event.id; sem dados de cartão armazenados. |
| Impacto desempenho/acessibilidade | Nenhum no frontend (checkout hospedado pela Stripe). |
| Custo dev/operação | Baixo em teste; tarifas do processador ao vivo (não ativado). |
| Testes/evidências | Testes de entitlement (ativo, expirado, graça, idempotência de webhook). |

---

## 12. Serviço de entitlement único (próprio)

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Normalizar direito Premium independentemente da origem (web Stripe, futuro Google Play/Apple). |
| Problema que resolve | Evitar confiar em flag local no dispositivo; backend é fonte da verdade. |
| Por que escolhida | Handoff exige entitlement único e validação pelo provedor. |
| Integrações/dependências | Webhook Stripe, banco de desenvolvimento (a implementar). |
| Alternativas avaliadas | Flag no localStorage (rejeitado — não é segurança). |
| Riscos/limitações | Em memória nos testes; persistência em banco a implementar. |
| Requisitos de segurança | Premium concedido apenas por evento de webhook confirmado e idempotente. |
| Impacto desempenho/acessibilidade | Nenhum impacto mensurável. |
| Custo dev/operação | Baixo (código próprio). |
| Testes/evidências | 8 testes de entitlement passando. |

---

## 13. OwnGameAdapter + game-catalog/ (próprio) — jogos próprios isolados

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Exposição dos jogos próprios aprovados (hospedados por nós) pelo GameAdapterRegistry, desacoplada da aplicação. |
| Problema que resolve | Permite adicionar/remover jogos próprios sem alterar o catálogo principal; cada jogo é um pacote isolado em `game-catalog/<jogo>/`. |
| Por que escolhida | Handoff exige jogos próprios como pacotes isolados, sem misturar arquivos de jogo com o código da aplicação. |
| Integrações/dependências | `src/data/ownCatalog.ts`, `src/lib/gameOrigin.ts`, GameAdapterRegistry, allowlist, CSP/sandbox. |
| Alternativas avaliadas | Embutir arquivos de jogo no bundle principal (rejeitado — viola isolamento e separação de origens). |
| Riscos/limitações | Jogos servidos em mesma origem em desenvolvimento local (VITE_GAMES_ORIGIN não definido); em produção devem estar em origem separada listada na allowlist. |
| Requisitos de segurança | Origem na allowlist; iframe sandbox mínimo; nenhum token/credencial exposto ao contexto do jogo. |
| Impacto desempenho/acessibilidade | Jogos carregam sob demanda via iframe; tamanho do bundle principal não cresce com os jogos. |
| Custo dev/operação | Baixo (arquivos estáticos próprios). |
| Testes/evidências | `tests/ownAdapter.test.ts` (listagem, isSupported, getGameUrl com allowlist, commercialRights). |

---

## 14. gameOrigin / VITE_GAMES_ORIGIN (próprio) — origem separada dos jogos

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Define a origem de onde os jogos próprios são servidos (`src/lib/gameOrigin.ts`). |
| Problema que resolve | Garantir que jogos rodem em origem separada da aplicação, sem acesso a credenciais/cookies/tokens da plataforma. |
| Por que escolhida | Handoff exige jogos em origem separada; Vite `import.meta.env.VITE_GAMES_ORIGIN` permite configurar sem hardcode. |
| Integrações/dependências | Usado por `resolveIframeUrl` em `src/lib/gameAdapter.ts` e por `ownCatalog.ts` para montar URLs dos jogos. |
| Alternativas avaliadas | Hardcode da origem (rejeitado — não portável entre dev/produção). |
| Riscos/limitações | Em desenvolvimento local recai sobre `window.location.origin` (mesma origem); produção exige `VITE_GAMES_ORIGIN` apontando para origem separada na allowlist. |
| Requisitos de segurança | Nunca expor tokens da plataforma; origem validada na allowlist antes do carregamento do iframe. |
| Impacto desempenho/acessibilidade | Nenhum impacto mensurável (resolução de string em build/render). |
| Custo dev/operação | Baixo (código próprio, variável de ambiente). |
| Testes/evidências | `tests/ownCatalog.test.ts` (URL absoluta aponta para origem dos jogos). |

---

## 15. Registro de catalogo e licenca (próprio)

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Documentar, para cada jogo, ID, categoria, desenvolvedor, origem, URLs, versão/commit, licença SPDX, licença dos assets, créditos, permissões (hospedagem, modificação, comercial, publicidade, Premium, aplicativos), dependências, status de auditoria e evidência. |
| Problema que resolve | Comprovar legalidade de distribuição antes de disponibilizar qualquer jogo; suportar múltiplas origens sem depender de um único fornecedor. |
| Por que escolhida | Handoff exige registro obrigatório de licenciamento e manifesto legível por máquina. |
| Integrações/dependências | `docs/GAME_CATALOG_AND_LICENSE_REGISTER.md`, `game-catalog/catalog.index.json`, `game-catalog/<jogo>/manifest.json`, `game-catalog/<jogo>/ORIGIN.md`. |
| Alternativas avaliadas | Sem registro (rejeitado — risco de distribuir jogos sem direitos comprovados). |
| Riscos/limitações | Alguns assets (fontes/ícones) têm licença não declarada nos repositórios origem; marcados como pendente de verificação, não bloqueiam o código (MIT comprovado). |
| Requisitos de segurança | Somente jogos `APPROVED` entram no catálogo comercial próprio; jogos `NEEDS_PERMISSION`/`REJECTED` são documentados e não distribuídos. |
| Impacto desempenho/acessibilidade | Nenhum (documentação e manifesto estático). |
| Custo dev/operação | Baixo (documentação própria). |
| Testes/evidências | Dois jogos APPROVED (2048, Fifteen Puzzle) com licença MIT comprovada; dois candidatos NEEDS_PERMISSION (Water Sort GPL-3.0, Stick Portal sem licença). |

---

## 16. ExternalGameAdapter + public/games/ (137 jogos externos open source)

| Campo | Conteúdo |
|---|---|
| Responsabilidade | Exposição de 137 jogos externos aprovados (open source, hospedados por nós) pelo GameAdapterRegistry, desacoplada da aplicação. |
| Problema que resolve | Ampliar o catálogo próprio sem depender de um único fornecedor externo (GameMonetize, GameDistribution etc.). Cada jogo é um pacote isolado em `public/games/<slug>/`. |
| Por que escolhida | Handoff exige catálogo próprio de pelo menos 137 jogos reais, funcionais e autorizados para uso comercial. Duas fontes MIT verificadas: `prateek121/90s-games` (106 jogos) e `mashukui/web-games` (31 jogos). |
| Integrações/dependências | `src/data/externalCatalog.ts`, `public/games/catalog.index.json`, `public/games/<slug>/` (index.html, LICENSE, manifest.json, ORIGIN.md), GameAdapterRegistry, allowlist, CSP/sandbox. |
| Alternativas avaliadas | Importar em massa milhares de jogos de concorrentes (rejeitado — sem curadoria e sem verificação de licença individual); depender exclusivamente de GameMonetize (rejeitado — exige confirmação escrita e não permite Premium/app sem autorização). |
| Riscos/limitações | Jogos da Fonte B originalmente carregavam `i18n.js` compartilhado e links de SEO/terceiros; esses foram removidos e o `i18n.js` copiado localmente. Alguns jogos usam `localStorage` para scores locais (nada sai do navegador). |
| Requisitos de segurança | Auditoria individual de cada jogo (0 referências externas, 0 analytics, 0 chamadas de rede, 0 iframes aninhados). Origem na allowlist; iframe sandbox mínimo; nenhum token/credencial exposto ao contexto do jogo. |
| Impacto desempenho/acessibilidade | ~18 MB total para 137 jogos (580 arquivos); jogos carregam sob demanda via iframe; tamanho do bundle principal não cresce com os jogos (349 KB JS). |
| Custo dev/operação | Baixo (arquivos estáticos próprios, sem dependências externas). |
| Testes/evidências | `tests/externalCatalog.test.ts` (16 testes: 137 jogos APPROVED, licença MIT, arquivos presentes, URL na allowlist, ausência de referências externas, direitos comerciais). |

---

## Tecnologias NÃO adotadas nesta build (justificativa)

| Tecnologia | Motivo de não adoção |
|---|---|
| AWS / EKS / Kubernetes | Prematuro; validar primeiro local e em ambientes econômicos (handoff seção 9). |
| Docker | Não necessário para build web estática local. |
| Terraform | Sem infraestrutura de nuvem provisionada. |
| GitHub Actions | Sem CI/CD configurado nesta fase. |
| Godot / Phaser / PixiJS | Jogos próprios não entram no escopo desta fase (jogos são HTML/Canvas vanilla). |
| Mercado Pago / Wise | Não autorizados nesta build (apenas documentação de futura extensão). |
| Google Play Billing / Apple IAP | Fase de aplicativos futura; não implementado agora. |
| AdSense / H5 Games Ads / AdMob reais | Slots desativados por feature flag; nenhum ID real ou tag ativo. |
| Cloudflare Pages/Workers | Avaliados para hospedagem futura; não provisionados nesta build (sem recursos pagos). |

---

## Critérios de validação da Build 3 (137 jogos externos)

- [x] `npx tsc --noEmit` sem erros
- [x] `npm test`: 53 testes passando em 8 arquivos (inclui catalogo externo com 137 jogos)
- [x] `npm run build`: build bem-sucedido (349 KB JS, 94 KB gzip)
- [x] Allowlist rejeita domínios arbitrários
- [x] Player iframe resolve URL relativa contra a origem dos jogos e valida origem na allowlist
- [x] Nenhum anúncio/pagamento real ativado (feature flags false)
- [x] Sem credenciais reais no repositório (placeholders apenas)
- [x] Sem identidade visual definida (estrutura neutra)
- [x] 137 jogos externos APPROVED incorporados, todos com licença MIT comprovada
- [x] Cada jogo auditado individualmente (0 referências externas, 0 analytics, 0 chamadas de rede)
- [x] ~18 MB total de armazenamento para 137 jogos (580 arquivos)
- [x] Relatorio de seguranca dos jogos externos em `docs/RELATORIO_SEGURANCA_JOGOS_EXTERNOS.md`
- [x] Notices de terceiros em `THIRD_PARTY_NOTICES/`

---

## Decisões que ainda exigem aprovação

- Nome, marca, identidade visual, direção artística (Figma).
- **Licença open source do produto:** não definida. Comparar AGPL-3.0 (copyleft forte, obriga divulgação de fonte de derivados) vs Apache-2.0 (permissivo, patentes expressas, compatível com modelo comercial). Escolher antes de publicar como open source.
- Público prioritário e mercados de lançamento.
- Confirmação escrita do GameMonetize para Premium sem anúncios e app nativo/WebView.
- Verificação de licença de assets (fontes/ícones) dos jogos próprios (2048, Fifteen Puzzle) antes de app nativo/merchandising.
- Stack final do aplicativo móvel.
- Serviços de nuvem de produção (AWS vs. Cloudflare vs. outra).
- Ativação de Stripe live mode e contas de anúncios aprovadas.
- Licenças de jogos para catálogo real (não fictício) — GameMonetize, GameDistribution, GameZipper, MarketJS, GamePix, Playgama.
