import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { saveProject, deleteProject, CMSProject } from '@/lib/cms-store';

export async function PUT(req: Request, props: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await props.params;

  try {
    const body = await req.json();
    const updated: CMSProject = {
      id,
      title: body.title,
      subtitle: body.subtitle || '',
      tag: body.tag || '',
      category: body.category || 'modular',
      description: body.description || '',
      specs: Array.isArray(body.specs) ? body.specs : (body.specs ? body.specs.split('\n') : []),
      image: body.image || '',
      order: Number(body.order) || 0,
      isFeatured: Boolean(body.isFeatured ?? true),
    };

    const saved = await saveProject(updated);
    return NextResponse.json({ success: true, project: saved });
  } catch (err) {
    console.error('Error updating project:', err);
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(_req: Request, props: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await props.params;
  await deleteProject(id);
  return NextResponse.json({ success: true, deletedId: id });
}
