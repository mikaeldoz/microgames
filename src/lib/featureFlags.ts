/**
 * Feature flags para integrações desativadas até aprovação humana.
 * Nenhum anúncio real, pagamento real ou assinatura ativa antes de aprovação.
 */

export interface FeatureFlags {
  ads: {
    adsense_content: boolean;
    h5_games_ads: boolean;
    admob_app: boolean;
  };
  billing: {
    stripe_checkout_test: boolean;
    real_payments: boolean;
  };
  premium: {
    enabled: boolean;
  };
}

/**
 * Flags padrão: tudo desativado. Ativar apenas após aprovação e contas aprovadas.
 */
export const DEFAULT_FEATURE_FLAGS: FeatureFlags = {
  ads: {
    adsense_content: false,
    h5_games_ads: false,
    admob_app: false,
  },
  billing: {
    stripe_checkout_test: true, // apenas modo de teste local, sem chaves reais
    real_payments: false,
  },
  premium: {
    enabled: false,
  },
};

/**
 * Verifica se um tipo de anúncio está habilitado.
 */
export function isAdEnabled(type: 'adsense_content' | 'h5_games_ads' | 'admob_app', flags: FeatureFlags): boolean {
  return flags.ads[type] === true;
}

/**
 * Verifica se pagamentos reais estão habilitados (sempre false nesta build).
 */
export function areRealPaymentsEnabled(flags: FeatureFlags): boolean {
  return flags.billing.real_payments === true;
}
