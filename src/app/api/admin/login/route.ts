import { NextResponse } from 'next/server';
import { signAdminToken, AUTH_COOKIE_NAME, verifyPassword, hashPassword } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { hasDatabaseUrl } from '@/lib/cms-store';

const DEFAULT_ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@salfordcooperative.com';
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Salford@2026!';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    let isValid = false;
    let adminName = 'Salford Administrator';
    let adminId = 'admin-01';

    // Check database if connected
    if (hasDatabaseUrl()) {
      try {
        const user = await prisma.adminUser.findUnique({
          where: { email: email.toLowerCase() },
        });

        if (user) {
          isValid = await verifyPassword(password, user.password);
          if (isValid) {
            adminName = user.name;
            adminId = user.id;
          }
        }
      } catch (err) {
        console.warn('Prisma auth error, falling back to master env:', err);
      }
    }

    // Fallback to master admin env / default credentials
    if (!isValid && email.toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase()) {
      if (password === DEFAULT_ADMIN_PASSWORD) {
        isValid = true;
      }
    }

    if (!isValid) {
      return NextResponse.json({ error: 'Invalid cooperative administrator credentials' }, { status: 401 });
    }

    // Generate signed token
    const token = await signAdminToken({
      id: adminId,
      email: email.toLowerCase(),
      name: adminName,
      role: 'ADMIN',
    });

    const response = NextResponse.json({
      success: true,
      user: { id: adminId, email: email.toLowerCase(), name: adminName },
    });

    // Set HTTP-only secure cookie
    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json({ error: 'Internal authentication error' }, { status: 500 });
  }
}
