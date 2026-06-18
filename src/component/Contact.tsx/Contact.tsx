import { FaPhone } from "react-icons/fa";
import "./contact.css";
import { MdOutlineMail } from "react-icons/md";
import { IoLocation } from "react-icons/io5";
import userDetails from "../Data/userData";
function Contact() {
  return (
    <div className="contact__main" id="contact">
      <div className="contact__head">
        <p className="contact__head__gray">Contact</p>
      </div>

      <div className="contact__content">
        <div className="contact__content__left">
          <div className="contact__content__left__head">
            <h2 className="left__head__first">Let's build</h2>
            <h2 className="left__head__last">something great</h2>
          </div>
          <div className="contact__content__left__message">
            <p>
              Have a project in mind or just want to say hello? I'm always open
              to discussing new opportunities and ideas. Drop me a message!
            </p>
          </div>
          <div className="contact__content__left__detail">
            <div className="email">
              <MdOutlineMail className="contact__icon" />
              <div>
                <label>Email</label>
                <p>{userDetails.email}</p>
              </div>
            </div>
            <div className="phone">
              <FaPhone className="contact__icon" />
              <div>
                <label>Phone</label>
                <p>{userDetails.phone}</p>
              </div>
            </div>
            <div className="location">
              <IoLocation className="contact__icon" />
              <div>
                <label>Location</label>
                <p>{userDetails.location}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="contact__content__right">
          <div className="contact__right__name__email">
            <div className="contact__right__name__cont">
              <label htmlFor="name">Name</label>
              <input type="text" placeholder="Name" />
            </div>
            <div className="contact__right__email__cont">
              <label htmlFor="email">Email</label>
              <input type="email" placeholder="Email" />
            </div>
          </div>
          <div className="contact__right__subject">
            <label htmlFor="subject">Subject</label>
            <input type="text" placeholder="About" />
          </div>
          <div className="contact__right__message">
            <label htmlFor="message">Message</label>
            <textarea placeholder="Message" />
          </div>
          <button className="send__message__btn">SEND MESSAGE</button>
        </div>
      </div>
    </div>
  );
}

export default Contact;
