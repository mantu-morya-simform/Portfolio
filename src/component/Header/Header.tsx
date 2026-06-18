import userDetails from "../Data/userData";
import "./Header.css";

const Header = () => {
  return (
    <div className="header__main">
      <div className="header__name">
        <p className="header__profile">
          {userDetails.name.charAt(0).toUpperCase()}
        </p>
        <p className="header__profile__name">
          {userDetails.name.split(" ")[0]}
        </p>
      </div>
      <div className="header__navbar">
        <a href="#hero">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="header__hire__button">
        <button
          onClick={() =>
            (window.location.href =
              "https://professional-portfolio-gamma.vercel.app/")
          }
        >
          Hire Me
        </button>
      </div>
    </div>
  );
};

export default Header;
