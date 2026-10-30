import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getProjects, saveProject, CMSProject } from '@/lib/cms-store';

export async function GET() {
  const projects = await getProjects();
  return NextResponse.json({ projects });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const newProject: CMSProject = {
      id: body.id || `proj-${Date.now()}`,
      title: body.title,
      subtitle: body.subtitle || '',
      tag: body.tag || 'Project Initiative',
      category: body.category || 'modular',
      description: body.description || '',
      specs: Array.isArray(body.specs) ? body.specs : (body.specs ? body.specs.split('\n') : []),
      image: body.image || '/assets/salford_smart_modular_home.jpg',
      order: Number(body.order) || 99,
      isFeatured: Boolean(body.isFeatured ?? true),
    };

    const saved = await saveProject(newProject);
    return NextResponse.json({ success: true, project: saved });
  } catch (err) {
    console.error('Error creating project:', err);
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}
