import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getAboutData, saveAboutData } from '@/lib/cms-store';

export async function GET() {
  const about = await getAboutData();
  return NextResponse.json({ about });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const updated = await saveAboutData(body);
    return NextResponse.json({ success: true, about: updated });
  } catch (err) {
    console.error('Error saving about section:', err);
    return NextResponse.json({ error: 'Failed to update about section' }, { status: 500 });
  }
}
