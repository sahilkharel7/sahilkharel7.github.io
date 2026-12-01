import { PropsWithChildren } from "react";
import { heroRoles, profile } from "../data/resume";
import "./styles/Landing.css";

const [firstName, lastName] = profile.name.split(" ");
const [primaryRole, secondaryRole] = heroRoles;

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
            <h3>Focused on</h3>
            <h2>
              <div className="landing-h2-info">{primaryRole}</div>
              <div className="landing-h2-info-1">{secondaryRole}</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
