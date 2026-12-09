import { Mail, MapPin, Phone, Linkedin, Github, Send } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { profile } from "../data/content";

export default function Contact() {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name"));
    const email = String(formData.get("email"));
    const message = String(formData.get("message"));
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-wrap pb-24">
      <SectionTitle
        eyebrow="07 / Contact"
        title="Have an ML problem worth exploring?"
        text="Let’s connect on data, AI, and product-ready solutions that can be built from insight to deployment."
      />
      <div className="grid gap-5 lg:grid-cols-[.75fr_1.25fr]">
        <div className="glass-panel p-7">
          <div className="space-y-5">
            <a className="contact-row" href={`mailto:${profile.email}`}>
              <Mail size={18} /> <span>{profile.email}</span>
            </a>
            <a className="contact-row" href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={18} /> <span>linkedin.com</span>
            </a>
            <a className="contact-row" href={profile.github} target="_blank" rel="noreferrer">
              <Github size={18} /> <span>github.com</span>
            </a>
            <div className="contact-row"><MapPin size={18} /> <span>{profile.location}</span></div>
            <div className="contact-row"><Phone size={18} /> <span>{profile.phone}</span></div>
          </div>
        </div>

        <form onSubmit={submit} className="glass-panel p-7 sm:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <label>
              <span className="field-label">Name</span>
              <input required name="name" className="field" placeholder="Ashish Bisariya" />
            </label>
            <label>
              <span className="field-label">Email</span>
              <input required type="email" name="email" className="field" placeholder="ashishvisariya663@gmail.com" />
            </label>
          </div>
          <label className="mt-5 block">
            <span className="field-label">Message</span>
            <textarea required name="message" rows={6} className="field resize-none" placeholder="Tell me about your project, idea, or data challenge..." />
          </label>
          <button type="submit" className="cta-primary mt-5">
            Open Email App <Send size={16} />
          </button>
        </form>
      </div>
    </section>
  );
}
