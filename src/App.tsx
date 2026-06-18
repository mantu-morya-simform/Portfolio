import "./App.css";
import About from "./component/About/About";
import Header from "./component/Header/Header";
import Hero from "./component/Hero/Hero";
// import Skills from "./component/Skills/SkillsList";

function App() {
  return (
    <div className="main__app">
      <Header />
      <Hero />
      <About />
      {/* <Skills /> */}
      {/*
      <Experience />
      <Projects />
      <Footer /> */}
    </div>
  );
}

export default App;
