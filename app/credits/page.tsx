'use client';

import { useState } from 'react';

const creditPacks = [
  { id: 1, credits: 5, price: 50, discount: '10% off' },
  { id: 2, credits: 10, price: 90, discount: '20% off' },
];

export default function Credits() {
  const [selectedPack, setSelectedPack] = useState<number | null>(null);

  const handleBuy = () => {
    // TODO: Process payment
    alert('Credits purchased!');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-6">Buy Credits</h1>
        <div className="space-y-4">
          {creditPacks.map((pack) => (
            <div key={pack.id} className="border p-4 rounded">
              <input
                type="radio"
                name="pack"
                value={pack.id}
                onChange={() => setSelectedPack(pack.id)}
                className="mr-3"
              />
              <span>{pack.credits} Credits - ${pack.price} ({pack.discount})</span>
            </div>
          ))}
        </div>
        <button
          onClick={handleBuy}
          disabled={!selectedPack}
          className="w-full mt-6 bg-indigo-600 text-white py-2 px-4 rounded disabled:bg-gray-400"
        >
          Buy Credits
        </button>
      </div>
    </div>
  );
}