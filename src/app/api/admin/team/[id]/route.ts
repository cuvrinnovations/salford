import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { saveTeamMember, deleteTeamMember, getTeamMembers, CMSTeamMember } from '@/lib/cms-store';

export async function PUT(req: Request, props: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await props.params;

  try {
    const body = await req.json();
    const existingList = await getTeamMembers(true);
    const current = existingList.find((m) => m.id === id);

    const updatedMember: CMSTeamMember = {
      id,
      name: body.name ?? current?.name ?? '',
      roleTitle: body.roleTitle ?? current?.roleTitle ?? '',
      department: body.department ?? current?.department ?? 'Salford Multi-State Housing and Construction Cooperative Society Limited',
      badge: body.badge ?? current?.badge ?? body.roleTitle ?? '',
      image: body.image ?? current?.image ?? '/assets/team_founder_bw.jpg',
      bio: body.bio ?? current?.bio ?? '',
      malayalamBio: body.malayalamBio ?? current?.malayalamBio,
      philosophy: body.philosophy ?? current?.philosophy,
      motto: body.motto ?? current?.motto,
      credentials: Array.isArray(body.credentials)
        ? body.credentials
        : typeof body.credentials === 'string' && body.credentials.trim()
        ? body.credentials.split('\n')
        : current?.credentials ?? [],
      order: body.order !== undefined ? Number(body.order) : (current?.order ?? 0),
      isHidden: body.isHidden !== undefined ? Boolean(body.isHidden) : Boolean(current?.isHidden),
      category: body.category || current?.category || 'LEADERSHIP',
    };

    const saved = await saveTeamMember(updatedMember);
    return NextResponse.json({ success: true, member: saved });
  } catch (err) {
    console.error('Error updating team member:', err);
    return NextResponse.json({ error: 'Failed to update member' }, { status: 500 });
  }
}

export async function DELETE(_req: Request, props: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await props.params;
  await deleteTeamMember(id);
  return NextResponse.json({ success: true, deletedId: id });
}
