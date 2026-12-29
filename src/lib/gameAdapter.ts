/**
 * Adaptador de provedor de jogos.
 * Desacopla a aplicação de qualquer fornecedor específico.
 * GameMonetize é candidato para iframe/feed oficial; não baixamos, copiamos, hospedamos
 * nem modificamos arquivos de jogos de terceiros.
 */

import type { Game, GameProvider } from '../types';
import { isOriginAllowed } from './allowlist';

export interface GameProviderAdapter {
  provider: GameProvider;
  listGames(): Promise<Game[]>;
  getGameUrl(gameId: string): Promise<string>;
  isSupported(game: Game): boolean;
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
}

export const gameAdapterRegistry = new GameAdapterRegistry();

gameAdapterRegistry.register(new DemoGameAdapter());
gameAdapterRegistry.register(new GameMonetizeAdapter());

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
