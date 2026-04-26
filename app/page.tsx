import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProofBar from "./components/sections/ProofBar";
import Method from "./components/sections/Method";
import Results from "./components/sections/Results";
import About from "./components/sections/About";
import FAQ from "./components/sections/FAQ";
import FinalCTA from "./components/sections/FinalCTA";
import Footer from "./components/layout/Footer";

export default function Home() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <ProofBar />
      <Method />
      <Results />
      <About />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
