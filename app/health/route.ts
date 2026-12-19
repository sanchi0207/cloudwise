
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'CloudWise',
    roll_no: '2500320100990',
    problem: 2,
    commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || 'local'
  });
}
