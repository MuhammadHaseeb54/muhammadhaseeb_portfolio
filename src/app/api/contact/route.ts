import { NextResponse } from 'next/server';
import { PROFILE } from '@/data/portfolio';

interface ContactPayload {
  name?: string;
  email?: string;
  inquiryType?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? '';
    const email = body.email?.trim() ?? '';
    const inquiryType = body.inquiryType?.trim() || 'General Inquiry';
    const message = body.message?.trim() ?? '';

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your name.' },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, error: 'Please include a short message (at least 10 characters).' },
        { status: 400 }
      );
    }

    // Option 1: Deliver via Resend when RESEND_API_KEY is configured
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
          to: [PROFILE.email],
          reply_to: email,
          subject: `[HASEEB.AI · ${inquiryType}] Message from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nInquiry Type: ${inquiryType}\n\n${message}`,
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
        message: 'Message delivered directly to Muhammad Haseeb. Expect a reply within 24 hours.',
      });
    }

    // Option 2: Deliver via Web3Forms when WEB3FORMS_ACCESS_KEY is configured
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (web3FormsKey) {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          subject: `[HASEEB.AI · ${inquiryType}] New Portfolio Inquiry`,
          message,
        }),
      });

      if (w3Res.ok) {
        return NextResponse.json({
          ok: true,
          mode: 'web3forms',
          message: 'Message sent! Muhammad Haseeb will get back to you shortly.',
        });
      }
    }

    // Graceful fallback when no email provider env key is set yet
    console.info('[HASEEB.AI Contact Submission]', {
      name,
      email,
      inquiryType,
      message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      mode: 'queued',
      message:
        'Inquiry received! For instant email delivery in production, add RESEND_API_KEY or WEB3FORMS_ACCESS_KEY to Vercel env vars — or use the direct mail link below.',
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
