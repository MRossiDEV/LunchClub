'use client';

import Link from 'next/link';

const recentOrders = [
  { id: 1, meal: 'Chicken Bowl', pickup: '12:30 PM', status: 'Confirmed' },
  { id: 2, meal: 'Beef Sandwich', pickup: '12:00 PM', status: 'Ready' },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-5xl mx-auto px-4">
        <div className="mb-8 rounded-3xl bg-white p-8 shadow-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">My Dashboard</p>
              <h1 className="mt-2 text-4xl font-bold">Welcome back, Sofia</h1>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center rounded-2xl bg-black px-6 py-3 text-sm font-semibold text-white"
            >
              Order Today
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Credits</p>
              <p className="mt-4 text-3xl font-semibold">8</p>
              <p className="mt-2 text-sm text-slate-600">Meals remaining</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Next pickup</p>
              <p className="mt-4 text-3xl font-semibold">12:30 PM</p>
              <p className="mt-2 text-sm text-slate-600">Today · Downtown Bakery</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Active plan</p>
              <p className="mt-4 text-3xl font-semibold">10 Meals</p>
              <p className="mt-2 text-sm text-slate-600">15% discount</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link href="/menu" className="block rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium hover:bg-slate-100">
                Choose today&apos;s meal
              </Link>
              <Link href="/credits" className="block rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium hover:bg-slate-100">
                Buy more credits
              </Link>
              <Link href="/onboarding" className="block rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium hover:bg-slate-100">
                Update account details
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-3xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold">Recent orders</h2>
                <p className="text-sm text-slate-500">Track status and pickup windows.</p>
              </div>
              <Link href="/menu" className="text-sm text-indigo-600 hover:underline">
                New order
              </Link>
            </div>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="font-semibold">{order.meal}</p>
                    <p className="text-sm text-slate-600">Pickup at {order.pickup}</p>
                  </div>
                  <span className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white">{order.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
