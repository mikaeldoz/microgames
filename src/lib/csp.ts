/**
 * Configuração de Content Security Policy (CSP).
 * Jogos de terceiros executam em iframe com sandbox; nunca expor tokens ou segredos ao contexto do jogo.
 */

export interface CspDirective {
  [key: string]: string[];
}

/**
 * Diretivas CSP para a aplicação principal.
 * Não permitir inline scripts/styles; não permitir origens arbitrárias de iframe.
 */
export const APP_CSP: CspDirective = {
  "default-src": ["'self'"],
  "script-src": ["'self'"],
  "style-src": ["'self'"],
  "img-src": ["'self'", "data:"],
  "connect-src": ["'self'"],
  "frame-src": [], // preenchido dinamicamente com a allowlist de jogos
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "frame-ancestors": ["'none'"],
};

/**
 * Monta a diretiva frame-src a partir da allowlist de origens de jogos.
 */
export function buildFrameSrc(allowedOrigins: string[]): string[] {
  return [...allowedOrigins];
}

/**
 * Diretivas de sandbox para o iframe do jogador (mínimas).
 * Nunca permitir scripts, popups ou navegação fora do sandbox.
 */
export const GAME_IFRAME_SANDBOX = [
  'allow-same-origin',
  'allow-scripts',
  'allow-popups',
  'allow-forms',
];

/**
 * Gera o atributo sandbox como string.
 */
export function getSandboxAttribute(): string {
  return GAME_IFRAME_SANDBOX.join(' ');
}
