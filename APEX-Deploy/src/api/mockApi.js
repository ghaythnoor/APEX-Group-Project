const API_URL = "/api";

export async function sendContactMessage(message) {
  const response = await fetch(`${API_URL}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  });
  if (!response.ok) throw new Error('Could not submit the message.');
  return response.json();
}
