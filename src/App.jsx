import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import FeaturedMenu from "./components/FeaturedMenu";
import SignatureDishes from "./components/SignatureDishes";
import Drinks from "./components/Drinks";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Location from "./components/Location";
import Contact from "./components/Contact";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-body">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <FeaturedMenu />
        <SignatureDishes />
        <Drinks />
        <About />
        <Gallery />
        <Reviews />
        <Location />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
