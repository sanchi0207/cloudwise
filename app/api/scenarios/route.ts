import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { estimate } from '@/lib/engine';
export async function GET() {
  const db=getDb(); if(!db) return NextResponse.json({error:'Database is not configured.'},{status:503});
  const {data,error}=await db.from('scenarios').select('id,name,created_at').order('created_at',{ascending:false});
  if(error) return NextResponse.json({error:error.message},{status:500});
  return NextResponse.json(data);
}
export async function POST(request:Request) {
  const db=getDb(); if(!db) return NextResponse.json({error:'Database is not configured.'},{status:503});
  try { const body=await request.json(); const result=estimate(body); const {data,error}=await db.from('scenarios').insert({name:result.workload.name,workload:result.workload,result}).select('id,name,created_at').single(); if(error) throw error; return NextResponse.json(data,{status:201}); }
  catch(e) { return NextResponse.json({error:e instanceof Error?e.message:'Could not save scenario.'},{status:400}); }
}
