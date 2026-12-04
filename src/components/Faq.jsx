import SectionTitle from "./SectionTitle.jsx";
import { faqs, sectionIntro } from "../data/siteData.js";

export default function Faq() {
  return (
    <section id="frequently">
      <SectionTitle title="Frequently Asked Questions" text={sectionIntro} />

      {faqs.map((faq) => (
        <div className="frequently-contant" key={faq.id}>
          <details className="frequently-card">
            <summary className="frequently-card-question">
              <span>{faq.question}</span>
              <span className="frequently-card-arrow" aria-hidden="true"></span>
            </summary>
            <div className="frequently-card-answer">{faq.answer}</div>
          </details>
        </div>
      ))}
    </section>
  );
}
