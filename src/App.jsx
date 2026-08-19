import Disciplines from "./components/Disciplines.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Pricing from "./components/Pricing.jsx";
import StatsBand from "./components/StatsBand.jsx";

export default function App() {
  return (
    <div className="k-root">
      <a href="#contenido" className="k-skip">
        Ir al contenido
      </a>

      <Navbar />

      <main id="contenido">
        <Hero />
        <StatsBand />
        <Disciplines />
        <Pricing />
      </main>

      <Footer />
    </div>
  );
}
