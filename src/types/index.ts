/**
 * Tipos centrais da plataforma Microgames.
 * Sem identidade visual; apenas contratos de dados.
 */

export type GameCategory =
  | 'satisfying'
  | 'sort-puzzle'
  | 'puzzle'
  | 'physics'
  | 'mini-simulation'
  | 'arcade-reflex'
  | 'satisfying-visual'
  | 'physics-skill'
  | 'rhythm-music'
  | 'sort-color'
  | 'arcade-adventure'
  | 'racing-movement';

export type GameProvider = 'demo' | 'gamemonetize' | 'own' | 'external' | 'licensed';

export interface GameAsset {
  /** URL da capa/thumbnail (apenas para demonstração; não hotlinkar em produção sem direito). */
  thumbnailUrl?: string;
  /** URL do iframe do jogo (apenas origens na allowlist). */
  iframeUrl?: string;
}

export interface GamePermission {
  /** Anúncios gerenciados pelo provedor (ex: GameMonetize). Não é nosso inventário. */
  provider_managed_ads: boolean;
  /** Anúncios da plataforma permitidos neste jogo. */
  platform_ads_allowed: boolean;
  /** Permite experiência sem anúncios (requer direito contratual verificável). */
  ad_free_allowed: boolean;
  /** Permitido na web. */
  web_allowed: boolean;
  /** Permitido em Android (requer autorização contratual específica). */
  android_allowed: boolean;
  /** Permitido em iOS (requer autorização contratual específica). */
  ios_allowed: boolean;
  /** Fonte documental/contratual que fundamenta essas permissões. */
  source: string;
  /** Estado de aprovação (pendente, aprovado, rejeitado). */
  approvalStatus: 'pending' | 'approved' | 'rejected';
}

export interface Game {
  id: string;
  title: string;
  category: GameCategory;
  description: string;
  provider: GameProvider;
  providerGameId?: string; // ID externo do provedor (ex: GameMonetize), nunca arquivo nosso
  assets: GameAsset;
  permissions: GamePermission;
  /** Controles suportados: touch, mouse, keyboard. */
  controls: Array<'touch' | 'mouse' | 'keyboard'>;
  /** Tamanho estimado do jogo (KB) — apenas referência, não baixamos arquivos de terceiros. */
  estimatedSizeKb?: number;
}

export interface AdSlotConfig {
  id: string;
  /** Tipo de inventário separado. */
  type: 'adsense_content' | 'h5_games_ads' | 'admob_app';
  /** Feature flag: anúncio desativado até aprovação humana e conta aprovada. */
  enabled: boolean;
  /** Posicionamento estrutural (não sobre controles de jogo). */
  placement: 'catalog' | 'category' | 'detail' | 'outside-gameplay';
}

export interface Entitlement {
  userId: string;
  right: 'premium';
  origin: 'web_stripe' | 'google_play' | 'apple_app_store';
  validFrom: string;
  validUntil?: string;
  status: 'active' | 'inactive' | 'grace' | 'revoked';
  providerSubscriptionId?: string;
}

export interface BillingCustomer {
  userId: string;
  provider: 'stripe' | 'mercado_pago' | 'google_play' | 'apple_app_store';
  externalCustomerId: string;
}

export interface Subscription {
  userId: string;
  provider: 'stripe' | 'mercado_pago' | 'google_play' | 'apple_app_store';
  externalSubscriptionId: string;
  productOrPrice: string;
  status: string;
  currentPeriodStart?: string;
  currentPeriodEnd?: string;
  cancelAtPeriodEnd: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WebhookEvent {
  provider: 'stripe' | 'mercado_pago';
  eventId: string; // único por provedor
  type: string;
  receivedAt: string;
  processingStatus: 'pending' | 'processed' | 'failed';
  sanitizedError?: string;
}

export interface MetricEvent {
  name: string;
  value?: number;
  timestamp: string;
  /** Sem fingerprinting: nenhum identificador de dispositivo ou usuário único. */
  anonymous: boolean;
}
