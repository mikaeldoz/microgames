/**
 * Testes do catalogo proprio de jogos aprovados (hospedados por nos).
 */

import { describe, it, expect } from 'vitest';
import { getOwnGames, getOwnGameById } from '../src/data/ownCatalog';
import type { Game } from '../src/types';

describe('catalogo proprio (ownGames)', () => {
  it('retorna os dois jogos aprovados', () => {
    const games = getOwnGames();
    expect(games.length).toBe(2);
    expect(games.map((g) => g.id)).toEqual(['own-2048', 'own-fifteen-puzzle']);
  });

  it('cada jogo aprovado tem status de aprovacao "approved"', () => {
    for (const game of getOwnGames()) {
      expect(game.permissions.approvalStatus).toBe('approved');
      expect(game.permissions.web_allowed).toBe(true);
      expect(game.permissions.ad_free_allowed).toBe(true);
      expect(game.permissions.provider_managed_ads).toBe(false);
      expect(game.provider).toBe('own');
    }
  });

  it('getOwnGameById encontra jogo existente', () => {
    const game = getOwnGameById('own-2048');
    expect(game).toBeDefined();
    expect(game?.title).toBe('2048');
    expect(game?.category).toBe('puzzle');
    expect(getOwnGameById('inexistente')).toBeUndefined();
  });

  it('URL do iframe eh absoluta e aponta para a origem dos jogos', () => {
    const origin = window.location.origin;
    for (const game of getOwnGames()) {
      expect(game.assets.iframeUrl).toMatch(/^https?:\/\//);
      const parsed = new URL(game.assets.iframeUrl);
      expect(parsed.origin).toBe(origin);
      expect(parsed.pathname).toContain('game-catalog/');
    }
  });
});
