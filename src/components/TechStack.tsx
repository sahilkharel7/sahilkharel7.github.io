import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { IconType } from "react-icons";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTensorflow,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiMongodb,
  SiGithub,
  SiHtml5,
  SiCss,
} from "react-icons/si";
import { FaAws, FaDatabase, FaChartBar } from "react-icons/fa";

type Tech = { name: string; Icon: IconType };

const techRow1: Tech[] = [
  { name: "Python", Icon: SiPython },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "SQL", Icon: FaDatabase },
  { name: "MongoDB", Icon: SiMongodb },
];

const techRow2: Tech[] = [
  { name: "TensorFlow", Icon: SiTensorflow },
  { name: "Pandas", Icon: SiPandas },
  { name: "NumPy", Icon: SiNumpy },
  { name: "Scikit-Learn", Icon: SiScikitlearn },
  { name: "Power BI", Icon: FaChartBar },
  { name: "AWS", Icon: FaAws },
  { name: "GitHub", Icon: SiGithub },
  { name: "HTML", Icon: SiHtml5 },
  { name: "CSS", Icon: SiCss },
];

const TechPill = ({ name, Icon }: Tech) => (
  <div className="tech-pill" role="listitem">
    <Icon className="tech-pill-icon" aria-hidden="true" title={name} />
    <span className="tech-pill-label">{name}</span>
  </div>
);

const TechStack = () => {
  const [play, setPlay] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlay(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div className="techstack" id="techstack">
      <h2>My Techstack</h2>
      <div
        className="tech-marquees"
        role="list"
        aria-label="Technologies I work with"
      >
        <Marquee
          speed={40}
          direction="left"
          gradient={false}
          autoFill
          play={play}
          pauseOnHover
        >
          {techRow1.map((tech) => (
            <TechPill key={tech.name} {...tech} />
          ))}
        </Marquee>
        <Marquee
          speed={40}
          direction="right"
          gradient={false}
          autoFill
          play={play}
          pauseOnHover
        >
          {techRow2.map((tech) => (
            <TechPill key={tech.name} {...tech} />
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default TechStack;
