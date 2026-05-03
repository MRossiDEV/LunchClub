import Link from "next/link";

const menu = [
  {
    name: "Roasted Chicken + Herb Potatoes",
    emoji: "🍗",
  },
  {
    name: "Beef Sandwich + Fresh Salad",
    emoji: "🥩",
  },
  {
    name: "3 Empanadas + Side",
    emoji: "🥟",
  },
];

export default function LunchClubLanding() {
  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* HERO */}
      <section className="px-6 py-16 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Skip the Line. Eat Better.
        </h1>
        <p className="text-lg md:text-xl mb-6 text-neutral-600">
          Your lunch, ready when you arrive. No waiting. No stress.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/onboarding"
            className="bg-black text-white px-6 py-3 rounded-2xl text-lg hover:opacity-90"
          >
            Join Lunch Club
          </Link>
          <Link
            href="/menu"
            className="border border-black px-6 py-3 rounded-2xl text-lg hover:bg-black hover:text-white"
          >
            View Today’s Menu
          </Link>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="px-6 py-12 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-6 text-center">
          <div>
            <h3 className="font-semibold text-lg">⏱️ Save Time</h3>
            <p className="text-sm text-neutral-600">
              Walk in, pick up, leave.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg">🔥 Guaranteed</h3>
            <p className="text-sm text-neutral-600">
              Your meal is reserved.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg">💸 Better Value</h3>
            <p className="text-sm text-neutral-600">
              Save up to 15%.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg">🥗 Fresh Daily</h3>
            <p className="text-sm text-neutral-600">
              Rotating homemade menu.
            </p>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section className="px-6 py-16 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Today’s Menu</h2>

        <div className="grid gap-4 mb-6">
          {menu.map((item, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-2xl shadow flex justify-between items-center"
            >
              <span className="text-lg">
                {item.emoji} {item.name}
              </span>
              <span className="text-sm text-neutral-500">
                Available
              </span>
            </div>
          ))}
        </div>

        <p className="text-sm text-neutral-600 mb-4">
          Pickup Slots: 12:00 – 13:30 | Orders close at 11:00 AM
        </p>

        <Link
          href="/dashboard"
          className="bg-black text-white px-6 py-3 rounded-2xl text-lg hover:opacity-90"
        >
          Open Your Dashboard
        </Link>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-2">
                1. Buy a Meal Pack
              </h3>
              <p className="text-sm text-neutral-600">
                Choose 5 or 10 meals upfront.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">
                2. Pick Your Meal
              </h3>
              <p className="text-sm text-neutral-600">
                Select daily in seconds.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">
                3. Skip the Line
              </h3>
              <p className="text-sm text-neutral-600">
                Grab your food instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          Choose Your Plan
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* 5 meals */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-2">
              5 Meals Pack
            </h3>
            <p className="text-neutral-600 mb-4">
              Perfect to start
            </p>

            <ul className="text-sm mb-6 space-y-2">
              <li>✔ Save 10%</li>
              <li>✔ Flexible usage</li>
              <li>✔ VIP pickup</li>
            </ul>

            <button className="w-full bg-black text-white py-3 rounded-xl">
              Start Now
            </button>
          </div>

          {/* 10 meals */}
          <div className="bg-black text-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-2">
              10 Meals Pack
            </h3>
            <p className="text-neutral-300 mb-4">
              Best value
            </p>

            <ul className="text-sm mb-6 space-y-2">
              <li>✔ Save 15%</li>
              <li>✔ Priority pickup</li>
              <li>✔ Faster service</li>
            </ul>

            <button className="w-full bg-white text-black py-3 rounded-xl">
              Get Best Deal
            </button>
          </div>
        </div>
      </section>

      {/* URGENCY */}
      <section className="px-6 py-12 bg-red-50 text-center">
        <h3 className="text-2xl font-semibold mb-2">
          Limited Daily Slots
        </h3>
        <p className="text-neutral-700 mb-4">
          We prepare a fixed number of meals. Once sold out, orders close.
        </p>

        <button className="bg-black text-white px-6 py-3 rounded-2xl">
          Secure Your Lunch
        </button>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-10 text-center text-sm text-neutral-500">
        <p>Lunch Club — Fast food. Done right.</p>
      </footer>
    </main>
  );
}