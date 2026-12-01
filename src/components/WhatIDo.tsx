import { capabilities } from "../data/resume";
import "./styles/WhatIDo.css";

const WhatIDo = () => {
  return (
    <section className="whatIDO section-container" aria-labelledby="what-title">
      <div className="what-box what-box-title">
        <h2 className="title" id="what-title">
          What
          <br />I do
        </h2>
      </div>
      <div className="what-box what-box-cards">
        <ul className="what-cards">
          {capabilities.map((capability, index) => (
            <li className="what-card" key={capability.title}>
              <p className="what-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="what-card-title">{capability.title}</h3>
              <p className="what-card-description">{capability.description}</p>
              <ul
                className="what-tags"
                aria-label={`${capability.title} skills and tools`}
              >
                {capability.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WhatIDo;
