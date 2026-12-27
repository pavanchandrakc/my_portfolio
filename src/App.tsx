import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { Briefcase, Cpu, Layers, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DoorsShowcase from "@/components/DoorsShowcase";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export type StageTab = "about" | "skills" | "experience" | "projects";

const stageTabs: { id: StageTab; label: string; icon: typeof User }[] = [
  { id: "about", label: "About & Pass", icon: User },
  { id: "skills", label: "Tech Stack", icon: Cpu },
  { id: "experience", label: "Journey", icon: Briefcase },
  { id: "projects", label: "Projects", icon: Layers },
];

function LoadingScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080B14]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="relative"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E9E8F8] to-[#8DB9F0] flex items-center justify-center shadow-2xl shadow-[#8DB9F0]/30">
          <span className="text-2xl font-display font-black text-[#080B14]">P</span>
        </div>
      </motion.div>
      <motion.p
        className="mt-5 text-sm text-muted-foreground font-mono"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Loading portfolio...
      </motion.p>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<StageTab>("projects");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const navigateToStage = (tab: StageTab) => {
    setActiveTab(tab);
    setTimeout(() => {
      document.querySelector("#workspace")?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {!loading && (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
          >
            <motion.div
              className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#8DB9F0] via-[#E9E8F8] to-[#8DB9F0] origin-left z-[60]"
              style={{ scaleX }}
            />
            <Navbar
              activeTab={activeTab}
              onSelectTab={navigateToStage}
            />

            <main>
              <Hero onSelectTab={navigateToStage} />
              <DoorsShowcase onSelectTab={navigateToStage} />

              {/* Consolidated Interactive Studio Stage */}
              <section id="workspace" className="py-10 sm:py-16 px-4 relative">
                <div className="max-w-7xl mx-auto">
                  {/* Sticky-style Tab Switcher */}
                  <div className="flex justify-center mb-4">
                    <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-[#E9E8F8]/14 bg-[#0B1020]/90 backdrop-blur-xl p-1.5 shadow-[0_14px_40px_rgba(4,6,14,0.55)]">
                      {stageTabs.map(({ id, label, icon: Icon }) => {
                        const isActive = activeTab === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setActiveTab(id)}
                            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                              isActive
                                ? "bg-gradient-to-r from-[#E9E8F8] to-[#8DB9F0] text-[#080B14] font-bold shadow-[0_6px_20px_rgba(141,185,240,0.3)]"
                                : "text-[#E9E8F8]/70 hover:text-[#E9E8F8] hover:bg-[#E9E8F8]/[0.06]"
                            }`}
                          >
                            <Icon size={15} />
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Panel */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.25 }}
                    >
                      {activeTab === "about" && <About />}
                      {activeTab === "skills" && <Skills />}
                      {activeTab === "experience" && <Experience />}
                      {activeTab === "projects" && <Projects />}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </section>

              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
