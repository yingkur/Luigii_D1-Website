import { NextRequest, NextResponse } from 'next/server';
import {
  createBatchWithUnits,
  getAllBatches,
  getAllPhysicalUnits,
  getAllReleases
} from '@/lib/store';

export async function GET(request: NextRequest) {
  // Check admin cookie or header
  const adminToken = request.cookies.get('atlas_admin_token')?.value;
  if (!adminToken) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const batches = getAllBatches();
  const units = getAllPhysicalUnits();
  const releases = getAllReleases();

  // Summary statistics
  const totalManufactured = units.length;
  const totalRedeemed = units.filter((u) => u.status === 'redeemed').length;
  const totalUnredeemed = units.filter((u) => u.status === 'unredeemed').length;
  const redemptionRate = totalManufactured > 0 ? Math.round((totalRedeemed / totalManufactured) * 100) : 0;

  return NextResponse.json({
    stats: {
      totalReleases: releases.length,
      totalManufactured,
      totalRedeemed,
      totalUnredeemed,
      redemptionRate
    },
    batches,
    units,
    releases
  });
}

export async function POST(request: NextRequest) {
  const adminToken = request.cookies.get('atlas_admin_token')?.value;
  if (!adminToken) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { editionId, releaseId, quantity, notes } = body;

    const count = parseInt(quantity, 10);
    if (!editionId || !releaseId || isNaN(count) || count < 1 || count > 500) {
      return NextResponse.json(
        { error: 'Valid edition, release, and quantity (1-500) required.' },
        { status: 400 }
      );
    }

    const { batch, generatedCredentials } = createBatchWithUnits(
      editionId,
      releaseId,
      count,
      notes || ''
    );

    return NextResponse.json({
      success: true,
      batch,
      generatedCredentials, // Revealed ONCE during batch generation for CSV export!
      message: `Successfully manufactured batch of ${count} physical units.`
    });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to create manufacturing batch.' },
      { status: 500 }
    );
  }
}
