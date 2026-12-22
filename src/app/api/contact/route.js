import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export const runtime = 'nodejs';

const EMAIL = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
const ERROR = 'The form could not send your message. You can email me directly instead.';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid contact form data.' }, { status: 400 });
  }

  const clean = (value) => typeof value === 'string' ? value.trim() : '';
  const name = clean(body?.name);
  const email = clean(body?.email);
  const message = clean(body?.message);

  if (!name || name.length > 100 || /[\r\n]/.test(name) ||
      !message || message.length > 4000 || email.length > 254 || !EMAIL.test(email)) {
    return NextResponse.json({ error: 'Please enter a name, valid email address, and message of at most 4,000 characters.' }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio <onboarding@resend.dev>';
  const to = process.env.CONTACT_TO_EMAIL?.trim() || 'virendrasingh6011@gmail.com';

  if (!key) {
    console.error('Portfolio contact: RESEND_API_KEY is missing.');
    return NextResponse.json({ error: ERROR }, { status: 503 });
  }

  try {
    const { data, error } = await new Resend(key).emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: 'New message from your portfolio',
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error || !data?.id) {
      console.error('Portfolio contact: Resend did not accept the email.', {
        status: typeof error?.statusCode === 'number' ? error.statusCode : null,
      });
      return NextResponse.json({ error: ERROR }, { status: 502 });
    }
    return NextResponse.json({ accepted: true });
  } catch {
    console.error('Portfolio contact: Resend request failed.');
    return NextResponse.json({ error: ERROR }, { status: 502 });
  }
}
