import SectionTitle from "./SectionTitle.jsx";
import Timeline from "./Timeline.jsx";
import { workExperience, education, sectionIntro } from "../data/siteData.js";

export default function Resume() {
  return (
    <section id="resume">
      <SectionTitle title="Resume" text={sectionIntro} />

      <h2 className="resume-title">Work Experience</h2>
      <p className="resume-p1">
        Maecenas tempus tellus eget condimentum rhoncus sem quam semper libero sit
        amet adipiscing sem neque sed ipsum.
      </p>
      <Timeline items={workExperience} />

      <h3 className="resume-title">My Education</h3>
      <p className="resume-p1">
        Maecenas tempus tellus eget condimentum rhoncus sem quam semper libero sit
        amet adipiscing.
      </p>
      <Timeline items={education} />
    </section>
  );
}
