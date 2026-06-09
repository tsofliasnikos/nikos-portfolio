import ParticleBackground from "./components/ParticleBackground";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ScrollShowcase from "./components/ScrollShowcase";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Tools from "./components/Tools";
import ChatbotDemo from "./components/ChatbotDemo";
import Contact from "./components/Contact";
import ScrollCarousel from "./components/ScrollCarousel";

export default function Home() {
  return (
    <>
      <ParticleBackground />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <ScrollShowcase />
        <section id="projects" className="relative z-10">
          <Projects />
        </section>
        <ScrollCarousel id="skills">
          <Skills />
        </ScrollCarousel>
        <ScrollCarousel id="tools">
          <Tools />
        </ScrollCarousel>
        <ScrollCarousel id="chatbot">
          <ChatbotDemo />
        </ScrollCarousel>
        <ScrollCarousel id="contact">
          <Contact />
        </ScrollCarousel>
      </main>
    </>
  );
}
