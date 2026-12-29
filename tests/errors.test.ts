/**
 * Testes de tratamento de erros: jogo sem URL, origem bloqueada, jogo não encontrado.
 */

import { describe, it, expect } from 'vitest';
import { validateIframeUrl } from '../src/lib/gameAdapter';
import { isOriginAllowed, addAllowedOrigin, getAllowedOrigins } from '../src/lib/allowlist';

beforeEach(() => {
  const list = getAllowedOrigins();
  while (list.length) {
    list.pop();
  }
});

describe('erros de player', () => {
  it('URL vazia retorna resultado inválido (não lança exceção)', () => {
    const result = validateIframeUrl('');
    expect(result.ok).toBe(false);
    expect(result.error).toBe('URL inválida.');
  });

  it('sem allowlist, nenhuma origem externa é permitida', () => {
    expect(isOriginAllowed('https://qualquer.com')).toBe(false);
  });

  it('origem adicionada passa a ser permitida', () => {
    addAllowedOrigin('https://jogo-teste.example.com');
    expect(isOriginAllowed('https://jogo-teste.example.com')).toBe(true);
  });
});
