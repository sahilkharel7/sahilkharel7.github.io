import { MdArrowOutward } from "react-icons/md";
import { research } from "../data/resume";
import "./styles/Publications.css";

const Publications = () => {
  return (
    <div className="publications-section" id="research">
      <div className="publications-container section-container">
        <header className="section-head">
          <p className="section-eyebrow">Research</p>
          <h2 className="section-title">Selected research</h2>
        </header>
        <div className="publications-list">
          {research.map((paper) => (
            <article className="publication-card" key={paper.title}>
              <div className="publication-meta">
                <span className="publication-year">{paper.year}</span>
                <span className="publication-venue">{paper.status}</span>
              </div>
              <div className="publication-body">
                <h3>{paper.title}</h3>
                <p className="publication-summary">{paper.summary}</p>
                {paper.authors && (
                  <p className="publication-authors">{paper.authors}</p>
                )}
                <div className="publication-links">
                  {paper.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="disable"
                    >
                      {link.label}
                      <MdArrowOutward aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Publications;
