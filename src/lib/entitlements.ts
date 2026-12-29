/**
 * Serviço de entitlement único (Premium).
 * O frontend nunca define sozinho que o usuário é Premium.
 * Estado calculado pelo backend a partir de eventos de webhook confirmados.
 */

import type { Entitlement } from '../types';

export interface EntitlementCheckResult {
  hasPremium: boolean;
  entitlement: Entitlement | null;
  reason: string;
}

export function checkPremiumEntitlement(
  userId: string,
  entitlements: Entitlement[]
): EntitlementCheckResult {
  const now = new Date();
  const active = entitlements.find(
    (e) =>
      e.userId === userId &&
      e.right === 'premium' &&
      e.status === 'active' &&
      (!e.validUntil || new Date(e.validUntil) > now)
  );

  if (active) {
    return { hasPremium: true, entitlement: active, reason: 'active_subscription' };
  }

  const grace = entitlements.find(
    (e) =>
      e.userId === userId &&
      e.right === 'premium' &&
      e.status === 'grace' &&
      (!e.validUntil || new Date(e.validUntil) > now)
  );

  if (grace) {
    return { hasPremium: true, entitlement: grace, reason: 'grace_period' };
  }

  return {
    hasPremium: false,
    entitlement: null,
    reason: 'no_active_entitlement',
  };
}

export function applyWebhookEvent(
  entitlements: Entitlement[],
  event: { type: string; userId: string; subscriptionId?: string; status: string; validUntil?: string },
  processedEventIds: Set<string>,
  eventId: string
): { entitlements: Entitlement[]; processedEventIds: Set<string> } {
  if (processedEventIds.has(eventId)) {
    return { entitlements, processedEventIds };
  }

  processedEventIds.add(eventId);

  const next = [...entitlements];
  const existingIndex = next.findIndex(
    (e) => e.userId === event.userId && e.providerSubscriptionId === event.subscriptionId
  );

  const entitlement: Entitlement = {
    userId: event.userId,
    right: 'premium',
    origin: 'web_stripe',
    validFrom: new Date().toISOString(),
    validUntil: event.validUntil,
    status: event.status as Entitlement['status'],
    providerSubscriptionId: event.subscriptionId,
  };

  if (existingIndex >= 0) {
    next[existingIndex] = entitlement;
  } else {
    next.push(entitlement);
  }

  return { entitlements: next, processedEventIds };
}
