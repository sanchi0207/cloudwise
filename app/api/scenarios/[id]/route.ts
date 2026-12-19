import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
export async function GET(_request:Request,{params}:{params:Promise<{id:string}>}) {
  const db=getDb(); if(!db) return NextResponse.json({error:'Database is not configured.'},{status:503});
  const {id}=await params; const {data,error}=await db.from('scenarios').select('*').eq('id',id).single();
  if(error||!data) return NextResponse.json({error:'Scenario not found.'},{status:404});
  return NextResponse.json(data);
}
