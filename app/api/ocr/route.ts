import { NextResponse } from 'next/server';

/** Server-only OCR seam: authenticate, validate MIME/size, then call Google Vision or AWS Textract. */
export async function POST() {
  return NextResponse.json({ ok:false, code:'OCR_NOT_CONFIGURED', message:'Connect a server-side Google Vision or Textract adapter to enable live extraction.' }, { status:501 });
}
