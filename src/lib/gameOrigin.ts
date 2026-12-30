/**
 * Origem dos jogos próprios (game-catalog/).
 *
 * Em desenvolvimento local, recai sobre a origem da aplicação (mesma origem).
 * Em produção, VITE_GAMES_ORIGIN deve apontar para a origem separada onde os
 * jogos são servidos (ex: https://games.microgames.example), e essa origem
 * deve constar da allowlist de iframes.
 *
 * Jogos nunca acessam credenciais, cookies de autenticação ou tokens da
 * plataforma: rodam em origem separada, iframe sandboxed.
 */

export function getGamesOrigin(): string {
  const env = (import.meta as { env?: Record<string, string> }).env;
  const configured = env?.VITE_GAMES_ORIGIN;
  if (configured) {
    return configured.replace(/\/$/, '');
  }
  if (typeof window !== 'undefined' && window.location && window.location.origin) {
    return window.location.origin;
  }
  return '';
}
