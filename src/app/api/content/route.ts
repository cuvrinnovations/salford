import { NextResponse } from 'next/server';
import { getTeamMembers, getProjects, getFacts } from '@/lib/cms-store';

export async function GET() {
  try {
    const [team, projects, facts] = await Promise.all([
      getTeamMembers(false), // only visible members
      getProjects(),
      getFacts(),
    ]);

    return NextResponse.json({
      success: true,
      team,
      projects,
      facts,
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    });
  } catch (error) {
    console.error('Error fetching public content:', error);
    return NextResponse.json({ error: 'Failed to load content' }, { status: 500 });
  }
}
