const WEBHOOK_URL = 'http://localhost:5678/webhook/rfp-manual-trigger';

export async function triggerPipeline() {
  const response = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ trigger: 'manual' }),
  });

  if (!response.ok) {
    throw new Error(`n8n webhook returned ${response.status}. Make sure n8n is running on port 5678.`);
  }

  return true;
}
