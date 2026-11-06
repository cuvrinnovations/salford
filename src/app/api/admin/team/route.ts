import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getTeamMembers, saveTeamMember, CMSTeamMember } from '@/lib/cms-store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const members = await getTeamMembers(true);
  return NextResponse.json(
    { members },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      },
    }
  );
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const newMember: CMSTeamMember = {
      id: body.id || `team-${Date.now()}`,
      name: body.name,
      roleTitle: body.roleTitle,
      department: body.department || 'Salford Multi-State Housing and Construction Cooperative Society Limited',
      badge: body.badge || body.roleTitle,
      image: body.image || '/assets/team_founder_bw.jpg',
      bio: body.bio || '',
      malayalamBio: body.malayalamBio || '',
      philosophy: body.philosophy || '',
      motto: body.motto || '',
      credentials: Array.isArray(body.credentials) ? body.credentials : (body.credentials ? body.credentials.split('\n') : []),
      order: Number(body.order) || 99,
      isHidden: Boolean(body.isHidden),
      category: body.category || 'LEADERSHIP',
    };

    const saved = await saveTeamMember(newMember);
    return NextResponse.json({ success: true, member: saved });
  } catch (err) {
    console.error('Error creating team member:', err);
    return NextResponse.json({ error: 'Failed to save team member' }, { status: 500 });
  }
}
