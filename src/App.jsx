import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Resume from "./components/Resume.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Services from "./components/Services.jsx";
import Faq from "./components/Faq.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ScrollTopButton from "./components/ScrollTopButton.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Resume />
      <Portfolio />
      <Testimonials />
      <Services />
      <Faq />
      <Contact />
      <Footer />
      <ScrollTopButton />
    </>
  );
}
