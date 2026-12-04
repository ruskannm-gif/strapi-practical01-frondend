import { heroStats } from "../data/siteData.js";

export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-contant">
        <div className="hero-text">
          <h1>Crafting Digital Experiences with Passion</h1>
          <p>
            Transforming ideas into elegant solutions through creative design and
            innovative development
          </p>
          <div className="hero-btns">
            <a href="#portfolio" className="btn btn-fill">
              View My Work
            </a>
            <a href="#contact" className="btn btn-line">
              Let's Connect
            </a>
          </div>
          <div className="hero-stats">
            {heroStats.map((s) => (
              <div key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-img">
          <img src="/assets/img/profile-1.webp" alt="hero" />
        </div>
      </div>
    </section>
  );
}
