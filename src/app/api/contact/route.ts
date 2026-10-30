import { NextResponse } from 'next/server';
import { createInquiry } from '@/lib/cms-store';

export async function POST(req: Request) {
  try {
    const { name, email, phone, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    const newInquiry = await createInquiry({
      name,
      email,
      phone: phone || '',
      message,
    });

    return NextResponse.json({
      success: true,
      message: 'Transmission received by Salford Cooperative Secretariat',
      id: newInquiry.id,
    });
  } catch (error) {
    console.error('Contact submission error:', error);
    return NextResponse.json({ error: 'Failed to record transmission' }, { status: 500 });
  }
}
