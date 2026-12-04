import { skills } from "../data/siteData.js";

function SkillCard({ name, percent, text }) {
  return (
    <div className="skill">
      <h5 className="skill-h5">{name}</h5>
      <p className="skill-p1">{text}</p>
      <div className="percentage">
        <span>{percent}%</span>
      </div>
      <div className="skill-bar">
        <div className="skill-level" style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <div className="skills-content">
      {skills.map((skill, i) => (
        <SkillCard key={i} {...skill} />
      ))}
    </div>
  );
}
