// BASE — idempotency guard
const seen = new Set<string>();
export async function processWebhook(event: { id: string; data: { customerId: string; amount: number } }): Promise<void> {
  if (seen.has(event.id)) return;
  await charge(event.data.customerId, event.data.amount);
  seen.add(event.id);
}
async function charge(customerId: string, amount: number): Promise<void> {}
