import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Download, ExternalLink, Github, GraduationCap, User } from "lucide-react";
import { profile, skills, experience, projects, certifications } from "./data";
import { Section, LinkButton } from "./ui";

export const Hero = () => (
  <section className="grid items-center gap-10 py-20 md:grid-cols-[1.6fr_1fr]">
    <div>
      <h1 className="text-4xl font-bold leading-tight sm:text-6xl">Hi, I’m Nitish Kumar.</h1>
      <p className="mt-4 text-lg font-semibold text-(--accent)">Aspiring Software Engineer | Java Developer | Full Stack Developer</p>
      <p className="mt-4 max-w-xl text-(--muted)">I enjoy solving problems and turning ideas into software people can use, from React interfaces to the backend logic behind them.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a className="btn primary" href="#projects">View My Projects</a>
        <a className="btn" href={profile.resume} download="Nitish_Kumar_Resume.pdf"><Download size={18} />Download Resume</a>
      </div>
    </div>
    <div className="glass mx-auto grid aspect-square w-64 place-items-center overflow-hidden !rounded-full">
      {profile.photo ? <img src={profile.photo} alt="Nitish Kumar" width="256" height="256" className="h-full w-full object-cover" />
        : <User size={96} className="text-(--muted)" role="img" aria-label="Profile photo placeholder" />}
    </div>
  </section>
);

export const About = () => (
  <Section id="about" title="About me">
    <p className="max-w-2xl leading-8 text-(--muted)">I am a B.Tech Computer Science and Engineering student at Gopal Narayan Singh University, graduating in 2027. I program in Java, Python and JavaScript, and I am especially interested in backend development: APIs, data modelling and reliable application logic. My internships have given me experience in both product development and research, and I like learning new technologies by building with them.</p>
  </Section>
);

export const Skills = () => (
  <Section id="skills" title="Technical skills">
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(skills).map(([group, items]) => (
        <div key={group} className="glass p-5">
          <h3 className="font-semibold">{group}</h3>
          <motion.div aria-hidden className="my-3 h-0.5 origin-left bg-linear-to-r from-blue-500 to-violet-500"
            initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
          <ul className="flex flex-wrap gap-2 text-sm">{items.map((s) => <li key={s} className="rounded-md border border-(--line) px-2 py-1">{s}</li>)}</ul>
        </div>
      ))}
    </div>
  </Section>
);

export const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="space-y-8 border-l border-(--line) pl-6">
      {experience.map((e) => (
        <li key={e.org}>
          <h3 className="text-xl font-semibold">{e.role}, {e.org}</h3>
          {e.date && <p className="text-sm text-(--accent)">{e.date}</p>}
          <ul className="mt-2 space-y-1 text-(--muted)">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </li>
      ))}
    </ol>
  </Section>
);

export function Projects() {
  const [filter, setFilter] = useState("All");
  const tags = ["All", ...new Set(projects.flatMap((p) => p.tech))];
  return (
    <Section id="projects" title="Projects">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter by technology">
        {tags.map((t) => <button key={t} aria-pressed={filter === t} onClick={() => setFilter(t)}
          className={`rounded-full border border-(--line) px-3 py-1 text-sm ${filter === t ? "primary" : ""}`}>{t}</button>)}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.filter((p) => filter === "All" || p.tech.includes(filter)).map((p) => (
          <motion.article layout key={p.title} whileHover={{ y: -4 }} className="glass flex flex-col p-6">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 grow text-(--muted)">{p.text}</p>
            <p className="my-4 text-sm text-(--accent)">{p.tech.join(", ")}</p>
            <div className="flex flex-wrap gap-2 text-sm">
              <LinkButton href={p.github}><Github size={16} />GitHub</LinkButton>
              <LinkButton href={p.demo}><ExternalLink size={16} />Live demo</LinkButton>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

export const Certifications = () => (
  <Section id="certifications" title="Certifications">
    <ul className="grid gap-4 md:grid-cols-2">
      {certifications.map((c) => (
        <li key={c.title} className="glass p-5">
          {c.image && (
  <img
    src={c.image}
    alt={`${c.title} certificate`}
    loading="lazy"
    className="mb-4 w-full aspect-[5/2] object-cover object-top rounded-lg"
  />
)}
          <Award className="text-(--accent)" />
          <h3 className="mt-3 font-semibold">{c.title}</h3>
          <p className="text-sm text-(--muted)">{c.issuer}</p>
          <p className="text-sm text-(--muted)">{c.date}</p>
          <a
            href={c.link}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm text-(--accent) underline"
          >
            View certificate <ExternalLink size={14} />
          </a>
        </li>
      ))}
    </ul>
  </Section>
);

export const Education = () => (
  <Section id="education" title="Education">
    <div className="glass flex gap-4 p-6">
      <GraduationCap className="shrink-0 text-(--accent)" />
      <div><h3 className="font-semibold">B.Tech in Computer Science and Engineering</h3>
        <p className="text-(--muted)">Gopal Narayan Singh University</p><p>Graduation: 2027. CGPA: 8.0</p></div>
    </div>
  </Section>
);
