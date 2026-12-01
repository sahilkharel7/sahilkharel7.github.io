import { about } from "../data/resume";
import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About</h3>
        <p className="para">
          <span className="about-lead">{about.lead}</span> {about.body}
        </p>
      </div>
    </div>
  );
};

export default About;
