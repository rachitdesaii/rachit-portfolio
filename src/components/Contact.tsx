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
              <a href="tel:9999999999" data-cursor="disable">
                +91 9999999999
              </a>
            </p>
            <p>
              <a href="mailto:shubham@gmail.com" data-cursor="disable">
                shubham@gmail.com
              </a>
            </p>
            <p>
              <a
                href="https://linkedin.com/in/Shubham.linkedin"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                linkedin.com/in/Shubham.linkedin
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Education</h4>
            <p>B.Tech (Computer Science), ABCD University</p>
            <p>2020 - 2024 | CGPA: 8.0 / 10.0</p>
            <h4>Certifications</h4>
            <p>ABC Certification - Issued 2023</p>
            <p>Python for Everybody - Coursera (University of Michigan)</p>
            <p>SQL for Data Science - UC Davis via Coursera</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/Shubham.linkedin"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <h2>
              Designed and Developed <br /> by <span>Shubham Vish</span>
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