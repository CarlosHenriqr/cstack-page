export interface Session {
  lang: 'en' | 'pt-BR';
  question: string;
  intro: string;
  steps: { verb: string; target: string }[];
  finding: string;
  evidenceLabel: string;
  evidence: { source: string; note: string }[];
  unchecked: string;
}

export const english: Session = {
  lang: 'en',
  question: 'Why do some customers get the order email twice?',
  intro: 'Read-only investigation. I will not change any files.',
  steps: [
    { verb: 'search', target: '"sendOrderEmail" in src/' },
    { verb: 'read', target: 'src/queue/worker.ts' },
    { verb: 'read', target: 'src/mail/orderEmail.ts' },
    { verb: 'run', target: 'grep "order-email" logs/worker.log' },
  ],
  finding:
    'The worker gives up after 30 s and queues the job again. When the mail provider is slow, the first email has already gone out by then.',
  evidenceLabel: 'Evidence',
  evidence: [
    { source: 'src/queue/worker.ts:52', note: 'timeout: 30_000, attempts: 3' },
    { source: 'src/mail/orderEmail.ts:29', note: 'no idempotency key on send' },
    { source: 'logs/worker.log:1204', note: 'timeout, then a second send' },
  ],
  unchecked: "Not checked: the provider's own delivery log.",
};

export const portuguese: Session = {
  lang: 'pt-BR',
  question: 'Por que alguns clientes recebem o e-mail do pedido duas vezes?',
  intro: 'Investigação somente leitura. Não vou alterar nenhum arquivo.',
  steps: [
    { verb: 'busca', target: '"sendOrderEmail" in src/' },
    { verb: 'lê', target: 'src/queue/worker.ts' },
    { verb: 'lê', target: 'src/mail/orderEmail.ts' },
    { verb: 'roda', target: 'grep "order-email" logs/worker.log' },
  ],
  finding:
    'O worker desiste após 30 s e recoloca o job na fila. Quando o provedor de e-mail está lento, o primeiro e-mail já saiu.',
  evidenceLabel: 'Evidências',
  evidence: [
    { source: 'src/queue/worker.ts:52', note: 'timeout: 30_000, attempts: 3' },
    { source: 'src/mail/orderEmail.ts:29', note: 'envio sem chave de idempotência' },
    { source: 'logs/worker.log:1204', note: 'timeout e um segundo envio' },
  ],
  unchecked: 'Não verificado: o log de entrega do provedor.',
};
