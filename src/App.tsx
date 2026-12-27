import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DoorsShowcase from "@/components/DoorsShowcase";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

function StackedCard({
  children,
  index,
  setCardRef,
}: {
  children: ReactNode;
  index: number;
  setCardRef: (index: number, element: HTMLDivElement | null) => void;
}) {
  return (
    <div
      ref={(element) => setCardRef(index - 1, element)}
      className={`sticky top-[5.5rem] mx-auto w-full max-w-7xl px-3 pb-4 sm:px-6 lg:px-8 ${
        index > 1 ? "-mt-2 sm:-mt-3 xl:-mt-4" : ""
      }`}
      style={{ zIndex: index, transformOrigin: "center center" }}
    >
      <div className="mx-auto flex min-h-[calc(100svh-8rem)] max-h-[calc(100svh-7rem)] max-w-[1220px] flex-col overflow-x-hidden overflow-y-auto rounded-[1.75rem] border border-white/12 bg-[#0B1020] shadow-[0_20px_50px_rgba(4,6,14,0.38)]">
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    let frame = 0;

    const updateCardStack = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewportHeight = window.innerHeight;
        const stickyTop = 88;

        cardRefs.current.forEach((card, index) => {
          if (!card) return;
          const nextCard = cardRefs.current[index + 1];

          if (!nextCard) {
            card.style.transform = "";
            return;
          }

          const nextTop = nextCard.getBoundingClientRect().top;
          const progress = Math.max(
            0,
            Math.min(1, (viewportHeight - nextTop) / (viewportHeight - stickyTop))
          );
          card.style.transform = `scale(${1 - 0.04 * progress})`;
        });
      });
    };

    updateCardStack();
    window.addEventListener("scroll", updateCardStack, { passive: true });
    window.addEventListener("resize", updateCardStack);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateCardStack);
      window.removeEventListener("resize", updateCardStack);
    };
  }, []);

  return (
    <>
      <Navbar />
      <main className="relative pb-6 pt-24 sm:pt-28">
        <StackedCard
          index={1}
          setCardRef={(i, element) => {
            cardRefs.current[i] = element;
          }}
        >
          <Hero />
        </StackedCard>
        <StackedCard
          index={2}
          setCardRef={(i, element) => {
            cardRefs.current[i] = element;
          }}
        >
          <DoorsShowcase />
        </StackedCard>
        <StackedCard
          index={3}
          setCardRef={(i, element) => {
            cardRefs.current[i] = element;
          }}
        >
          <About />
        </StackedCard>
        <StackedCard
          index={4}
          setCardRef={(i, element) => {
            cardRefs.current[i] = element;
          }}
        >
          <Skills />
        </StackedCard>
        <StackedCard
          index={5}
          setCardRef={(i, element) => {
            cardRefs.current[i] = element;
          }}
        >
          <Experience />
        </StackedCard>
        <StackedCard
          index={6}
          setCardRef={(i, element) => {
            cardRefs.current[i] = element;
          }}
        >
          <Projects />
        </StackedCard>
        <StackedCard
          index={7}
          setCardRef={(i, element) => {
            cardRefs.current[i] = element;
          }}
        >
          <Contact />
        </StackedCard>
      </main>
      <Footer />
    </>
  );
}
