/**
 * Rota do catálogo — estrutura neutra, sem identidade visual.
 * Lista os jogos do catálogo de demonstração (metadados fictícios).
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { demoGames, demoCategories } from '../data/demoCatalog';
import type { Game, GameCategory } from '../types';
import { metrics } from '../lib/metrics';

export function Catalog() {
  const [category, setCategory] = useState<GameCategory | 'all'>('all');

  const filteredGames = category === 'all'
    ? demoGames
    : demoGames.filter((g) => g.category === category);

  const handleCategoryChange = (key: GameCategory | 'all') => {
    setCategory(key);
    metrics.record({ name: 'catalog_view', test: true });
  };

  const handleGameClick = (_game: Game) => {
    metrics.record({ name: 'game_detail_view', value: 1, test: true });
  };

  return (
    <main data-testid="catalog">
      <section data-testid="catalog-categories">
        <button
          data-testid={`category-all`}
          onClick={() => handleCategoryChange('all')}
          aria-pressed={category === 'all'}
        >
          Todos
        </button>
        {demoCategories.map((c) => (
          <button
            key={c.key}
            data-testid={`category-${c.key}`}
            onClick={() => handleCategoryChange(c.key as GameCategory)}
            aria-pressed={category === c.key}
          >
            {c.label}
          </button>
        ))}
      </section>

      <section data-testid="catalog-list">
        {filteredGames.length === 0 ? (
          <p data-testid="catalog-empty">Nenhum jogo nesta categoria.</p>
        ) : (
          filteredGames.map((game) => (
            <article key={game.id} data-testid={`game-card-${game.id}`}>
              <h3 data-testid={`game-title-${game.id}`}>{game.title}</h3>
              <p data-testid={`game-desc-${game.id}`}>{game.description}</p>
              <p data-testid={`game-provider-${game.id}`}>
                Provedor: {game.provider}
              </p>
              <Link to={`/jogo/${game.id}`}>
                <button data-testid={`game-open-${game.id}`} onClick={() => handleGameClick(game)}>
                  Ver detalhes
                </button>
              </Link>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
