/**
 * PlantPal AI - Frontend API Service Utility
 */

const BASE_URL = ''; // Proxied via Vite config to http://localhost:5000 in dev

export async function analyzePlant(imageFile) {
  const formData = new FormData();
  formData.append('image', imageFile);

  const response = await fetch(`${BASE_URL}/api/analyze`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to analyze image');
  }

  return response.json();
}

export async function fetchHistory() {
  const response = await fetch(`${BASE_URL}/api/history`);

  if (!response.ok) {
    throw new Error('Failed to fetch scan history');
  }

  return response.json();
}

export async function deleteHistoryItem(id) {
  const response = await fetch(`${BASE_URL}/api/history/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete history item');
  }

  return response.json();
}
