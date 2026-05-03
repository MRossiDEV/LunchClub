'use client';

import { useState } from 'react';

const menuItems = [
  { id: 1, name: 'Grilled Chicken Salad', price: 12 },
  { id: 2, name: 'Beef Burger', price: 15 },
];

const timeSlots = ['12:00', '12:30', '13:00', '13:30'];

export default function Menu() {
  const [selectedMeal, setSelectedMeal] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>('');

  const handleOrder = () => {
    // TODO: Place order, deduct credit
    alert('Order placed!');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-6">Today&apos;s Menu</h1>
        <div className="space-y-4">
          {menuItems.map((item) => (
            <div key={item.id} className="flex items-center">
              <input
                type="radio"
                name="meal"
                value={item.id}
                onChange={() => setSelectedMeal(item.id)}
                className="mr-3"
              />
              <label className="flex-1">{item.name} - ${item.price}</label>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Pickup Time</h2>
          <select
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          >
            <option value="">Select time</option>
            {timeSlots.map((time) => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
        </div>
        <button
          onClick={handleOrder}
          disabled={!selectedMeal || !selectedTime}
          className="w-full mt-6 bg-indigo-600 text-white py-2 px-4 rounded disabled:bg-gray-400"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}