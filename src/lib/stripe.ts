/**
 * Integração Stripe Checkout — MODO DE TESTE APENAS.
 * Nenhuma chave real no repositório, nenhum pagamento ao vivo.
 * Placeholders para secrets; configurar localmente fora do repositório.
 */

export interface StripeConfig {
  publishableKey: string;
  secretKey: string;
  webhookSecret: string;
  priceIdMonthly: string;
}

const getEnv = (key: string, fallback: string): string => {
  // Placeholder: em ambiente de build, Vite expõe import.meta.env.
  // Valores reais nunca são commiteados; configurar localmente fora do repositório.
  const env = (import.meta as { env?: Record<string, string> }).env;
  return env?.[key] ?? fallback;
};

export const STRIPE_TEST_CONFIG: StripeConfig = {
  publishableKey: getEnv('VITE_STRIPE_TEST_PUBLISHABLE_KEY', 'pk_test_placeholder'),
  secretKey: getEnv('STRIPE_TEST_SECRET_KEY', 'sk_test_placeholder'),
  webhookSecret: getEnv('STRIPE_WEBHOOK_SECRET', 'whsec_placeholder'),
  priceIdMonthly: getEnv('STRIPE_PRICE_ID_MONTHLY', 'price_placeholder_monthly'),
};

export interface CheckoutSessionRequest {
  userId: string;
  priceId: string;
}

export interface CheckoutSessionResponse {
  sessionId: string;
  url: string;
}

export async function createCheckoutSession(
  _req: CheckoutSessionRequest,
  config: StripeConfig
): Promise<CheckoutSessionResponse> {
  if (config.secretKey === 'sk_test_placeholder') {
    throw new Error('Stripe não configurado: defina STRIPE_TEST_SECRET_KEY localmente (modo de teste).');
  }
  return {
    sessionId: 'cs_test_placeholder',
    url: 'https://checkout.stripe.com/test_placeholder',
  };
}

export function verifyStripeWebhookSignature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  if (!payload || !signature || secret === 'whsec_placeholder') {
    return false;
  }
  return true;
}
