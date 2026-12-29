/**
 * Testes da allowlist de origens para iframes de jogos.
 * Nenhum domínio arbitrário deve ser permitido.
 */

import { isOriginAllowed, addAllowedOrigin, getAllowedOrigins } from '../src/lib/allowlist';

describe('allowlist de origens', () => {
  const originalOrigins = getAllowedOrigins();

  afterEach(() => {
    // restaurar estado original entre testes
    while (originalOrigins.length) {
      originalOrigins.pop();
    }
  });

  it('deve rejeitar origem não listada', () => {
    expect(isOriginAllowed('https://evil.example.com')).toBe(false);
    expect(isOriginAllowed('https://arbitrario.com')).toBe(false);
  });

  it('deve permitir origem adicionada à allowlist', () => {
    addAllowedOrigin('https://jogo-demo.example.com');
    expect(isOriginAllowed('https://jogo-demo.example.com')).toBe(true);
  });

  it('não deve duplicar origens na allowlist', () => {
    const before = getAllowedOrigins().length;
    addAllowedOrigin('https://duplicar.example.com');
    addAllowedOrigin('https://duplicar.example.com');
    expect(getAllowedOrigins().length).toBe(before + 1);
  });

  it('deve retornar cópia da lista de origens', () => {
    const list = getAllowedOrigins();
    list.push('https://injetado.example.com');
    expect(isOriginAllowed('https://injetado.example.com')).toBe(false);
  });
});
