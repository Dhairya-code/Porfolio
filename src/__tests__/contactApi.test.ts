import { describe, it, expect, vi, afterEach } from 'vitest';
import { submitContactMessage, validateContactForm } from '@/services/contactApi';

describe('Contact Form Validation & Submission', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('accepts and trims valid contact payloads', () => {
    const res = validateContactForm({
      name: '  Dhairya Verma  ',
      email: '  test@example.com ',
      subject: ' Internship Role ',
      message: 'Hello, would love to discuss a frontend internship.',
    });

    expect(res.valid).toBe(true);
    expect(res.errors).toEqual({});
    expect(res.sanitized.name).toBe('Dhairya Verma');
    expect(res.sanitized.email).toBe('test@example.com');
  });

  it('rejects invalid name, email, subject, and short or oversized messages', () => {
    const res = validateContactForm({
      name: 'A',
      email: 'not-an-email',
      subject: 'Hi',
      message: 'Short',
    });

    expect(res.valid).toBe(false);
    expect(res.errors.name).toBeDefined();
    expect(res.errors.email).toBeDefined();
    expect(res.errors.subject).toBeDefined();
    expect(res.errors.message).toBeDefined();
  });

  it('posts validated payload and handles HTTP errors', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );

    const okResult = await submitContactMessage(
      {
        name: 'Recruiter',
        email: 'recruiter@company.com',
        subject: 'Frontend Role',
        message: 'We reviewed your portfolio and would like to connect.',
      },
      'https://example.com/contact',
    );
    expect(okResult).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ error: 'Rate limited' }), { status: 429 }),
    );

    await expect(
      submitContactMessage(
        {
          name: 'Recruiter',
          email: 'recruiter@company.com',
          subject: 'Frontend Role',
          message: 'We reviewed your portfolio and would like to connect.',
        },
        'https://example.com/contact',
      ),
    ).rejects.toThrow('Rate limited');
  });
});
