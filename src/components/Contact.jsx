import { useState } from "react";
import Icon from "./Icon.jsx";
import { contactInfo } from "../data/siteData.js";

const emptyForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send `form` to your backend / email service here
    console.log("Form submitted:", form);
    setForm(emptyForm);
  };

  return (
    <section id="contact">
      <div className="contact-contant">
        <div className="contact-details-form">
          <div className="contact-details">
            <h6>CONTACT</h6>
            <h2>Nemo enim ipsam voluptatem quia voluptas aspernatur</h2>
            <p>
              Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis
              susciplaboriosam.
            </p>
            {contactInfo.map((c) => (
              <div className="contact-d" key={c.text}>
                <span>
                  <Icon name={c.icon} />
                  {c.text}
                </span>
              </div>
            ))}
            <a href="#contact" className="open-map">
              Open Map -&gt;
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} />
            <input name="email" placeholder="Your Email" value={form.email} onChange={handleChange} />
            <input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} />
            <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange}></textarea>
            <button type="submit">Submit Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
