import "./hero.css";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { IoMailOutline } from "react-icons/io5";
const Hero = () => {
  return (
    <div className="hero__main">
      <div className="hero__left">
        <div className="hero__available">
          <p className="available__sign"></p>
          <p className="available_quote">Available for opportunities</p>
        </div>
        <div className="hero__name">
          <h1 className="hero__name__great">Hi, I'm</h1>
          <h1 className="hero__name__actual">Mantu Kumar</h1>
          <h1 className="hero__surname">Morya</h1>
        </div>
        <div className="hero__para">
          <p className="hero__para__cont">
            A passionate{" "}
            <span className="para__profile">Full Stack Developer</span> who
            crafts clean, scalable, and user-friendly digital experiences.
            Turning ideas into reality through code.
          </p>
        </div>
        <div className="hero__button">
          <button className="hero__view__btn">View Projects</button>
          <button className="hero__touch__btn">Get In Touch</button>
        </div>
        <div className="contact__icon__main">
          <button>
            <FaGithub size={30} color="white" />
          </button>
          <button>
            <FaLinkedin size={30} color="white" />
          </button>
          <button>
            <IoMailOutline size={30} color="white" />
          </button>
        </div>
      </div>
      <div className="hero__right">
        <div className="img__cont">
          <img
            className="hero__img"
            src="https://artifacts-cdn.chatglm.site/https://picsum.photos/seed/mantu-hero-portrait/800/1000.jpg"
            alt="hero__img"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
