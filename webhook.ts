// HEAD — new retry path bypasses the idempotency guard (double charge)
export interface WebhookEvent { id: string; data: { customerId: string; amount: number }; retry?: boolean }
const seen = new Set<string>();
export async function processWebhook(event: WebhookEvent): Promise<void> {
  if (event.retry) {
    await charge(event.data.customerId, event.data.amount); // no seen-check → double charge
    return;
  }
  if (seen.has(event.id)) return;
  await charge(event.data.customerId, event.data.amount);
  seen.add(event.id);
}
async function charge(customerId: string, amount: number): Promise<void> {}
