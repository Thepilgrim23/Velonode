import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';

const withdrawSchema = z.object({
  userId: z.string().uuid(),
  amount: z.number().positive(),
  currency: z.enum(['USD', 'USDC', 'USDT', 'ETH']),
  destination: z.string().min(10)
});

export async function POST(request: Request) {
  const body = await request.json();
  const parseResult = withdrawSchema.safeParse(body);

  if (!parseResult.success) {
    return NextResponse.json({ error: 'Invalid withdraw request' }, { status: 400 });
  }

  const withdraw = await prisma.withdrawal.create({
    data: {
      userId: parseResult.data.userId,
      amount: parseResult.data.amount,
      currency: parseResult.data.currency,
      destination: parseResult.data.destination,
      status: 'PENDING'
    }
  });

  return NextResponse.json({ status: 'queued', withdrawId: withdraw.id });
}
