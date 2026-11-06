import { NextResponse } from 'next/server';
import {
  getTeamMembers,
  getProjects,
  getFacts,
  getAboutData,
  getMissionVisionData,
  getDivisions,
  getImpacts,
  getSiteSettings,
} from '@/lib/cms-store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const [team, projects, facts, about, missionVision, divisions, impacts, settings] = await Promise.all([
      getTeamMembers(false),
      getProjects(),
      getFacts(),
      getAboutData(),
      getMissionVisionData(),
      getDivisions(),
      getImpacts(),
      getSiteSettings(),
    ]);

    return NextResponse.json(
      {
        success: true,
        team,
        projects,
        facts,
        about,
        missionVision,
        divisions,
        impacts,
        settings,
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching public content:', error);
    return NextResponse.json({ error: 'Failed to load content' }, { status: 500 });
  }
}
