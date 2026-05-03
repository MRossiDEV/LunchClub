'use client';

const sampleOrders = [
  { id: 1, meal: 'Grilled Chicken Salad', time: '12:00', quantity: 2 },
  { id: 2, meal: 'Beef Burger', time: '12:30', quantity: 1 },
];

export default function Admin() {
  const menu = [
    { id: 1, name: 'Grilled Chicken Salad', price: 12 },
    { id: 2, name: 'Beef Burger', price: 15 },
  ];

  const handleAddMenuItem = () => {
    // TODO: Add menu item
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>
        
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Menu Management</h2>
          <button
            onClick={handleAddMenuItem}
            className="bg-green-600 text-white py-2 px-4 rounded"
          >
            Add Menu Item
          </button>
          <div className="mt-4 space-y-2">
            {menu.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span>{item.name} - ${item.price}</span>
                <button className="text-red-600">Edit</button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-4">Today&apos;s Orders</h2>
          <div className="space-y-2">
            {sampleOrders.map((order) => (
              <div key={order.id} className="border p-4 rounded">
                {order.meal} - {order.time} - Qty: {order.quantity}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}