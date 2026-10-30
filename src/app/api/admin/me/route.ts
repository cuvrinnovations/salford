import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { isS3Configured } from '@/lib/s3';
import { hasDatabaseUrl } from '@/lib/cms-store';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({
    authenticated: true,
    user: session,
    infrastructure: {
      hasDatabaseUrl: hasDatabaseUrl(),
      isS3Configured: isS3Configured(),
    },
  });
}
