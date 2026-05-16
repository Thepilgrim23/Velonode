import { NextResponse } from 'next/server';
import { z } from 'zod';
import { sendNotificationEmail } from '@/lib/email';

const emailSchema = z.object({
  subject: z.string().min(4),
  recipient: z.string().email(),
  message: z.string().min(10),
  type: z.enum(['registration', 'wallet', 'fiat', 'withdrawal', 'security', 'admin'])
});

export async function POST(request: Request) {
  const body = await request.json();
  const parseResult = emailSchema.safeParse(body);

  if (!parseResult.success) {
    return NextResponse.json({ error: 'Invalid email payload' }, { status: 400 });
  }

  await sendNotificationEmail(parseResult.data);
  return NextResponse.json({ status: 'sent' });
}
