import { ThemeProvider } from "./utils/themeUtils";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import VoiceIntro from "./components/VoiceIntro";

function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <div className="bg-glow" />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Education />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
        <VoiceIntro />
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
