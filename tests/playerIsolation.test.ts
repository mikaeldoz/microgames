/**
 * Testes de isolamento do player de jogos (iframe).
 * Validação de URL, sandbox e bloqueio de origens não permitidas.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { validateIframeUrl } from '../src/lib/gameAdapter';
import { addAllowedOrigin, getAllowedOrigins } from '../src/lib/allowlist';

beforeEach(() => {
  // limpar allowlist para cada teste
  const list = getAllowedOrigins();
  while (list.length) {
    list.pop();
  }
  addAllowedOrigin('https://jogo-seguro.example.com');
});

describe('validação de iframe do player', () => {
  it('deve aceitar URL na allowlist', () => {
    const result = validateIframeUrl('https://jogo-seguro.example.com/embed/123');
    expect(result.ok).toBe(true);
    expect(result.origin).toBe('https://jogo-seguro.example.com');
  });

  it('deve rejeitar URL fora da allowlist', () => {
    const result = validateIframeUrl('https://dominio-arbitrario.com/jogo');
    expect(result.ok).toBe(false);
    expect(result.error).toBe('Origem não está na allowlist.');
  });

  it('deve rejeitar URL inválida', () => {
    const result = validateIframeUrl('não-é-uma-url');
    expect(result.ok).toBe(false);
    expect(result.error).toBe('URL inválida.');
  });

  it('deve rejeitar iframe sem protocolo', () => {
    const result = validateIframeUrl('//evil.com/jogo');
    expect(result.ok).toBe(false);
  });
});
