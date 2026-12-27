import { Navbar } from "./components/Navbar/Navbar";
import { Hero } from "./components/Hero/Hero";
import { About } from "./components/About/About";
import { Projects } from "./components/Projects/projects";
import { Skills } from "./components/Skills/Skills";
import { Contact } from "./components/Contact/Contact";

function App() {
  return (
    <>
      <Navbar />
      <main id="inicio">
        <Hero />
        <About />
        <Projects/>
        <Skills/>
        <Contact/>
      </main>
    </>
  );
}

export default App;
