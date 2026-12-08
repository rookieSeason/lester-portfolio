import Hero from "@/components/hero";
import About from "@/components/about-me";
import WorkHistory from "@/components/work-history";
import Projects from "@/components/projects";
import BeyondWork from "@/components/beyond-work";
import ClosingSection from "@/components/closing";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scrollToTop";

export default function Home() {
  return (
    <main>
      <ScrollToTop />
      <Hero />
      <About />
      <WorkHistory />
      <Projects />
      <BeyondWork />
      <ClosingSection />
      <Footer />
    </main>
  );
}
