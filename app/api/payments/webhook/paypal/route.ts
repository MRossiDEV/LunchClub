import { NextResponse } from 'next/server';
import { updateTransactionStatus, getTransactionById, updateUserCredits } from '@/lib/supabase-utils';
import paypal from '@paypal/checkout-server-sdk';

const client = new paypal.core.PayPalHttpClient(
  new paypal.core.SandboxEnvironment(
    process.env.PAYPAL_CLIENT_ID || '',
    process.env.PAYPAL_CLIENT_SECRET || ''
  )
);

export async function POST(request: Request) {
  const body = await request.json();
  const orderId = body.resource?.id || body.resource?.order_id;

  if (!orderId) {
    return NextResponse.json({ error: 'Missing PayPal order id' }, { status: 400 });
  }

  const captureRequest = new paypal.orders.OrdersGetRequest(orderId);
  const captureResponse = await client.execute(captureRequest);
  const paypalStatus = captureResponse.result.status;

  const transactionId = captureResponse.result.purchase_units?.[0]?.reference_id || body.resource?.purchase_units?.[0]?.reference_id;
  const status = paypalStatus === 'COMPLETED' || paypalStatus === 'APPROVED' ? 'COMPLETED' : 'FAILED';

  if (!transactionId) {
    return NextResponse.json({ error: 'Missing transaction reference' }, { status: 400 });
  }

  const updatedTransaction = await updateTransactionStatus(
    transactionId,
    status === 'COMPLETED' ? 'COMPLETED' : 'FAILED',
    orderId
  );

  if (status === 'COMPLETED' && updatedTransaction) {
    await updateUserCredits(updatedTransaction.userId, updatedTransaction.credits);
  }

  return NextResponse.json({ ok: true });
}
