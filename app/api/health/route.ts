import { NextResponse } from 'next/server';
export async function GET(){ return NextResponse.json({ok:true,service:'bill-box',storage:'configure Prisma and Cloudinary/Supabase to enable persistence'}); }
