function Cards() {
  return (
    // Cards section
    <section className="px-8 pb-24 max-w-6xl mx-auto">

      {/* Grid layout */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="bg-sky-900/40 backdrop-blur-lg border border-sky-800 rounded-2xl p-6 hover:border-sky-400 transition">
          <h3 className="text-lg font-semibold text-sky-300">
            User Management
          </h3>
          <p className="mt-3 text-sm text-sky-200">
            Manage users, roles, and permissions easily.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-sky-900/40 backdrop-blur-lg border border-sky-800 rounded-2xl p-6 hover:border-sky-400 transition">
          <h3 className="text-lg font-semibold text-sky-300">
            Analytics Dashboard
          </h3>
          <p className="mt-3 text-sm text-sky-200">
            Track performance and growth in real time.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-sky-900/40 backdrop-blur-lg border border-sky-800 rounded-2xl p-6 hover:border-sky-400 transition">
          <h3 className="text-lg font-semibold text-sky-300">
            Secure Payments
          </h3>
          <p className="mt-3 text-sm text-sky-200">
            Handle subscriptions with secure billing.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Cards;
