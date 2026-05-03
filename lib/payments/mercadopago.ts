import mercadopago from 'mercadopago';

// @ts-ignore - MercadoPago SDK has typing issues
mercadopago.configurations.setAccessToken(process.env.MERCADOPAGO_ACCESS_TOKEN || '');

export async function createMercadoPagoPayment({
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
  const preference = {
    items: [
      {
        title: description,
        quantity: 1,
        unit_price: amount,
        currency_id: currency,
      },
    ],
    metadata: {
      transactionId,
      pack,
    },
    back_urls: {
      success: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/payment-success`,
      failure: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/payment-failure`,
      pending: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/payment-pending`,
    },
    auto_return: 'approved',
  };

  const response = await mercadopago.preferences.create(preference);

  return {
    provider: 'mercadopago',
    init_point: response.body.init_point,
    preferenceId: response.body.id,
  };
}
