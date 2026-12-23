"use client";

import { useEffect, useState } from "react";

const links = ["projects", "leadership", "experience", "skills", "contact"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const mark = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      let current = "";
      for (const id of links) {
        const el = document.getElementById(id);
        if (el && (el.getBoundingClientRect().top < window.innerHeight * 0.4 || atEnd)) current = id;
      }
      setActive(current);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", mark);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header>
      <nav aria-label="Main">
        <a className="logo" href="#top"><i>MR</i>Mati ur Rehman</a>
        <button type="button" id="menu" aria-label="Menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <div id="links" className={open ? "show" : ""}>
          {links.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={[id === "contact" ? "hire" : "", active === id ? "on" : ""].join(" ").trim()}
              onClick={() => setOpen(false)}
            >
              {id[0].toUpperCase() + id.slice(1)}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
