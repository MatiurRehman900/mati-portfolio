"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { filters, projects, type Project } from "@/lib/data";

function Cover({ project, large }: { project: Project; large?: boolean }) {
  if (!project.image) return <span className="cover">{project.name}</span>;
  return (
    <Image
      src={project.image}
      alt={`${project.name} screenshot`}
      width={960}
      height={600}
      sizes={large ? "(max-width: 920px) 94vw, 920px" : "(max-width: 700px) 100vw, 360px"}
    />
  );
}

function tilt(e: React.MouseEvent<HTMLElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = e.currentTarget;
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = 0.5 - (e.clientY - r.top) / r.height;
  card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${y * 6}deg)`;
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [current, setCurrent] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = projects.filter((p) => filter === "all" || p.category === filter);
  const selected = visible[current] ?? visible[0];

  const open = (i: number) => {
    setCurrent(i);
    dialog.current?.showModal();
  };
  const step = (d: number) => setCurrent((i) => (i + d + visible.length) % visible.length);

  return (
    <section id="projects">
      <h2>Selected <span className="grad">projects</span></h2>
      <p className="sub">A selection of my work. Many more client projects have no public link. Click one for a quick view.</p>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f.key} type="button" aria-pressed={filter === f.key} onClick={() => { setFilter(f.key); setCurrent(0); }}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid">
        {visible.map((p, i) => (
          <article className="card in" key={p.name} onMouseMove={tilt} onMouseLeave={(e) => (e.currentTarget.style.transform = "")}>
            <button type="button" className="shot" aria-label={`Quick view: ${p.name}`} onClick={() => open(i)}>
              <Cover project={p} />
              <span className="over">Quick view</span>
            </button>
            <div className="body">
              <p className="stack">{p.stack}</p>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <div className="acts">
                <button type="button" onClick={() => open(i)}>Details</button>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer">Live site ↗</a>
                ) : (
                  <span>Private project</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="mn"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <div id="mimg"><Cover key={selected.name} project={selected} large /></div>
        <div className="dbody">
          <p className="stack">{selected.stack}</p>
          <h2 id="mn">{selected.name}</h2>
          <p>{selected.text}</p>
          <div className="dnav">
            {selected.url && <a href={selected.url} target="_blank" rel="noopener noreferrer">Open live site ↗</a>}
            <button type="button" onClick={() => step(-1)}>← Previous</button>
            <button type="button" onClick={() => step(1)}>Next →</button>
            <button type="button" onClick={() => dialog.current?.close()}>Close</button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
