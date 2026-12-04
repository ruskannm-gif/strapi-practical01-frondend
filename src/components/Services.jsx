import SectionTitle from "./SectionTitle.jsx";
import Icon from "./Icon.jsx";
import { services, sectionIntro } from "../data/siteData.js";

export default function Services() {
  return (
    <section id="services">
      <SectionTitle title="Services" text={sectionIntro} />

      <div className="services-contant">
        <div className="services-contant-text">
          <h3>Consectetur adipiscing elit sed do eiusmod tempor</h3>
          <p>
            Nulla metus metus ullamcorper vel tincidunt sed euismod nibh volutpat
            velit class aptent tacit sociosqu ad litora.
          </p>
          <button>See all services</button>
        </div>

        <div className="services-cards">
          {services.map((s) => (
            <div className="services-card" key={s.id}>
              <span className="services-card-icon">
                <Icon name={s.icon} />
              </span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
