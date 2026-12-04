import Icon from "./Icon.jsx";
import { socialLinks } from "../data/siteData.js";

export default function Footer() {
  return (
    <footer>
      <p>
        © Copyright <b>EasyFolio</b> All Rights Reserved
      </p>
      <div className="social-links">
        {socialLinks.map((s) => (
          <a href={s.href} aria-label={s.label} key={s.label}>
            <Icon name={s.icon} />
          </a>
        ))}
      </div>
      <p className="footer-para2">
        Developed by <span className="footer-span">Ruskan</span>
      </p>
    </footer>
  );
}
