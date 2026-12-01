import { experience } from "../data/resume";
import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <header className="section-head">
          <p className="section-eyebrow">Experience</p>
          <h2 className="section-title">Where I've worked</h2>
        </header>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {experience.map((job) => (
            <article className="career-info-box" key={`${job.company}-${job.role}`}>
              <div className="career-body">
                <h3 className="career-role">{job.role}</h3>
                <p className="career-company">{job.company}</p>
                <ul className="career-points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              {/* After the body so the dates are read under this role's heading; grid areas keep the layout. */}
              <div className="career-meta">
                <p className="career-period">{job.period}</p>
                <p className="career-location">{job.location}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
