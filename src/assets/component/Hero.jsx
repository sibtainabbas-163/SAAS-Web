function Hero() {
  return (
    // Hero section wrapper
    <section className="text-center px-6 py-24 max-w-5xl mx-auto">

      {/* Main heading */}
      <h2 className="text-4xl md:text-5xl font-bold leading-tight">
        Build & Scale Your{" "}
        <span className="text-sky-400">SaaS Product</span>
      </h2>

      {/* Subtitle / description */}
      <p className="mt-6 text-sky-200 max-w-2xl mx-auto">
        A powerful SaaS platform to manage users, analytics, and
        subscriptions — all in one place.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex justify-center gap-4">

        <button className="bg-sky-500 hover:bg-sky-600 px-6 py-3 rounded-lg font-medium">
          Start Free Trial
        </button>

        <button className="border border-sky-400 px-6 py-3 rounded-lg text-sky-300 hover:bg-sky-900">
          View Demo
        </button>

      </div>

    </section>
  );
}

export default Hero;
