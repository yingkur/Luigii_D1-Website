import { NextRequest, NextResponse } from 'next/server';
import { redeemUnit, getPhysicalUnitByPublicId } from '@/lib/store';
import crypto from 'crypto';

// In-memory rate limiting map for redemption endpoint (IP/client based)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60000 }); // 1 minute window
    return false;
  }

  if (entry.count >= 10) {
    return true; // Exceeded 10 redemption attempts per minute
  }

  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Too many redemption attempts. Please wait a moment before trying again.'
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { publicId, activationCode } = body;

    if (!publicId || typeof publicId !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Physical unit identifier is missing.' },
        { status: 400 }
      );
    }

    if (!activationCode || typeof activationCode !== 'string' || activationCode.trim().length < 6) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid activation code.' },
        { status: 400 }
      );
    }

    // Determine or generate session ID
    let sessionId = request.cookies.get('atlas_session_id')?.value;
    if (!sessionId) {
      sessionId = `sess_${crypto.randomBytes(16).toString('hex')}`;
    }

    // Attempt atomic server redemption
    const result = redeemUnit(publicId.trim(), activationCode.trim(), sessionId);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Redemption failed.' },
        { status: 400 }
      );
    }

    // Successful claim: set secure HttpOnly cookie
    const response = NextResponse.json({
      success: true,
      releaseId: result.releaseId,
      releaseSlug: result.releaseSlug,
      releaseTitle: result.releaseTitle,
      serialNumber: result.serialNumber,
      editionName: result.editionName,
      message: 'Physical copy redeemed successfully. Full album access granted.'
    });

    response.cookies.set('atlas_session_id', sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365, // 1 year
      path: '/'
    });

    return response;
  } catch (err) {
    return NextResponse.json(
      { success: false, error: 'An unexpected server error occurred during redemption.' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  // Public verification of a QR code destination (identifies the edition without revealing secrets)
  const { searchParams } = new URL(request.url);
  const publicId = searchParams.get('publicId');

  if (!publicId) {
    return NextResponse.json({ error: 'Public ID required' }, { status: 400 });
  }

  const unit = getPhysicalUnitByPublicId(publicId);
  if (!unit) {
    return NextResponse.json({ found: false, error: 'Unit not found' }, { status: 404 });
  }

  return NextResponse.json({
    found: true,
    serialNumber: unit.serialNumber,
    editionId: unit.editionId,
    status: unit.status,
    isAlreadyRedeemed: unit.status === 'redeemed'
  });
}
