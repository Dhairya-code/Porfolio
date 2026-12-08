export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwoxxF7qfirtWtvp6kcUulUHNDNtFPbeqJzjmSmtW-AUegWvImPcDEfvs6QWr9tQdEE/exec';
const DEFAULT_TOKEN = 'd9f3a7c2b6e14f1aa5c8e3f47b2d9a1c';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validate and normalize contact form inputs before sending an API request.
 */
export function validateContactForm(input: ContactFormData): {
  valid: boolean;
  errors: ContactFormErrors;
  sanitized: ContactFormData;
} {
  const name = (input.name ?? '').trim();
  const email = (input.email ?? '').trim();
  const subject = (input.subject ?? '').trim();
  const message = (input.message ?? '').trim();

  const errors: ContactFormErrors = {};

  if (name.length < 2 || name.length > 80) {
    errors.name = 'Enter your name (2–80 characters).';
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    errors.email = 'Enter a valid email address.';
  }

  if (subject.length < 3 || subject.length > 140) {
    errors.subject = 'Enter a subject (3–140 characters).';
  }

  if (message.length < 10 || message.length > 2000) {
    errors.message = 'Message must be between 10 and 2000 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, subject, message },
  };
}

/**
 * Submit validated contact form payload to the configured Apps Script / REST endpoint.
 */
export async function submitContactMessage(
  input: ContactFormData,
  endpoint = import.meta.env.VITE_CONTACT_API_URL || DEFAULT_APPS_SCRIPT_URL,
): Promise<{ ok: boolean }> {
  const { valid, errors, sanitized } = validateContactForm(input);
  if (!valid) {
    const firstError = Object.values(errors)[0] || 'Invalid contact form input.';
    throw new Error(firstError);
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...sanitized, token: DEFAULT_TOKEN }),
  });

  const data = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Failed to send message. Please try again.');
  }

  return { ok: true };
}
