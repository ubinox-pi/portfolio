import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import About from "./components/About";
import Certifications from "./components/Certifications";
import Blog from "./components/Blog";
import Footer from "./components/Footer";
import SmoothScroll from "./components/ui/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <main id="main-content" className="pt-14 md:pt-16">
        <Hero />
        <Projects />
        <TechStack />
        <About />
        <Certifications />
        <Blog />
      </main>
      <Footer />
    </>
  );
}
