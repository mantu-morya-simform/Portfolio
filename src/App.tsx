import "./App.css";
import About from "./component/About/About";
import Experience from "./component/Experience/Experience";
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
    </div>
  );
}

export default App;
