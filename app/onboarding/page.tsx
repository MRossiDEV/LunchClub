'use client';

import { useState } from 'react';
import Link from 'next/link';

const packOptions = [
  { id: 1, title: '5 Meals Pack', description: '10% discount', credits: 5 },
  { id: 2, title: '10 Meals Pack', description: '15% discount', credits: 10 },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">Welcome</p>
            <h1 className="text-3xl font-bold mt-2">Get started with Lunch Club</h1>
          </div>
          <Link href="/" className="text-sm text-indigo-600 hover:underline">
            Back home
          </Link>
        </div>

        <div className="space-y-8">
          <div className="rounded-3xl border border-gray-200 bg-indigo-50 p-6">
            <p className="text-sm text-indigo-700">Step {step} of 3</p>
            <h2 className="text-2xl font-semibold mt-3">{step === 1 ? 'Sign in with your phone' : step === 2 ? 'Choose your meal pack' : 'Ready to order'}</h2>
            <p className="mt-2 text-sm text-gray-600">
              {step === 1
                ? 'We use phone login so you can skip long pickup lines and keep your account active.'
                : step === 2
                ? 'Select the right meal pack for your lunch routine.'
                : 'Your account is set up. Head to your dashboard to manage credits, orders, and pickup slots.'}
            </p>
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Phone number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 555 123 4567"
                className="w-full rounded-2xl border border-gray-300 p-4 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={() => setStep(2)}
                disabled={!phone}
                className="w-full rounded-2xl bg-black text-white py-3 text-base disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                {packOptions.map((pack) => (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => setSelectedPlan(pack.id)}
                    className={`rounded-3xl border p-6 text-left transition ${selectedPlan === pack.id ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white hover:border-indigo-300'}`}
                  >
                    <p className="font-semibold text-lg">{pack.title}</p>
                    <p className="mt-2 text-sm text-gray-600">{pack.description}</p>
                  </button>
                ))}
              </div>

              <div className="flex gap-4 flex-col sm:flex-row">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-full rounded-2xl border border-gray-300 px-4 py-3 text-sm"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  disabled={!selectedPlan}
                  className="w-full rounded-2xl bg-black text-white px-4 py-3 text-sm disabled:opacity-50"
                >
                  Save & Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="rounded-3xl border border-green-200 bg-green-50 p-6">
                <h3 className="text-xl font-semibold">Account ready</h3>
                <p className="mt-2 text-sm text-gray-600">
                  You have successfully joined Lunch Club. Your credits are active and you can place your first order now.
                </p>
              </div>

              <Link
                href="/dashboard"
                className="inline-flex w-full justify-center rounded-2xl bg-black px-4 py-3 text-sm font-semibold text-white"
              >
                Go to Dashboard
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
