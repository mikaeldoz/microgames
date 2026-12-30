/**
 * Testes do OwnGameAdapter (jogos próprios hospedados) e resolveIframeUrl.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
  OwnGameAdapter,
  resolveIframeUrl,
  validateIframeUrl,
} from '../src/lib/gameAdapter';
import { addAllowedOrigin, getAllowedOrigins, isOriginAllowed } from '../src/lib/allowlist';

const ORIGIN = window.location.origin; // jsdom: http://localhost:3000

describe('resolveIframeUrl', () => {
  it('devolve URLs absolutas inalteradas', () => {
    expect(resolveIframeUrl('https://example.com/jogo')).toBe('https://example.com/jogo');
  });

  it('resolve caminhos relativos contra a origem dos jogos', () => {
    const resultado = resolveIframeUrl('game-catalog/2048/index.html');
    expect(resultado).toBe(`${ORIGIN}/game-catalog/2048/index.html`);
  });
});

describe('OwnGameAdapter', () => {
  const adapter = new OwnGameAdapter();

  beforeEach(() => {
    // garante a origem dos jogos permitida (addAllowedOrigin nao duplica)
    addAllowedOrigin(ORIGIN);
  });

  it('lista os jogos próprios', async () => {
    const games = await adapter.listGames();
    expect(games.length).toBe(2);
    expect(games.map((g) => g.id)).toEqual(['own-2048', 'own-fifteen-puzzle']);
  });

  it('isSupported reconhece apenas provider own', () => {
    expect(adapter.isSupported({ provider: 'own' } as any)).toBe(true);
    expect(adapter.isSupported({ provider: 'demo' } as any)).toBe(false);
    expect(adapter.isSupported({ provider: 'gamemonetize' } as any)).toBe(false);
  });

  it('getGameUrl resolve e valida na allowlist', async () => {
    const url = await adapter.getGameUrl('own-2048');
    expect(url).toBe(`${ORIGIN}/game-catalog/2048/index.html`);
    expect(validateIframeUrl(url).ok).toBe(true);
  });

  it('getGameUrl lança para jogo inexistente', async () => {
    await expect(adapter.getGameUrl('nao-existe')).rejects.toThrow(/não encontrado/);
  });

  it('commercialRights: permite anuncios e Premium, nao app mobile ainda', () => {
    const rights = adapter.commercialRights();
    expect(rights.ads).toBe(true);
    expect(rights.premium).toBe(true);
    expect(rights.mobileApp).toBe(false);
  });

  it('getAllowedOrigins devolve uma copia (nao afeta a lista interna)', () => {
    const lista = getAllowedOrigins();
    const before = lista.length;
    lista.push('https://injetado.example.com');
    expect(getAllowedOrigins().length).toBe(before);
    expect(isOriginAllowed('https://injetado.example.com')).toBe(false);
  });
});
