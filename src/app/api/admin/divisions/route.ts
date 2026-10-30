import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getDivisions, saveDivision, deleteDivision, CMSDivision } from '@/lib/cms-store';

export async function GET() {
  const divisions = await getDivisions();
  return NextResponse.json({ divisions });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const newDivision: CMSDivision = {
      id: body.id || `div-${Date.now()}`,
      title: body.title,
      subtitle: body.subtitle || '',
      description: body.description || '',
      image: body.image || '/assets/ev_charging_hub.jpg',
      linkText: body.linkText || 'Explore Infrastructure',
      linkHref: body.linkHref || '#works',
      order: Number(body.order) || 99,
    };

    const saved = await saveDivision(newDivision);
    return NextResponse.json({ success: true, division: saved });
  } catch (err) {
    console.error('Error saving division:', err);
    return NextResponse.json({ error: 'Failed to save division' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing division ID' }, { status: 400 });

    await deleteDivision(id);
    return NextResponse.json({ success: true, deletedId: id });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to delete division' }, { status: 500 });
  }
}
