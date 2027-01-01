import { NextResponse } from 'next/server';
import { PROFILE } from '@/data/portfolio';

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  inquiryType?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? '';
    const email = body.email?.trim() ?? '';
    const subject = body.subject?.trim() || body.inquiryType?.trim() || 'Portfolio Inquiry';
    const message = body.message?.trim() ?? '';

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your name (at least 2 characters).' },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (subject.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Please include a subject for your message.' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, error: 'Please write a message of at least 10 characters.' },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'HASEEB.AI Portfolio <onboarding@resend.dev>',
          to: [PROFILE.email],
          reply_to: email,
          subject: `[HASEEB.AI] ${subject} — from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        return NextResponse.json(
          { ok: false, error: `Email delivery failed: ${errText.slice(0, 120)}` },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: 'resend',
        message: 'Thank you — your message has been delivered to Muhammad Haseeb.',
      });
    }

    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (web3FormsKey) {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          subject: `[HASEEB.AI] ${subject}`,
          message,
        }),
      });

      if (w3Res.ok) {
        return NextResponse.json({
          ok: true,
          mode: 'web3forms',
          message: 'Thank you — your message has been sent successfully.',
        });
      }
    }

    console.info('[HASEEB.AI Contact Submission]', {
      name,
      email,
      subject,
      message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      mode: 'queued',
      message:
        'Your message was received by the API. Configure RESEND_API_KEY or WEB3FORMS_ACCESS_KEY in your environment for automatic email forwarding.',
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
