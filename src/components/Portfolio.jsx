import { useEffect, useState } from "react";
import SectionTitle from "./SectionTitle.jsx";
import { portfolioFilters, sectionIntro } from "../data/siteData.js";

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || "http://localhost:1337";

// Strapi gives a relative url like /uploads/photo.jpg
const imageUrl = (img) =>
  !img?.url ? "" : img.url.startsWith("http") ? img.url : `${STRAPI_URL}${img.url}`;

export default function Portfolio() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${STRAPI_URL}/api/eporlios?populate=image`)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((json) => setItems(json.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="portfolio">
      <SectionTitle title="portfolio" text={sectionIntro} />

      <div className="portfolio-search">
        {portfolioFilters.map((f) => (
          <button key={f}>{f}</button>
        ))}
      </div>

      {loading && <p>Loading projects...</p>}
      {error && <p>Could not load projects: {error}</p>}

      <div className="portfolio-cards">
        {items.map((item) => (
          <div className="portfolio-card" key={item.documentId}>
            <div className="port-card-img">
              <img src={imageUrl(item.image)} alt={item.heading} />
            </div>
            <div className="port-card-txt">
              <span>{item.subtitle}</span>
              <h4>{item.heading}</h4>
              <p>{item.discription}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}