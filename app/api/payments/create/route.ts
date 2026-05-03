import { NextResponse } from 'next/server';
import { createTransaction } from '@/lib/supabase-utils';
import { createPaymentSession, PaymentProvider, PackSize, getPackConfig } from '@/lib/payments';

export async function POST(request: Request) {
  const body = await request.json();
  const provider = body.provider as PaymentProvider;
  const pack = body.pack as PackSize;
  const userId = body.userId as string;

  if (!userId || !provider || !pack) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const packConfig = getPackConfig(pack);
  if (!packConfig) {
    return NextResponse.json({ error: 'Invalid pack selection' }, { status: 400 });
  }

  const transaction = await createTransaction(
    userId,
    provider === 'mercadopago' ? 'MERCADOPAGO' : 'PAYPAL',
    pack,
    provider === 'mercadopago' ? packConfig.amountUYU : packConfig.amountUSD,
    provider === 'mercadopago' ? 'UYU' : 'USD',
    packConfig.credits
  );

  if (!transaction) {
    return NextResponse.json({ error: 'Failed to create transaction' }, { status: 500 });
  }

  const paymentSession = await createPaymentSession({
    provider,
    pack,
    transactionId: transaction.id,
  });

  return NextResponse.json({ transaction, paymentSession });
}
