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
    const updatedMember: CMSTeamMember = {
      id,
      name: body.name,
      roleTitle: body.roleTitle,
      department: body.department,
      badge: body.badge,
      image: body.image,
      bio: body.bio,
      malayalamBio: body.malayalamBio,
      philosophy: body.philosophy,
      motto: body.motto,
      credentials: Array.isArray(body.credentials) ? body.credentials : (body.credentials ? body.credentials.split('\n') : []),
      order: Number(body.order) || 0,
      isHidden: Boolean(body.isHidden),
      category: body.category || 'LEADERSHIP',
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
