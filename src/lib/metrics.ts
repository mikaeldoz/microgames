/**
 * Estrutura de métricas de produto sem fingerprinting.
 * Coleta mínima; eventos de teste claramente separados dos dados de produção.
 * Nenhum identificador de dispositivo ou usuário único.
 */

export type MetricEventName =
  | 'catalog_view'
  | 'game_detail_view'
  | 'game_start_attempt'
  | 'game_start_success'
  | 'game_load_error'
  | 'player_isolation_violation'
  | 'ad_slot_rendered'
  | 'checkout_created_test'
  | 'webhook_received_test'
  | 'entitlement_checked';

export interface MetricEvent {
  name: MetricEventName;
  value?: number;
  timestamp: string;
  anonymous: boolean;
  test: boolean;
}

export class MetricsCollector {
  private events: MetricEvent[] = [];
  private readonly maxEvents = 1000;

  record(event: Omit<MetricEvent, 'timestamp' | 'anonymous'>): void {
    if (this.events.length >= this.maxEvents) {
      this.events.shift();
    }
    this.events.push({
      ...event,
      timestamp: new Date().toISOString(),
      anonymous: true,
    });
  }

  getEvents(): MetricEvent[] {
    return [...this.events];
  }

  getTestEvents(): MetricEvent[] {
    return this.events.filter((e) => e.test);
  }

  getProductionEvents(): MetricEvent[] {
    return this.events.filter((e) => !e.test);
  }

  clear(): void {
    this.events = [];
  }
}

export const metrics = new MetricsCollector();
