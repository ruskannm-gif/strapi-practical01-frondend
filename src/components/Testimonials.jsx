import SectionTitle from "./SectionTitle.jsx";
import Icon from "./Icon.jsx";
import { testimonial, sectionIntro } from "../data/siteData.js";

export default function Testimonials() {
  return (
    <section id="testimonials">
      <SectionTitle title="Testimonials" text={sectionIntro} />

      <div className="testimonials-contant">
        <div className="testimonials-text">
          <h3>{testimonial.title}</h3>
          {testimonial.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <div className="testimonials-profile-card">
            <div className="testimonials-profile-card-img">
              <img src={testimonial.image} alt="pimg" />
            </div>
            <div className="testimonials-profile-card-text">
              <h4>{testimonial.name}</h4>
              <span>{testimonial.role}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="next-btns">
        <a href="#testimonials" aria-label="Previous">
          <Icon name="fa-solid fa-less-than" />
        </a>
        <a href="#testimonials" aria-label="Next">
          <Icon name="fa-solid fa-greater-than" />
        </a>
      </div>
    </section>
  );
}
