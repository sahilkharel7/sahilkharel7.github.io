import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { education, profile } from "../data/resume";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <header className="section-head">
          <p className="section-eyebrow">Contact</p>
          <h2 className="section-title">Get in touch</h2>
        </header>
        <div className="contact-flex">
          <div className="contact-box">
            <h3>Email</h3>
            <p>
              <a href={`mailto:${profile.email}`} data-cursor="disable">
                {profile.email}
              </a>
            </p>
            <h3>Location</h3>
            <p>{profile.location}</p>
          </div>
          <div className="contact-box">
            <h3>Education</h3>
            {education.map((entry) => (
              <div className="contact-edu" key={entry.school}>
                <p className="contact-edu-degree">{entry.degree}</p>
                <p className="contact-edu-school">
                  {[entry.school, entry.date, entry.note]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
            ))}
          </div>
          <div className="contact-box">
            <h3>Elsewhere</h3>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward aria-hidden="true" />
            </a>
          </div>
        </div>
        <footer className="contact-footer">
          <p>Designed and built by {profile.name}</p>
          <p>
            <MdCopyright aria-hidden="true" /> {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Contact;
