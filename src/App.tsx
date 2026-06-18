import "./App.css";
import About from "./component/About/About";
import Contact from "./component/Contact.tsx/Contact";
import Experience from "./component/Experience/Experience";
import Footer from "./component/Footer/Footer";
import Header from "./component/Header/Header";
import Hero from "./component/Hero/Hero";
import Projects from "./component/Projects/Projects";
import SkillsList from "./component/Skills/SkillsList";
// import Skills from "./component/Skills/SkillsList";

function App() {
  return (
    <div className="main__app">
      <Header />
      <Hero />
      <About />
      <SkillsList />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
