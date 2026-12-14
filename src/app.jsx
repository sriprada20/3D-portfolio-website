import Navbar from "./components/Navbar";
import Hero from "./section/Hero";
import ShowcaseSection from "./section/ShowcaseSection";
import LogoShowcase from "./section/LogoShowcase";
import FeatureCards from "./section/FeatureCard";
import Experience from "./section/Experience";
import TechStack from "./section/TechStack";
import Testimonials from "./section/Testimonials";
import Contact from "./section/contact";
import Footer from "./section/Footer";


const App = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <ShowcaseSection />
      <LogoShowcase />
      <FeatureCards />
      <Experience />
      <TechStack />
      <Testimonials />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
