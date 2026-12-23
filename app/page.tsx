import ContactForm from "@/components/ContactForm";
import CountUp from "@/components/CountUp";
import Effects from "@/components/Effects";
import Header from "@/components/Header";
import Projects from "@/components/Projects";
import RotatingWord from "@/components/RotatingWord";
import { cv, education, email, github, jobs, leadership, linkedin, skills, stats, tech } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Effects />
      <Header />
      <main id="top">
        <div className="wrap hero">
          <div className="blob x" />
          <div className="blob y" />
          <p className="tag">Senior Frontend Developer &amp; Team Lead · Lahore</p>
          <h1>
            <span className="l">I build</span>
            <span className="l"><RotatingWord /></span>
          </h1>
          <p className="lead">5+ years building React, Next.js and Node.js products for travel, finance and business. I lead the team from first sprint to release.</p>
          <div className="btns">
            <a className="btn main" href="#projects">View my work</a>
            <a className="btn" href="#contact">Hire me</a>
            <a className="btn" href={cv} download>Download CV</a>
          </div>
        </div>

        <div className="wrap stats rv">
          {stats.map((s) => (
            <div key={s.label}>
              <b><CountUp value={s.value} />{s.suffix}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="marq" aria-hidden="true">
          <div>{[...tech, ...tech].map((t, i) => <span key={i}>{t}</span>)}</div>
        </div>

        <div className="wrap">
          <Projects />

          <section id="leadership" className="rv">
            <h2>How I <span className="grad">lead</span></h2>
            <p className="sub">What my team gets from me.</p>
            <div className="box">
              {leadership.map((l) => <div key={l.title}><h3>{l.title}</h3><p>{l.text}</p></div>)}
            </div>
          </section>

          <section id="experience">
            <h2 style={{ marginBottom: 28 }}>Experience</h2>
            <ol className="jobs">
              {jobs.map((j) => (
                <li className="rv" key={j.company}>
                  <p className="when">{j.when}</p>
                  <h3>{j.role}</h3>
                  <p className="co">{j.company}</p>
                  <p>{j.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="skills" className="rv">
            <h2 style={{ marginBottom: 28 }}>Skills</h2>
            <div className="box">
              {skills.map((s) => <div key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>)}
            </div>
          </section>

          <section id="education" className="rv">
            <h2 style={{ marginBottom: 28 }}>Education</h2>
            <div className="box">
              {education.map((e) => <div key={e.title}><h3>{e.title}</h3><p>{e.text}</p></div>)}
            </div>
          </section>

          <div id="contact" className="cta rv">
            <h2>Let&apos;s build <span className="grad">something good</span></h2>
            <p className="sub">Send me a message about frontend or team lead roles.</p>
            <ContactForm />
            <div className="btns">
              <a className="btn" href={`mailto:${email}`}>{email}</a>
              <a className="btn" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="btn" href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="btn" href={cv} download>Download CV</a>
            </div>
          </div>
        </div>
      </main>
      <footer>© {new Date().getFullYear()} Mati ur Rehman</footer>
    </>
  );
}
