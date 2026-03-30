import { NextResponse } from 'next/server';
import { getSMTPConfig, getSMTPTransporter } from '@/lib/smtp';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { to, subject, text } = body;

    if (!to || !subject || !text) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const smtp = getSMTPConfig();
    const transporter = getSMTPTransporter();

    const info = await transporter.sendMail({
      from: smtp.from,
      to,
      subject,
      text,
    });

    return NextResponse.json({ success: true, messageId: info.messageId });
  } catch (error: unknown) {
    console.error('Email sending error:', error);
    const message = error instanceof Error ? error.message : 'Failed to send email';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
