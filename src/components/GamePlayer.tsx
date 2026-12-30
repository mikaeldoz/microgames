/**
 * Player de jogos com isolamento via iframe.
 * - Origem restrita à allowlist de domínios.
 * - Sandbox mínimo (sem scripts/popups fora do sandbox).
 * - CSP aplicada; nenhum token ou segredo exposto ao contexto do jogo.
 * - Nenhum domínio arbitrário é carregado.
 */

import { useEffect, useState, useCallback } from 'react';
import type { Game } from '../types';
import { validateIframeUrl, resolveIframeUrl } from '../lib/gameAdapter';
import { getSandboxAttribute } from '../lib/csp';
import { metrics } from '../lib/metrics';

interface GamePlayerProps {
  game: Game;
  onError?: (message: string) => void;
}

export function GamePlayer({ game, onError }: GamePlayerProps) {
  const [src, setSrc] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  const loadGame = useCallback(async () => {
    setError(null);
    setLoaded(false);

    if (!game.assets.iframeUrl) {
      const msg = 'Jogo sem URL de iframe configurada.';
      setError(msg);
      onError?.(msg);
      metrics.record({ name: 'game_start_attempt', test: true });
      return;
    }

    const resolvedUrl = resolveIframeUrl(game.assets.iframeUrl);
    const validation = validateIframeUrl(resolvedUrl);
    if (!validation.ok) {
      const msg = `Origem bloqueada pelo player: ${validation.error}`;
      setError(msg);
      onError?.(msg);
      metrics.record({ name: 'player_isolation_violation', test: true });
      return;
    }

    metrics.record({ name: 'game_start_attempt', test: true });
    setSrc(resolvedUrl);
  }, [game, onError]);

  useEffect(() => {
    loadGame();
  }, [loadGame]);

  const handleLoad = () => {
    setLoaded(true);
    metrics.record({ name: 'game_start_success', test: true });
  };

  const handleError = () => {
    const msg = 'Falha ao carregar o iframe do jogo.';
    setError(msg);
    onError?.(msg);
    metrics.record({ name: 'game_load_error', test: true });
  };

  return (
    <section data-testid="game-player">
      {error && (
        <div data-testid="player-error" role="alert">
          {error}
        </div>
      )}
      {!error && src && (
        <iframe
          data-testid="game-iframe"
          src={src}
          title={`Jogo: ${game.title}`}
          sandbox={getSandboxAttribute()}
          referrerPolicy="no-referrer"
          allowFullScreen
          loading="lazy"
          onLoad={handleLoad}
          onError={handleError}
          style={{ width: '100%', height: '640px', border: 0, display: 'block' }}
        />
      )}
      {!src && !error && loaded === false && (
        <div data-testid="player-loading" aria-busy="true">
          Carregando jogo…
        </div>
      )}
    </section>
  );
}
