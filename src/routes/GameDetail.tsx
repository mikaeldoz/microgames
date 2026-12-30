/**
 * Rota de detalhes do jogo — estrutura neutra, sem identidade visual.
 * Exibe metadados do jogo e link para o player isolado.
 */

import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { demoGames } from '../data/demoCatalog';
import { ownGames } from '../data/ownCatalog';
import { getExternalGames } from '../data/externalCatalog';
import { metrics } from '../lib/metrics';
import type { Game } from '../types';

export function GameDetail() {
  const { id } = useParams<{ id: string }>();
  const gameId = id ?? '';

  // Busca o jogo em todos os catalógos (próprio, externo e demonstração).
  const allGames: Game[] = [...ownGames, ...getExternalGames(), ...demoGames];
  const found = allGames.find((g) => g.id === gameId);

  const [game, setGame] = useState<typeof demoGames[number] | null>(found ?? null);

  // Sincroniza o estado quando o parâmetro da rota muda.
  useEffect(() => {
    setGame(found ?? null);
  }, [found, gameId]);

  // Métrica registrada após a renderização (evita efeito colateral durante o render).
  useEffect(() => {
    if (game) {
      metrics.record({ name: 'game_detail_view', test: true });
    }
  }, [game]);

  if (!game) {
    return (
      <main data-testid="game-detail-not-found">
        <p>Jogo não encontrado.</p>
      </main>
    );
  }

  return (
    <main data-testid="game-detail">
      <h1 data-testid="detail-title">{game.title}</h1>
      <p data-testid="detail-category">{game.category}</p>
      <p data-testid="detail-description">{game.description}</p>
      <p data-testid="detail-provider">Provedor: {game.provider}</p>
      <p data-testid="detail-controls">Controles: {game.controls.join(', ')}</p>
      <p data-testid="detail-size">Tamanho estimado: {game.estimatedSizeKb} KB</p>

      <section data-testid="detail-permissions">
        <h2>Permissões do jogo</h2>
        <ul>
          <li>Web: {game.permissions.web_allowed ? 'sim' : 'não'}</li>
          <li>Android: {game.permissions.android_allowed ? 'sim' : 'não'}</li>
          <li>iOS: {game.permissions.ios_allowed ? 'sim' : 'não'}</li>
          <li>Anúncios do provedor: {game.permissions.provider_managed_ads ? 'sim' : 'não'}</li>
          <li>Anúncios da plataforma: {game.permissions.platform_ads_allowed ? 'sim' : 'não'}</li>
          <li>Sem anúncios (Premium): {game.permissions.ad_free_allowed ? 'sim' : 'não'}</li>
          <li>Fonte: {game.permissions.source}</li>
          <li>Status: {game.permissions.approvalStatus}</li>
        </ul>
      </section>

      <section data-testid="detail-actions">
        <button data-testid="detail-play-button">Jogar agora</button>
      </section>
    </main>
  );
}
