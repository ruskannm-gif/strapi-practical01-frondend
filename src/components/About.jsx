import SectionTitle from "./SectionTitle.jsx";
import Skills from "./Skills.jsx";
import { aboutInfo, sectionIntro } from "../data/siteData.js";

export default function About() {
  return (
    <section id="about">
      <div className="about-container">
        <SectionTitle title="About" text={sectionIntro} />
        <div className="about-grid">
          <div className="about-photo">
            <img src="/assets/img/profile-square-2.webp" alt="about" />
          </div>
          <div>
            <span className="tag">About Me</span>
            <h3>UI/UX Designer &amp; Web Developer</h3>
            <p className="about-grid-p1">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut
              fugit, sed quia consequunturmagni dolores eos qui ratione voluptatem
              sequi nesciunt.
            </p>
            <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet</p>

            <div className="info">
              {aboutInfo.map((item) => (
                <div key={item.label}>
                  <small>{item.label}</small>
                  <b>{item.value}</b>
                </div>
              ))}
            </div>

            <div className="sign-name">
              <div className="sign">Eliot Johnson</div>
              <div>
                <p>Eliot Johnson</p>
                <span>Adipiscing Elit, Lorem Ipsum</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Skills />
    </section>
  );
}
