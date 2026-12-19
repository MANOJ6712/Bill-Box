import { NextResponse } from 'next/server';
export async function POST(){ if(!process.env.TELEGRAM_BOT_TOKEN) return NextResponse.json({ok:false,message:'Telegram is not configured. Add TELEGRAM_BOT_TOKEN and verified chat ID server-side.'},{status:412}); return NextResponse.json({ok:true,message:'Queue the test message through your protected notification service.'}); }
