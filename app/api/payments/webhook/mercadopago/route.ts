import { NextResponse } from 'next/server';
import { updateTransactionStatus, getTransactionById, updateUserCredits } from '@/lib/supabase-utils';

export async function POST(request: Request) {
  const body = await request.json();
  const payment = body.data?.id || body['id'];

  if (!payment) {
    return NextResponse.json({ error: 'Missing Mercado Pago payment id' }, { status: 400 });
  }

  // TODO: verify signature using Mercado Pago webhook headers and API
  // TODO: fetch payment details from Mercado Pago and validate metadata

  const metadata = body.data?.metadata || {};
  const transactionId = metadata.transactionId;
  const status = body.type === 'payment' && body.data?.status === 'approved' ? 'COMPLETED' : 'FAILED';

  if (!transactionId) {
    return NextResponse.json({ error: 'Missing transaction metadata' }, { status: 400 });
  }

  const updatedTransaction = await updateTransactionStatus(
    transactionId,
    status === 'COMPLETED' ? 'COMPLETED' : 'FAILED',
    payment
  );

  if (status === 'COMPLETED' && updatedTransaction) {
    await updateUserCredits(updatedTransaction.userId, updatedTransaction.credits);
  }

  return NextResponse.json({ ok: true });
}
