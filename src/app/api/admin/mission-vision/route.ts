import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getMissionVisionData, saveMissionVisionData } from '@/lib/cms-store';

export async function GET() {
  const missionVision = await getMissionVisionData();
  return NextResponse.json({ missionVision });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const updated = await saveMissionVisionData(body);
    return NextResponse.json({ success: true, missionVision: updated });
  } catch (err) {
    console.error('Error saving mission & vision:', err);
    return NextResponse.json({ error: 'Failed to update mission & vision' }, { status: 500 });
  }
}
