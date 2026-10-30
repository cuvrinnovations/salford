import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getImpacts, saveImpact, deleteImpact, CMSImpact } from '@/lib/cms-store';

export async function GET() {
  const impacts = await getImpacts();
  return NextResponse.json({ impacts });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const newImpact: CMSImpact = {
      id: body.id || `imp-${Date.now()}`,
      badge: body.badge || 'Social Impact',
      title: body.title,
      description: body.description || '',
      image: body.image || '/assets/campus_clean.jpg',
      order: Number(body.order) || 99,
    };

    const saved = await saveImpact(newImpact);
    return NextResponse.json({ success: true, impact: saved });
  } catch (err) {
    console.error('Error saving impact pillar:', err);
    return NextResponse.json({ error: 'Failed to save impact pillar' }, { status: 500 });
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
    if (!id) return NextResponse.json({ error: 'Missing impact ID' }, { status: 400 });

    await deleteImpact(id);
    return NextResponse.json({ success: true, deletedId: id });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to delete impact' }, { status: 500 });
  }
}
