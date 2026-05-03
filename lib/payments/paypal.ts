import paypal from '@paypal/checkout-server-sdk';

const clientId = process.env.PAYPAL_CLIENT_ID || '';
const clientSecret = process.env.PAYPAL_CLIENT_SECRET || '';
const environment = new paypal.core.SandboxEnvironment(clientId, clientSecret);
const client = new paypal.core.PayPalHttpClient(environment);

export async function createPayPalPayment({
  transactionId,
  pack,
  amount,
  currency,
  description,
}: {
  transactionId: string;
  pack: number;
  amount: number;
  currency: string;
  description: string;
}) {
  const request = new paypal.orders.OrdersCreateRequest();
  request.prefer('return=representation');
  request.requestBody({
    intent: 'CAPTURE',
    purchase_units: [
      {
        reference_id: transactionId,
        amount: {
          currency_code: currency,
          value: amount.toFixed(2),
        },
        description: `${description} (${pack} meals)`,
      },
    ],
    application_context: {
      return_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/payment-success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/payment-failure`,
    },
  });

  const response = await client.execute(request);
  return {
    provider: 'paypal',
    orderId: response.result.id,
    approveUrl: response.result.links?.find((link: { rel: string; href?: string }) => link.rel === 'approve')?.href,
  };
}
