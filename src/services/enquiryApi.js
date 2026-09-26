// ---------------------------------------------------------------
// Enquiry submission. When your backend is ready, set
// VITE_ENQUIRY_API_URL in a .env file and this will POST the form as JSON.
// Without it, a demo handler simulates a successful submission.
// ---------------------------------------------------------------

const API_URL = import.meta.env.VITE_ENQUIRY_API_URL;

export async function submitEnquiry(payload) {
  if (API_URL) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error('The server could not accept your enquiry. Please try again or call us.');
    }
    return res.json().catch(() => ({ ok: true }));
  }

  // Demo mode: simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1200));
  if (import.meta.env.DEV) {
    console.info('[Senela Digital] Enquiry (demo mode):', payload);
  }
  return { ok: true };
}
