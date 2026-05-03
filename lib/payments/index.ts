import { createMercadoPagoPayment } from './mercadopago';
import { createPayPalPayment } from './paypal';

export type PaymentProvider = 'mercadopago' | 'paypal';
export type PackSize = 5 | 10;

interface PackConfig {
  credits: number;
  amountUYU: number;
  amountUSD: number;
  description: string;
}

const packConfig: Record<PackSize, PackConfig> = {
  5: { credits: 5, amountUYU: 500, amountUSD: 13, description: '5 meals pack' },
  10: { credits: 10, amountUYU: 900, amountUSD: 24, description: '10 meals pack' },
};

export async function createPaymentSession({
  provider,
  pack,
  transactionId,
}: {
  provider: PaymentProvider;
  pack: PackSize;
  transactionId: string;
}) {
  const packData = packConfig[pack];

  if (!packData) {
    throw new Error('Invalid pack size');
  }

  switch (provider) {
    case 'mercadopago':
      return createMercadoPagoPayment({
        transactionId,
        pack,
        amount: packData.amountUYU,
        currency: 'UYU',
        description: packData.description,
      });
    case 'paypal':
      return createPayPalPayment({
        transactionId,
        pack,
        amount: packData.amountUSD,
        currency: 'USD',
        description: packData.description,
      });
    default:
      throw new Error('Unsupported provider');
  }
}

export function getPackConfig(pack: PackSize) {
  return packConfig[pack];
}
