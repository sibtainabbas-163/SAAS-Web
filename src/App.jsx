// React Router imports
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Components
import Navbar from "../src/assets/component/Navbar";
import Hero from "../src/assets/component/Hero";
import Cards from "../src/assets/component/Cards";

function App() {
  return (
    // Main background wrapper
    <div className="bg-sky-950 min-h-screen text-white">

      {/* Router must wrap everything */}
      <Router>

        {/* Simple navigation links */}
        <div className="flex gap-6 p-4 text-sky-300">
          <Link to="/" className="hover:text-white">Home</Link>
          <Link to="/hero" className="hover:text-white">Hero</Link>
          <Link to="/cards" className="hover:text-white">Cards</Link>
        </div>

        {/* Navbar stays on all pages */}
        <Navbar />

        {/* Routes decide which component shows */}
        <Routes>

          {/* Home page */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Cards />
              </>
            }
          />

          {/* Hero page */}
          <Route path="/hero" element={<Hero />} />

          {/* Cards page */}
          <Route path="/cards" element={<Cards />} />

        </Routes>

      </Router>

    </div>
  );
}

export default App;
