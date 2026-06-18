import "./Header.css";

const Header = () => {
  return (
    <div className="header__main">
      <div className="header__name">
        <p className="header__profile">M</p>
        <p className="header__profile__name">Mantu</p>
      </div>
      <div className="header__navbar">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="header__hire__button">
        <button>Hire Me</button>
      </div>
    </div>
  );
};

export default Header;
