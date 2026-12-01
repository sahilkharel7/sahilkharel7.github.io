import { MdArrowOutward } from "react-icons/md";
import { honors, leadership } from "../data/resume";
import "./styles/Leadership.css";

const Leadership = () => {
  return (
    <div className="leadership-section" id="leadership">
      <div className="leadership-container section-container">
        <header className="section-head">
          <p className="section-eyebrow">Leadership</p>
          <h2 className="section-title">Community & honors</h2>
        </header>
        <div className="leadership-grid">
          {leadership.map((item) => (
            <article className="leadership-card" key={item.organization}>
              <h3 className="leadership-organization">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="disable"
                >
                  {item.organization}
                  <MdArrowOutward aria-hidden="true" />
                </a>
              </h3>
              {/* After the heading so heading navigation reaches the role; CSS order keeps it on top. */}
              <p className="leadership-role">{item.role}</p>
              <p className="leadership-summary">{item.summary}</p>
            </article>
          ))}
          <article className="leadership-card leadership-card-honors">
            <h3 className="leadership-honors-title">Awards & honors</h3>
            <ul className="leadership-honors">
              {honors.map((honor) => (
                <li key={honor}>{honor}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </div>
  );
};

export default Leadership;
