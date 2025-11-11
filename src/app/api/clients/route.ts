import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';
import { resend } from '@/lib/resend';

export async function POST(req: Request) {
  const { name, email, businessName } = await req.json();

  const { error } = await supabase
    .from('clients')
    .insert([{ name, email, business_name: businessName }]);

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  // Send Email (or simulate)
  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: email,
      subject: 'Welcome to Our Accounting Firm',
      html: `<p>Hi ${name}, welcome aboard! We’re excited to work with ${businessName}.</p>`
    });
  } catch (err) {
    console.error('Email error:', err);
  }

  return NextResponse.json({ success: true });
}
