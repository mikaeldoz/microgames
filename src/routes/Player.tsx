/**
 * Rota do player — carrega o jogo em iframe isolado com allowlist e sandbox.
 * Estrutura neutra, sem identidade visual.
 */

import { useParams } from 'react-router-dom';
import { demoGames } from '../data/demoCatalog';
import { GamePlayer } from '../components/GamePlayer';
import { metrics } from '../lib/metrics';

export function Player() {
  const { id } = useParams<{ id: string }>();
  const gameId = id ?? '';
  const game = demoGames.find((g) => g.id === gameId);

  if (!game) {
    metrics.record({ name: 'game_load_error', test: true });
    return (
      <main data-testid="player-not-found">
        <p>Jogo não encontrado ou não disponível para demonstração.</p>
      </main>
    );
  }

  return (
    <main data-testid="player">
      <header data-testid="player-header">
        <h1>{game.title}</h1>
        <p>{game.category}</p>
      </header>
      <GamePlayer game={game} onError={(msg) => console.error('[GamePlayer]', msg)} />
    </main>
  );
}
