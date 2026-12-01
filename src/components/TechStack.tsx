import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { IconType } from "react-icons";
import {
  SiPython,
  SiR,
  SiTypescript,
  SiJavascript,
  SiOpenjdk,
  SiCplusplus,
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiTensorflow,
  SiMongodb,
  SiGooglecloud,
  SiVercel,
  SiGit,
  SiJupyter,
} from "react-icons/si";
import { FaAws, FaDatabase, FaFileExcel } from "react-icons/fa";
// Tabler glyphs stand in for tools that have no Simple Icons mark
import {
  TbChartBar,
  TbChartDots,
  TbChartLine,
  TbRobot,
  TbAutomation,
  TbTopologyStar3,
  TbPlugConnected,
} from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";
import "./styles/TechStack.css";

type Tech = { name: string; Icon: IconType };

const languagesAndFrameworks: Tech[] = [
  { name: "Python", Icon: SiPython },
  { name: "SQL", Icon: FaDatabase },
  { name: "R", Icon: SiR },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "Java", Icon: SiOpenjdk },
  { name: "C++", Icon: SiCplusplus },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "React Native", Icon: SiReact },
  { name: "Node.js", Icon: SiNodedotjs },
];

const dataAndPlatforms: Tech[] = [
  { name: "Pandas", Icon: SiPandas },
  { name: "NumPy", Icon: SiNumpy },
  { name: "Matplotlib", Icon: TbChartLine },
  { name: "Scikit-Learn", Icon: SiScikitlearn },
  { name: "TensorFlow", Icon: SiTensorflow },
  { name: "Power BI", Icon: TbChartBar },
  { name: "Tableau", Icon: TbChartDots },
  { name: "Excel", Icon: FaFileExcel },
  { name: "Copilot Studio", Icon: TbRobot },
  { name: "Power Automate", Icon: TbAutomation },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "AWS", Icon: FaAws },
  { name: "Google Cloud", Icon: SiGooglecloud },
  { name: "Azure", Icon: VscAzure },
  { name: "Vercel", Icon: SiVercel },
  { name: "n8n", Icon: TbTopologyStar3 },
  { name: "WebSockets", Icon: TbPlugConnected },
  { name: "Git", Icon: SiGit },
  { name: "Jupyter", Icon: SiJupyter },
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
      <header className="section-head section-container">
        <p className="section-eyebrow">Toolkit</p>
        <h2 className="section-title">Tools I work with</h2>
      </header>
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
          {languagesAndFrameworks.map((tech) => (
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
          {dataAndPlatforms.map((tech) => (
            <TechPill key={tech.name} {...tech} />
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default TechStack;
