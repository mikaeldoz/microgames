/**
 * Adaptador de provedor de jogos.
 * Desacopla a aplicação de qualquer fornecedor específico.
 * GameMonetize é candidato para iframe/feed oficial; não baixamos, copiamos, hospedamos
 * nem modificamos arquivos de jogos de terceiros.
 */

import type { Game, GameProvider } from '../types';
import { isOriginAllowed, getAllowedOrigins } from './allowlist';
import { getGamesOrigin } from './gameOrigin';

export interface GameProviderAdapter {
  provider: GameProvider;
  listGames(): Promise<Game[]>;
  getGameUrl(gameId: string): Promise<string>;
  isSupported(game: Game): boolean;
  commercialRights(): {
    ads: boolean;
    premium: boolean;
    mobileApp: boolean;
  };
}

export class DemoGameAdapter implements GameProviderAdapter {
  provider = 'demo' as GameProvider;

  async listGames(): Promise<Game[]> {
    const { demoGames } = await import('../data/demoCatalog');
    return demoGames;
  }

  async getGameUrl(gameId: string): Promise<string> {
    const { demoGames } = await import('../data/demoCatalog');
    const game = demoGames.find((g) => g.id === gameId);
    if (!game || !game.assets.iframeUrl) {
      throw new Error(`Jogo não encontrado ou sem URL de iframe: ${gameId}`);
    }
    if (!isOriginAllowed(new URL(game.assets.iframeUrl).origin)) {
      throw new Error(`Origem não permitida na allowlist: ${game.assets.iframeUrl}`);
    }
    return game.assets.iframeUrl;
  }

  isSupported(game: Game): boolean {
    return game.provider === 'demo';
  }

  commercialRights() {
    return { ads: false, premium: false, mobileApp: false };
  }
}

export class GameMonetizeAdapter implements GameProviderAdapter {
  provider = 'gamemonetize' as GameProvider;

  async listGames(): Promise<Game[]> {
    return [];
  }

  async getGameUrl(_gameId: string): Promise<string> {
    throw new Error('GameMonetize não ativado: aguardar confirmação escrita do fornecedor.');
  }

  isSupported(game: Game): boolean {
    return game.provider === 'gamemonetize';
  }

  commercialRights() {
    return { ads: false, premium: false, mobileApp: false };
  }
}

export class OwnGameAdapter implements GameProviderAdapter {
  provider = 'own' as GameProvider;

  async listGames(): Promise<Game[]> {
    const { ownGames } = await import('../data/ownCatalog');
    return [...ownGames];
  }

  async getGameUrl(gameId: string): Promise<string> {
    const { getOwnGameById } = await import('../data/ownCatalog');
    const game = getOwnGameById(gameId);
    if (!game || !game.assets.iframeUrl) {
      throw new Error(`Jogo próprio não encontrado ou sem URL de iframe: ${gameId}`);
    }
    const url = game.assets.iframeUrl;
    if (!isOriginAllowed(new URL(url).origin)) {
      throw new Error(`Origem não permitida na allowlist: ${url}`);
    }
    return url;
  }

  isSupported(game: Game): boolean {
    return game.provider === 'own';
  }

  commercialRights() {
    return { ads: true, premium: true, mobileApp: false };
  }
}

export class ExternalGameAdapter implements GameProviderAdapter {
  provider = 'external' as GameProvider;

  async listGames(): Promise<Game[]> {
    const { getExternalGames } = await import('../data/externalCatalog');
    return getExternalGames();
  }

  async getGameUrl(gameId: string): Promise<string> {
    const { getExternalGameById } = await import('../data/externalCatalog');
    const game = getExternalGameById(gameId);
    if (!game || !game.assets.iframeUrl) {
      throw new Error(`Jogo externo não encontrado ou sem URL de iframe: ${gameId}`);
    }
    const url = game.assets.iframeUrl;
    if (!isOriginAllowed(new URL(url).origin)) {
      throw new Error(`Origem não permitida na allowlist: ${url}`);
    }
    return url;
  }

  isSupported(game: Game): boolean {
    return game.provider === 'external';
  }

  commercialRights() {
    return { ads: true, premium: true, mobileApp: true };
  }
}

/**
 * Resolve uma URL de iframe possivelmente relativa para absoluta,
 * usando a origem configurada dos jogos (VITE_GAMES_ORIGIN) ou, localmente,
 * a origem da aplicação. Usado para montar as URLs dos jogos próprios antes
 * da validação na allowlist.
 */
export function resolveIframeUrl(iframeUrl: string): string {
  try {
    const parsed = new URL(iframeUrl);
    return parsed.href;
  } catch {
    const origin = getGamesOrigin();
    if (!origin) {
      return iframeUrl;
    }
    return new URL(iframeUrl, origin).href;
  }
}

export class GameAdapterRegistry {
  private adapters: GameProviderAdapter[] = [];

  register(adapter: GameProviderAdapter): void {
    this.adapters.push(adapter);
  }

  getAdapterForProvider(provider: GameProvider): GameProviderAdapter | undefined {
    return this.adapters.find((a) => a.provider === provider);
  }

  getAdapterForGame(game: Game): GameProviderAdapter | undefined {
    return this.adapters.find((a) => a.isSupported(game));
  }

  listProviders(): GameProvider[] {
    return this.adapters.map((a) => a.provider);
  }

  /**
   * Retorna uma cópia das origens permitidas atualmente.
   */
  listAllowedOrigins(): string[] {
    return getAllowedOrigins();
  }
}

export const gameAdapterRegistry = new GameAdapterRegistry();

gameAdapterRegistry.register(new DemoGameAdapter());
gameAdapterRegistry.register(new GameMonetizeAdapter());
gameAdapterRegistry.register(new OwnGameAdapter());
gameAdapterRegistry.register(new ExternalGameAdapter());

export function validateIframeUrl(url: string): { ok: boolean; origin?: string; error?: string } {
  try {
    const parsed = new URL(url);
    if (!isOriginAllowed(parsed.origin)) {
      return { ok: false, origin: parsed.origin, error: 'Origem não está na allowlist.' };
    }
    return { ok: true, origin: parsed.origin };
  } catch {
    return { ok: false, error: 'URL inválida.' };
  }
}
