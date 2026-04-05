import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a href="tel:+919687805064" data-cursor="disable">
                +91 9687805064
              </a>
            </p>
            <p>
              <a href="mailto:rachitdesai12@gmail.com" data-cursor="disable">
                rachitdesai12@gmail.com
              </a>
            </p>
            <p>
              <a
                href="https://linkedin.com/in/rachitdesai"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                linkedin.com/in/rachitdesai
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Education</h4>
            <p>BSc IT, CHARUSAT University</p>
            <p>2022 - 2025 | CGPA: 8.58</p>
            <h4>Address</h4>
            <p>Ahmedabad, 382425</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/rachitdesaii"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
               GitHub <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/rachitdesai"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <h2>
              Designed and Developed <br /> by <span>Rachit Desai</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;