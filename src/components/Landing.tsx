import { PropsWithChildren } from "react";
import { hero, profile } from "../data/resume";
import "./styles/Landing.css";

const [firstName, lastName] = profile.name.split(" ");

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hi, I'm</h2>
            {/* The space keeps the name two words for screen readers. */}
            <h1>
              {firstName}{" "}
              <br />
              <span>{lastName}</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>{hero.eyebrow}</h3>
            <h2>
              {hero.lines.map((line) => (
                <span className="landing-h2-line" key={line}>
                  {line}
                </span>
              ))}
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
