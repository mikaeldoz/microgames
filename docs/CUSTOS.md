# Custos — Microgames

**Produto:** Microgames — plataforma de microgames casuais  
**Versão:** Build 3 (137 jogos externos open source)  
**Data:** 2026-12-30  
**Princípio:** primeira prioridade é manter a operação sem despesas obrigatórias. Não provisionar serviço pago nem infraestrutura paga nesta missão.

## Custos atuais (Build 3)

| Item | Custo | Observação |
|---|---|---|
| Desenvolvimento local (Vite, React, TypeScript) | R$ 0 | Open source. |
| Hospedagem | R$ 0 | Não há deploy; operação local apenas. |
| Domínio | R$ 0 | Nenhum registrado. |
| SSL/TLS | R$ 0 | Não aplicável sem deploy. |
| Armazenamento de assets (jogos próprios + externos) | R$ 0 | ~18 MB para 137 jogos (580 arquivos) no repositório (`public/games/`). |
| Banco de dados / backend | R$ 0 | Não implementado (Stripe/Supabase apenas preparados como placeholders). |
| Anúncios (AdSense / H5 Games / AdMob) | R$ 0 | Desativados por feature flag; nenhum ID real, nenhuma conta ativada. |
| Pagamentos/assinaturas (Stripe) | R$ 0 | Apenas modo de teste com placeholders; Stripe Live não ativado. |
| CI/CD | R$ 0 | Nenhum pipeline configurado (GitHub Actions não adotado). |
| Monitoramento/observabilidade | R$ 0 | Nenhum serviço contratado (OpenTelemetry/Prometheus/Grafana apenas no Architecture Register como avaliação futura). |
| **Total mensal atual** | **R$ 0** | |

## Estimativa de armazenamento e transferência (137 jogos)

| Item | Valor | Observação |
|---|---|---|
| Tamanho total dos jogos (disco) | ~25 MB | `du -sh public/games/` |
| Tamanho total dos jogos (aparente) | ~18 MB | `du -sh --apparent-size public/games/` |
| Número de arquivos | 580 | `find public/games/ -type f \| wc -l` |
| Tamanho médio por jogo | ~130 KB | 18 MB / 137 jogos |
| Transferência estimada por sessão | < 1 MB | Cada jogo carrega sob demanda via iframe; apenas o jogo jogado é baixado |
| Bundle principal da aplicação | 349 KB JS (94 KB gzip) | `npm run build` |

## Custos potenciais (futuro, não decididos)

## Custos potenciais (futuro, não decididos)

| Item | Custo potencial | Status / condição |
|---|---|---|
| Cloudflare Pages (produção) | Grátis dentro dos limites do plano Free | Avaliado para hospedagem; limites de execução/armazenamento/transferência a verificar antes de usar. |
| Cloudflare Workers (backend/BFF/webhooks) | Grátis dentro dos limites do plano Free | Avaliado; não provisionado. |
| Armazenamento de assets em CDN | Grátis/pago conforme uso | Apenas quando disponível no plano gratuito; documentar limites. |
| Stripe (modo live) | Tarifas do processador por transação | Não ativado; apenas se o proprietário aprovar contas e credenciais. |
| Mercado Pago (futuro) | Tarifas do processador | Alternativa futura; não implementado. |
| Wise | Não aplicável | Não é gateway de assinaturas; rejeitado para este fim. |
| Google Play Billing / Apple IAP (apps) | Tarifas das lojas | Fase futura de aplicativos; não implementado. |
| Domínio próprio | Custo de registro anual | Não registrado ainda. |
| Monitoramento (Sentry, LogRocket, etc.) | Pago | Não contratado; rastreamento individual é evitado (privacidade). |

## Limites e riscos dos planos gratuitos (documentar antes de usar)

- Cloudflare Pages Free: limites de build, de requisições e de largura de banda; não são ilimitados.
- Cloudflare Workers Free: limites de requisições/dia, CPU e duração de execução.
- Nenhum plano gratuito oferece recursos ilimitados; validar contra projeção de tráfego antes de expor publicamente.

## Regras respeitadas nesta build

- Não contratar infraestrutura nem serviços pagos.
- Não realizar pagamentos ou cobranças reais.
- Não ativar anúncios reais sem aprovação e credenciais autorizadas.
- `VITE_PUBLIC_CHECKOUT_ENABLED` fica `false` (não aplicável; não há essa variável no código).
- `VITE_INTERNAL_CHECKOUT_TEST` nunca entra em configuração de deploy nem em `netlify.toml`.
- Nenhum provisionamento de EKS, Kubernetes, Docker ou Terraform (mantidos apenas no Architecture Register como avaliação futura).

## Conclusão

O custo operacional atual é R$ 0. Qualquer gasto futuro (domínio, Stripe live, anúncios, serviços de nuvem além dos limites gratuitos) exige aprovação explícita do proprietário e deve ser precedido da documentação de limites e riscos do serviço escolhido.
