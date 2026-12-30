/**
 * Rota do catalogo — estrutura neutra, sem identidade visual.
 * Lista jogos próprios aprovados (hospedados por nós), jogos externos aprovados
 * (open source, hospedados por nós) e registros de demonstração (metadados fictícios,
 * sem URL de jogo).
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { demoGames, demoCategories } from '../data/demoCatalog';
import { ownGames, ownCategories } from '../data/ownCatalog';
import { getExternalGames } from '../data/externalCatalog';
import type { Game, GameCategory } from '../types';
import { metrics } from '../lib/metrics';

const externalCategories = [
  { key: 'arcade-reflex', label: 'Arcade & Reflex' },
  { key: 'satisfying-visual', label: 'Satisfying & Visual' },
  { key: 'physics-skill', label: 'Física & Habilidade' },
  { key: 'rhythm-music', label: 'Ritmo & Música' },
  { key: 'sort-color', label: 'Cor & Classificação' },
  { key: 'arcade-adventure', label: 'Arcade & Aventura' },
  { key: 'racing-movement', label: 'Corrida & Movimento' },
];

const baseCategories = [
  { key: 'all', label: 'Todos' },
  ...demoCategories,
  ...ownCategories.filter((c) => !demoCategories.some((d) => d.key === c.key)),
];
const baseKeys = new Set(baseCategories.map((c) => c.key));
const allCategories = [
  ...baseCategories,
  ...externalCategories.filter((c) => !baseKeys.has(c.key)),
];

export function Catalog() {
  const [category, setCategory] = useState<GameCategory | 'all'>('all');

  const allGames: Game[] = [...ownGames, ...getExternalGames(), ...demoGames];

  const filteredGames = category === 'all'
    ? allGames
    : allGames.filter((g) => g.category === category);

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
        {allCategories.map((c) => (
          <button
            key={c.key}
            data-testid={`category-${c.key}`}
            onClick={() => handleCategoryChange(c.key as GameCategory | 'all')}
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
              <p data-testid={`game-status-${game.id}`}>
                Status: {game.permissions.approvalStatus}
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
