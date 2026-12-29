import { ArrowUp, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "./data";
import { Section, LinkButton } from "./ui";

// Opens the visitor's email app. Swap for a form service or your own API to send directly.
function send(e) {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio message from " + f.get("name"))}&body=${encodeURIComponent(f.get("message") + "\n\nReply to: " + f.get("email"))}`;
}

export const Contact = () => (
  <Section id="contact" title="Contact">
    <div className="grid gap-8 md:grid-cols-2">
      <address className="space-y-4 not-italic">
        <p className="flex gap-3"><Mail />{profile.email}</p>
        <p className="flex gap-3"><MapPin />Bihar, India</p>
        <div className="flex flex-wrap gap-2"><LinkButton href={profile.linkedin}><Linkedin size={16} />LinkedIn</LinkButton><LinkButton href={profile.github}><Github size={16} />GitHub</LinkButton></div>
      </address>
      <form onSubmit={send} className="glass space-y-4 p-6">
        <label className="block">Name<input name="name" required className="field" /></label>
        <label className="block">Email<input name="email" type="email" required className="field" /></label>
        <label className="block">Message<textarea name="message" rows="4" required className="field" /></label>
        <button className="btn primary">Open email draft</button>
      </form>
    </div>
  </Section>
);

export const Footer = () => (
  <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-(--line) py-8 text-sm">
    <p>© {new Date().getFullYear()} Nitish Kumar</p>
    <div className="flex gap-4">
      {[[profile.github, Github, "GitHub"], [profile.linkedin, Linkedin, "LinkedIn"], [`mailto:${profile.email}`, Mail, "Email"]].map(([href, Icon, label]) =>
        href ? <a key={label} href={href} aria-label={label}><Icon size={20} /></a> : <Icon key={label} size={20} className="opacity-40" />)}
    </div>
    <a href="#top" className="btn"><ArrowUp size={16} />Back to top</a>
  </footer>
);
