/**
 * Allowlist de origens permitidas para iframes de jogos.
 * NENHUM domínio arbitrário é permitido. Apenas origens explicitamente listadas.
 * Em produção, esta lista deve vir do backend e ser assinada/versionada.
 */

export type AllowedOrigin = string;

/**
 * Origens permitidas no modo de demonstração/local.
 * GameMonetize é candidato para iframe/feed oficial; não hospedamos nem espelhamos seus arquivos.
 * Entradas aqui são apenas exemplos estruturais — substituir por origens reais aprovadas.
 */
export const ALLOWED_ORIGINS: AllowedOrigin[] = [
  // Exemplo estrutural (não ativar sem confirmação do fornecedor):
  // 'https://iframe.gamemonetize.com',
];

/**
 * Verifica se uma origem está na allowlist.
 */
export function isOriginAllowed(origin: string): boolean {
  return ALLOWED_ORIGINS.includes(origin);
}

/**
 * Adiciona uma origem à allowlist (apenas em desenvolvimento/teste).
 * Em produção, alterações devem passar por revisão e aprovação.
 */
export function addAllowedOrigin(origin: string): void {
  if (!ALLOWED_ORIGINS.includes(origin)) {
    ALLOWED_ORIGINS.push(origin);
  }
}

/**
 * Retorna a lista de origens permitidas (cópia).
 */
export function getAllowedOrigins(): AllowedOrigin[] {
  return [...ALLOWED_ORIGINS];
}
