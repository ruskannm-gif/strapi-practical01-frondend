import Icon from "./Icon.jsx";
import { navItems, socialLinks } from "../data/siteData.js";

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar">
        <a className="nav-logo" href="#">
          EasyFolio
        </a>

        <ul className="nav-menu">
          {navItems.map((item) =>
            item.children ? (
              <li className="dropdown" key={item.label}>
                <a href={item.href}>
                  {item.label}{" "}
                  <span className="Dropdown-arrow">
                    <Icon name="fa-solid fa-chevron-down" />
                  </span>
                </a>
                <ul className="dropdown-menu">
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <a href={child.href}>{child.label}</a>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            )
          )}
        </ul>

        <div className="nav-social-link">
          {socialLinks.map((s) => (
            <a href={s.href} aria-label={s.label} key={s.label}>
              <Icon name={s.icon} />
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
