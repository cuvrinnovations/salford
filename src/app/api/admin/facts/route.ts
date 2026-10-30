import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getFacts, saveFact, CMSFact } from '@/lib/cms-store';

export async function GET() {
  const facts = await getFacts();
  return NextResponse.json({ facts });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    if (Array.isArray(body.facts)) {
      for (const f of body.facts) {
        await saveFact({
          id: f.id,
          number: f.number,
          title: f.title,
          order: Number(f.order) || 0,
          isPrimary: Boolean(f.isPrimary),
        });
      }
      return NextResponse.json({ success: true });
    }

    const singleFact: CMSFact = {
      id: body.id,
      number: body.number,
      title: body.title,
      order: Number(body.order) || 0,
      isPrimary: Boolean(body.isPrimary),
    };
    const saved = await saveFact(singleFact);
    return NextResponse.json({ success: true, fact: saved });
  } catch (err) {
    console.error('Error saving facts:', err);
    return NextResponse.json({ error: 'Failed to update facts' }, { status: 500 });
  }
}
