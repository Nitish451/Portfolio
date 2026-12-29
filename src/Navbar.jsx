import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

const links = ["About", "Skills", "Experience", "Projects", "Certifications", "Education", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem("theme", theme); }, [theme]);
  return (
    <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg)/80 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-5 py-3">
        <a href="#top" className="font-bold">Nitish Kumar</a>
        <div className="flex gap-2 lg:order-2">
          <button aria-label="Toggle light or dark mode" className="p-2" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button aria-label="Menu" aria-expanded={open} className="p-2 lg:hidden" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 py-3 text-sm lg:flex lg:w-auto lg:flex-row lg:gap-5 lg:py-0`}>
          {links.map((l) => <li key={l}><a className="text-(--muted) hover:text-(--text)" href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>)}
        </ul>
      </nav>
    </header>
  );
}
