import AmbientMesh from "@/components/AmbientMesh";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Currently from "@/components/Currently";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f5f3ee]">
      <AmbientMesh />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Currently />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
