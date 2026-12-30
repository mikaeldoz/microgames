# Auditoria de UI/UX — Microgames

**Data:** 2026-12-29  
**Escopo:** catálogo, detalhes do jogo, player, navegação, responsividade, componentes e evidências locais.  
**Decisão visual:** nenhuma identidade, paleta, tipografia ou composição nova foi proposta ou implementada.

## Resumo

O checkout contém três rotas (`/`, `/jogo/:id`, `/jogar/:id`) e componentes de página isolados. Não há folhas CSS, tokens, componentes de design compartilhados ou arquivos Figma no repositório. O catálogo mostra quatro registros explicitamente fictícios; nenhum tem capa ou URL de jogo.

Em Chromium local, a tela do catálogo renderiza apenas o estilo padrão do navegador. A rota de detalhe fica em branco e o Console registra `Too many re-renders. React limits the number of renders to prevent an infinite loop.` O player abre sua mensagem de erro porque o jogo de demonstração não tem URL de iframe.

## Estado por tela

| Tela | Estado observado | Problemas |
| --- | --- | --- |
| Catálogo `/` | Quatro jogos de demonstração e filtros por categoria. Capturas desktop/mobile abaixo. | Sem `h1`, navegação ou hierarquia editorial; sem capas; conteúdo estático/fictício; categorias misturam português e inglês; estilo nativo do navegador; não há busca, ordenação ou estados de carregamento de catálogo real. |
| Detalhes `/jogo/:id` | A captura fica em branco para `/jogo/demo-001`. | `src/routes/GameDetail.tsx:19` chama `setGame(found)` durante o render e `:20` registra métrica durante o render. Chromium confirma loop de renderização. O botão “Jogar agora” em `:55` não tem ação nem destino. |
| Player `/jogar/:id` | Título/categoria e alerta “Jogo sem URL de iframe configurada.” para o registro demo. | Nenhum jogo pode ser iniciado com os dados atuais. O iframe usa altura fixa de 640px (`src/components/GamePlayer.tsx:84`); não há retry, voltar ao catálogo ou controles do produto fora do fullscreen do iframe. |

## Navegação, catálogo e consistência

- `src/App.tsx` declara somente catálogo, detalhe e player; não há rota de fallback/404 nem shell comum.
- `src/routes/Catalog.tsx:61-65` envolve um `<button>` em `<Link>`, aninhando elementos interativos.
- Os filtros alteram a categoria em memória e registram eventos de teste; não consultam um catálogo real.
- `src/data/demoCatalog.ts` contém quatro jogos fictícios com `thumbnailUrl` e `iframeUrl` vazios. As descrições identificam os metadados como fictícios.
- `src/routes/GameDetail.tsx` apresenta campos e permissões sem estrutura visual própria. Categoria aparece como valor técnico (`satisfying`, etc.).
- `src/components/GamePlayer.tsx` fornece iframe com `title`, sandbox e alerta acessível; no cenário atual o estado de erro substitui a experiência de jogo.
- `src/components/AdSlot.tsx` existe como placeholder, mas anúncios estão desativados por flags. Esta auditoria não altera anúncios nem pagamentos.

## Responsividade e acessibilidade

- Não há CSS em `src/`; os screenshots mostram fluxo natural do HTML e controles padrão, sem breakpoints deliberados.
- `tests/responsiveness.test.tsx` usa JSDOM, não mede viewports. Dois testes falham porque o catálogo é renderizado sem `BrowserRouter` e o `Link` não encontra contexto (`basename` nulo).
- Pontos positivos existentes: botões de categoria usam `aria-pressed`; iframe tem `title`; erro do player usa `role="alert"`.
- Lacunas observáveis: catálogo sem heading principal, cards começam em `h3`, controles interativos aninhados na navegação e ausência de affordance para retorno/retry no player.

## Componentes para revisão futura

Após aprovação visual, avaliar `src/routes/Catalog.tsx`, `src/routes/GameDetail.tsx`, `src/routes/Player.tsx` e `src/components/GamePlayer.tsx`. Shell, filtros e cards compartilhados ainda não existem. As lacunas funcionais anotadas acima devem ser tratadas sem inventar conteúdo real nem enfraquecer o isolamento existente do iframe.

## Dependências de Figma/aprovação humana

Antes de qualquer alteração visual estrutural, obter direção aprovada para:

- shell e navegação global;
- hierarquia, cards, capas e organização dos filtros do catálogo;
- composição e prioridade de informações/permissões na página de detalhe;
- área de jogo, proporções, controles e estados do player;
- comportamento e composição mobile de cada superfície.

Não há protótipos Figma presentes no checkout. Este relatório não seleciona cores, tipografia, marca, layout ou direção artística.

## Evidências

Capturas locais em Chromium, sem dados pessoais nem conteúdo externo:

| Tela | Desktop (1440×1000) | Mobile (390×844) |
| --- | --- | --- |
| Catálogo | ![Catálogo desktop](ui-ux/captures/catalog-desktop.png) | ![Catálogo mobile](ui-ux/captures/catalog-mobile.png) |
| Detalhe | ![Detalhe desktop — renderização em branco](ui-ux/captures/detail-desktop.png) | ![Detalhe mobile — renderização em branco](ui-ux/captures/detail-mobile.png) |
| Player | ![Player desktop — iframe indisponível](ui-ux/captures/player-desktop.png) | ![Player mobile — iframe indisponível](ui-ux/captures/player-mobile.png) |

## Verificações locais

- `npm run build`: passou; Vite reportou que `demoCatalog.ts` é importado estática e dinamicamente, portanto não será separado em outro chunk.
- `npm test`: 23 passaram, 2 falharam em `tests/responsiveness.test.tsx` pelos links sem contexto de router.
- O servidor Vite e Chromium usados nas capturas foram encerrados. Nenhuma implementação visual, integração, pagamento, anúncio ou deploy foi alterado.
