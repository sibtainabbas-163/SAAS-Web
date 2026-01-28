function Navbar() {
  return (
    // Navbar container
    <nav className="flex items-center justify-between px-8 py-5 border-b border-sky-800">

      {/* Logo / App Name */}
      <h1 className="text-xl font-bold text-sky-400">
        SaaSFlow
      </h1>

      {/* Navigation Links */}
      <ul className="hidden md:flex gap-8 text-sm text-sky-200">
        <li className="hover:text-white cursor-pointer">Features</li>
        <li className="hover:text-white cursor-pointer">Pricing</li>
        <li className="hover:text-white cursor-pointer">Docs</li>
        <li className="hover:text-white cursor-pointer">Contact</li>
      </ul>

      {/* CTA Button */}
      <button className="bg-sky-500 hover:bg-sky-600 text-sm px-4 py-2 rounded-lg">
        Get Started
      </button>

    </nav>
  );
}

export default Navbar;
