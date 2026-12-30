/**
 * Testes do catalogo de jogos externos aprovados (137 jogos).
 * Verifica integridade, licencas, ausencia de referencias externas e isolamento.
 */

import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  getExternalGames,
  getExternalGameById,
  getExternalGamesCount,
} from '../src/data/externalCatalog';
import { validateIframeUrl } from '../src/lib/gameAdapter';
import { isOriginAllowed, addAllowedOrigin } from '../src/lib/allowlist';
import type { Game } from '../src/types';

const GAMES_DIR = path.resolve(__dirname, '../public/games');

const TEST_ORIGIN = window.location.origin;

beforeAll(() => {
  addAllowedOrigin(TEST_ORIGIN);
});

describe('catalogo de jogos externos (137 jogos)', () => {
  it('deve ter exatamente 137 jogos aprovados', () => {
    expect(getExternalGamesCount()).toBe(137);
  });

  it('todos os jogos devem ter status APPROVED', () => {
    for (const game of getExternalGames()) {
      expect(game.permissions.approvalStatus).toBe('APPROVED');
      expect(game.provider).toBe('external');
    }
  });

  it('cada jogo deve ter ID unico', () => {
    const games = getExternalGames();
    const ids = games.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('cada jogo deve ter arquivo index.html no diretorio public/games/<slug>/', () => {
    for (const game of getExternalGames()) {
      const slug = game.providerGameId;
      expect(slug).toBeDefined();
      const indexPath = path.join(GAMES_DIR, slug, 'index.html');
      expect(fs.existsSync(indexPath)).toBe(true);
    }
  });

  it('cada jogo deve ter LICENSE no diretorio', () => {
    for (const game of getExternalGames()) {
      const slug = game.providerGameId;
      const licensePath = path.join(GAMES_DIR, slug, 'LICENSE');
      expect(fs.existsSync(licensePath)).toBe(true);
    }
  });

  it('cada jogo deve ter manifest.json', () => {
    for (const game of getExternalGames()) {
      const slug = game.providerGameId;
      const manifestPath = path.join(GAMES_DIR, slug, 'manifest.json');
      expect(fs.existsSync(manifestPath)).toBe(true);
    }
  });

  it('cada jogo deve ter ORIGIN.md', () => {
    for (const game of getExternalGames()) {
      const slug = game.providerGameId;
      const originPath = path.join(GAMES_DIR, slug, 'ORIGIN.md');
      expect(fs.existsSync(originPath)).toBe(true);
    }
  });

  it('todos os jogos devem ter licenca MIT', () => {
    for (const game of getExternalGames()) {
      expect(game.permissions.source).toContain('MIT');
    }
  });

  it('todos os jogos devem permitir hospedagem propria, modificacao, comercial, publicidade e Premium', () => {
    for (const game of getExternalGames()) {
      expect(game.permissions.web_allowed).toBe(true);
      expect(game.permissions.ad_free_allowed).toBe(true);
      expect(game.permissions.platform_ads_allowed).toBe(true);
    }
  });

  it('cada jogo deve ter URL de iframe valida e na allowlist', () => {
    for (const game of getExternalGames()) {
      expect(game.assets.iframeUrl).toMatch(/^https?:\/\//);
      const parsed = new URL(game.assets.iframeUrl);
      expect(parsed.pathname).toContain('games/');
      expect(parsed.pathname).toContain('/index.html');
      const validation = validateIframeUrl(game.assets.iframeUrl);
      expect(validation.ok).toBe(true);
    }
  });

  it('o ExternalGameAdapter deve listar todos os jogos', async () => {
    const { ExternalGameAdapter } = await import('../src/lib/gameAdapter');
    const adapter = new ExternalGameAdapter();
    const games = await adapter.listGames();
    expect(games.length).toBe(137);
    expect(adapter.isSupported({ provider: 'external' } as any)).toBe(true);
    expect(adapter.isSupported({ provider: 'own' } as any)).toBe(false);
  });

  it('os direitos comerciais do ExternalGameAdapter devem permitir anuncios, Premium e app mobile', async () => {
    const { ExternalGameAdapter } = await import('../src/lib/gameAdapter');
    const adapter = new ExternalGameAdapter();
    const rights = adapter.commercialRights();
    expect(rights.ads).toBe(true);
    expect(rights.premium).toBe(true);
    expect(rights.mobileApp).toBe(true);
  });

  it('cada jogo HTML nao deve ter referencias a scripts externos (http:// ou https://)', () => {
    for (const game of getExternalGames()) {
      const slug = game.providerGameId;
      const htmlPath = path.join(GAMES_DIR, slug, 'index.html');
      const content = fs.readFileSync(htmlPath, 'utf-8');

      // Scripts externos
      const externalScripts = content.match(/<script[^>]+src=["'](https?:\/\/|\/\/)/g);
      expect(externalScripts).toBeNull();

      // CSS externo
      const externalCss = content.match(/<link[^>]+href=["'](https?:\/\/|\/\/)/g);
      expect(externalCss).toBeNull();

      // Iframes
      const iframes = content.match(/<iframe/g);
      expect(iframes).toBeNull();

      // Analytics/tracking
      expect(content).not.toMatch(/google-analytics|googletagmanager|gtag|fbq|doubleclick/i);

      // Fetch/XHR
      expect(content).not.toMatch(/\bfetch\b|\bXMLHttpRequest\b|\.ajax\b/);

      // Links externos para servicos de terceiros (exceto GitHub do autor, que eh apenas um link de credito)
      const thirdPartyLinks = content.match(/<a[^>]+href=["']https:\/\/saveone\.pro["']/g);
      expect(thirdPartyLinks).toBeNull();
    }
  });

  it('o getExternalGameById deve retornar o jogo correto', () => {
    const game = getExternalGameById('ext-2048');
    expect(game).toBeDefined();
    expect(game?.title).toBe('2048');
    expect(game?.category).toBe('puzzle');

    const notFound = getExternalGameById('ext-inexistente');
    expect(notFound).toBeUndefined();
  });

  it('categorias dos jogos devem ser validas', () => {
    const validCategories: string[] = [
      'satisfying', 'sort-puzzle', 'puzzle', 'physics', 'mini-simulation',
      'arcade-reflex', 'satisfying-visual', 'physics-skill', 'rhythm-music',
      'sort-color', 'arcade-adventure', 'racing-movement',
    ];
    for (const game of getExternalGames()) {
      expect(validCategories).toContain(game.category);
    }
  });

  it('todos os jogos devem suportar pelo menos toque ou mouse', () => {
    for (const game of getExternalGames()) {
      expect(game.controls.length).toBeGreaterThan(0);
      expect(game.controls).toContain('touch');
      expect(game.controls).toContain('mouse');
    }
  });
});
