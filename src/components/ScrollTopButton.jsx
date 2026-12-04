import Icon from "./Icon.jsx";

export default function ScrollTopButton() {
  return (
    <div className="fixed-btn">
      <a href="#hero" aria-label="Back to top">
        <Icon name="fa-solid fa-arrow-up-long" />
      </a>
    </div>
  );
}
