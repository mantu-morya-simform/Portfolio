import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./footer.css";
import { IoMailOutline } from "react-icons/io5";

function Footer() {
  return (
    <div className="footer__main">
      <div className="footer__name">
        <p className="footer__profile">M</p>
        <p className="footer__profile__name">Mantu Kumar Morya</p>
      </div>
      <div className="footer__navbar">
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
      <div className="footer__copyright">
        <p className="footer__copyright__para">
          © 2026 Mantu Kumar Morya. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default Footer;
