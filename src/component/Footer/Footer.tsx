import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./footer.css";
import { IoMailOutline } from "react-icons/io5";
import userDetails from "../Data/userData";

function Footer() {
  return (
    <div className="footer__main">
      <div className="footer__name">
        <p className="footer__profile">
          {userDetails.name.charAt(0).toUpperCase()}
        </p>
        <p className="footer__profile__name"> {userDetails.name}</p>
      </div>
      <div className="footer__navbar">
        <a href={userDetails.socialLinks.github}>
          <FaGithub size={30} color="white" />
        </a>
        <a href={userDetails.socialLinks.linkedin}>
          <FaLinkedin size={30} color="white" />
        </a>
        <a href={`mailto:${userDetails.email}`}>
          <IoMailOutline size={30} color="white" />
        </a>
      </div>
      <div className="footer__copyright">
        <p className="footer__copyright__para">
          © 2026 {userDetails.name} All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default Footer;
