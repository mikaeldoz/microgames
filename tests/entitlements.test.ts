/**
 * Testes do serviço de entitlement único (Premium).
 * O frontend nunca define sozinho que o usuário é Premium.
 */

import { describe, it, expect } from 'vitest';
import { checkPremiumEntitlement, applyWebhookEvent } from '../src/lib/entitlements';
import type { Entitlement } from '../src/types';

const baseEntitlement: Entitlement = {
  userId: 'user-1',
  right: 'premium',
  origin: 'web_stripe',
  validFrom: '2026-01-01T00:00:00Z',
  status: 'active',
  providerSubscriptionId: 'sub_123',
};

describe('checkPremiumEntitlement', () => {
  it('retorna premium ativo quando entitlement está ativo e não expirado', () => {
    const ents = [{ ...baseEntitlement, validUntil: '2099-01-01T00:00:00Z' }];
    const result = checkPremiumEntitlement('user-1', ents);
    expect(result.hasPremium).toBe(true);
    expect(result.reason).toBe('active_subscription');
  });

  it('retorna false quando não há entitlement', () => {
    const result = checkPremiumEntitlement('user-1', []);
    expect(result.hasPremium).toBe(false);
    expect(result.reason).toBe('no_active_entitlement');
  });

  it('retorna false quando entitlement expirou', () => {
    const ents = [{ ...baseEntitlement, validUntil: '2020-01-01T00:00:00Z', status: 'active' }];
    const result = checkPremiumEntitlement('user-1', ents);
    expect(result.hasPremium).toBe(false);
  });

  it('retorna true em período de graça', () => {
    const ents = [{ ...baseEntitlement, status: 'grace', validUntil: '2099-01-01T00:00:00Z' }];
    const result = checkPremiumEntitlement('user-1', ents);
    expect(result.hasPremium).toBe(true);
    expect(result.reason).toBe('grace_period');
  });

  it('não confunde entitlements de outros usuários', () => {
    const ents = [{ ...baseEntitlement, userId: 'outro', validUntil: '2099-01-01T00:00:00Z' }];
    const result = checkPremiumEntitlement('user-1', ents);
    expect(result.hasPremium).toBe(false);
  });
});

describe('applyWebhookEvent', () => {
  it('adiciona novo entitlement a partir de evento', () => {
    const ents: Entitlement[] = [];
    const processed = new Set<string>();
    const { entitlements } = applyWebhookEvent(
      ents,
      { type: 'customer.subscription.created', userId: 'user-1', subscriptionId: 'sub_1', status: 'active', validUntil: '2099-01-01T00:00:00Z' },
      processed,
      'evt_1'
    );
    expect(entitlements.length).toBe(1);
    expect(entitlements[0].status).toBe('active');
    expect(processed.has('evt_1')).toBe(true);
  });

  it('é idempotente: mesmo eventId não processa duas vezes', () => {
    const ents: Entitlement[] = [];
    const processed = new Set<string>();
    let result = applyWebhookEvent(
      ents,
      { type: 'customer.subscription.created', userId: 'user-1', subscriptionId: 'sub_1', status: 'active', validUntil: '2099-01-01T00:00:00Z' },
      processed,
      'evt_dup'
    );
    result = applyWebhookEvent(
      result.entitlements,
      { type: 'customer.subscription.updated', userId: 'user-1', subscriptionId: 'sub_1', status: 'canceled', validUntil: undefined },
      processed,
      'evt_dup'
    );
    expect(result.entitlements.length).toBe(1);
    expect(result.entitlements[0].status).toBe('active');
  });

  it('atualiza entitlement existente quando eventId difere', () => {
    const ents: Entitlement[] = [];
    const processed = new Set<string>();
    applyWebhookEvent(
      ents,
      { type: 'customer.subscription.created', userId: 'user-1', subscriptionId: 'sub_1', status: 'active', validUntil: '2099-01-01T00:00:00Z' },
      processed,
      'evt_a'
    );
    const { entitlements } = applyWebhookEvent(
      ents,
      { type: 'customer.subscription.updated', userId: 'user-1', subscriptionId: 'sub_1', status: 'canceled', validUntil: undefined },
      processed,
      'evt_b'
    );
    expect(entitlements.length).toBe(1);
    expect(entitlements[0].status).toBe('canceled');
  });
});
