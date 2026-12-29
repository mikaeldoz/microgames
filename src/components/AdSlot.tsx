/**
 * Slot de publicidade desativado por feature flag.
 * Nenhum SDK, ID de publisher, tag real ou anúncio ativo antes de aprovação.
 * Três inventários separados: adsense_content, h5_games_ads, admob_app.
 * Fora da área de controles do jogo; nunca perto de botões de navegação/ação.
 */

import type { AdSlotConfig } from '../types';
import { isAdEnabled } from '../lib/featureFlags';
import { metrics } from '../lib/metrics';

interface AdSlotProps {
  config: AdSlotConfig;
  flags: { adsense_content: boolean; h5_games_ads: boolean; admob_app: boolean };
}

export function AdSlot({ config, flags }: AdSlotProps) {
  const enabled = isAdEnabled(config.type, {
    ads: { adsense_content: flags.adsense_content, h5_games_ads: flags.h5_games_ads, admob_app: flags.admob_app },
  } as any);

  if (!enabled || !config.enabled) {
    metrics.record({ name: 'ad_slot_rendered', value: 0, test: true });
    return null;
  }

  return (
    <div
      data-testid={`ad-slot-${config.id}`}
      role="region"
      aria-label={`Espaço publicitário: ${config.type}`}
      style={{ display: 'block', margin: '1rem 0' }}
    >
      [Slot de anúncio desativado — aguardando aprovação e conta aprovada]
    </div>
  );
}
