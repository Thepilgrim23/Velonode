import { NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'crypto';
import { z } from 'zod';

const webhookSchema = z.object({
  event: z.string(),
  payload: z.record(z.any())
});

export async function POST(request: Request) {
  const signature = request.headers.get('x-credo-signature') || '';
  const bodyText = await request.text();
  const secret = process.env.CREDO_WEBHOOK_SECRET || '';

  if (!secret) {
    return NextResponse.json({ error: 'Webhook secret missing' }, { status: 500 });
  }

  const computed = createHmac('sha256', secret).update(bodyText).digest('hex');
  const isValid = timingSafeEqual(Buffer.from(computed), Buffer.from(signature));

  if (!isValid) {
    return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 401 });
  }

  const payload = JSON.parse(bodyText);
  const parseResult = webhookSchema.safeParse(payload);

  if (!parseResult.success) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  // TODO: persist webhook payload to DB or trigger workflow automation
  return NextResponse.json({ status: 'received', event: parseResult.data.event });
}
