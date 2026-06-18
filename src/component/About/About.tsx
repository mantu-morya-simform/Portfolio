import "./about.css";

const About = () => {
  return (
    <div id="about" className="about__main">
      <div className="about__left">
        <img
          className="user__img"
          src="https://artifacts-cdn.chatglm.site/https://picsum.photos/seed/mantu-about-working/800/1000.jpg"
          alt="user__img"
        />
      </div>
      <div className="about__right">
        <div className="about__head">
          <p className="about__head__white">Building digital products</p>
          <p className="about__head__gray">with purpose & passion</p>
        </div>
        <div className="about__work">
          <p className="about__work__one">
            I'm Mantu Kumar Morya, a developer based in India with a strong
            foundation in full-stack web development. I love creating intuitive
            and performant applications that solve real-world problems.
          </p>
          <p className="about__work__two">
            With experience in modern JavaScript frameworks, backend
            technologies, and database management, I bring ideas to life from
            concept to deployment. I'm constantly learning and exploring new
            technologies to stay at the cutting edge of web development.
          </p>
          <p className="about__work__three">
            When I'm not coding, you can find me exploring open-source projects,
            reading tech blogs, or working on personal projects that challenge
            my skills.
          </p>
        </div>
        <div className="about__exp">
          <div className="about__projects__built">
            <p className="about__num">10+</p>
            <p className="about__data">Projects Built</p>
          </div>
          <div className="about__year__exp">
            <p className="about__num">2+</p>
            <p className="about__data">Years Experience</p>
          </div>
          <div className="about__tech">
            <p className="about__num">5+</p>
            <p className="about__data">Technologies</p>
          </div>
        </div>
        <div className="about__download__resume">
          <button>Download Resume </button>
        </div>
      </div>
    </div>
  );
};

export default About;
