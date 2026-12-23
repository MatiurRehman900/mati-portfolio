export type Project = {
  name: string;
  url: string | null;
  category: string;
  stack: string;
  text: string;
  image: string | null; // e.g. "/images/jojoos.jpg" (put the file in public/images)
};

export const projects: Project[] = [
  {
    "name": "Book Air Ticket",
    "url": "https://agent.bookairticket.pk",
    "category": "travel",
    "stack": "Next.js",
    "text": "B2B flight booking system built from scratch for travel agents: multi-city search, real-time pricing and a step-by-step booking flow.",
    "image": "/images/book-air-ticket.jpg"
  },
  {
    "name": "SpendSail",
    "url": "https://www.spendsail.com",
    "category": "business",
    "stack": "React.js",
    "text": "Contributed to an enterprise expense management system for ADCS (USA): expense tracking, approval workflows and financial reporting.",
    "image": "/images/spendsail.jpg"
  },
  {
    "name": "AiPay247",
    "url": "https://aipay247.com",
    "category": "finance",
    "stack": "Next.js · Laravel APIs",
    "text": "Interfaces for a USDT TRC20 payment gateway: deposits, withdrawals, P2P and transaction tracking.",
    "image": "/images/aipay247.jpg"
  },
  {
    "name": "JOJOOS",
    "url": "https://jojoos.com/login",
    "category": "business",
    "stack": "React.js",
    "text": "HR management system with employee management, role-based access and attendance tracking.",
    "image": "/images/jojoos.jpg"
  },
  {
    "name": "101 Helpdesk",
    "url": "https://101helpdesk.com",
    "category": "business",
    "stack": "Next.js · Node.js",
    "text": "Full-stack ticketing portal with Jira-style workflows: boards and backlog, labels, due dates, linked tickets, inline editing and Excel export.",
    "image": "/images/101-helpdesk.jpg"
  },
  {
    "name": "HR Talenta",
    "url": null,
    "category": "business",
    "stack": "React · Node.js · Express · MongoDB",
    "text": "Applicant tracking system: job requisitions, candidate pipeline, interviews and offers, CV parsing (PDF and Word) with ATS ranking, role-based permissions and an audit log.",
    "image": "/images/hr-talenta.jpg"
  },
  {
    "name": "CT Helpdesk",
    "url": "https://helpdesk.compilex.it.com",
    "category": "business",
    "stack": "React · Node.js · PostgreSQL",
    "text": "Internal asset management system: asset inventory, employee asset requests with an approval flow, asset and support tickets, and real-time ticket chat over Socket.io.",
    "image": "/images/ct-helpdesk.jpg"
  },
  {
    "name": "I Want It You Got It",
    "url": "https://iwantityougotit.com",
    "category": "market",
    "stack": "Next.js",
    "text": "Reverse classifieds marketplace: buyers post what they want and sellers respond with offers.",
    "image": "/images/i-want-it-you-got-it.jpg"
  },
  {
    "name": "The Tutor",
    "url": "https://thetutor.me",
    "category": "market",
    "stack": "React.js",
    "text": "Responsive online tutoring platform connecting students and tutors.",
    "image": "/images/the-tutor.jpg"
  },
  {
    "name": "Safety Tracker",
    "url": "https://safetytracker.app",
    "category": "business",
    "stack": "React.js",
    "text": "Responsive frontend UI for a safety and compliance tracking platform.",
    "image": "/images/safety-tracker.jpg"
  },
  {
    "name": "AFD Portal",
    "url": null,
    "category": "business",
    "stack": "React.js",
    "text": "B2B portal for architects, builders and remodelers: project management, documents and client collaboration.",
    "image": null
  },
  {
    "name": "Lima Travels",
    "url": "https://limatravelstours.com",
    "category": "travel",
    "stack": "Web platform",
    "text": "Integrated the organisation workflow for travel agency operations and user management.",
    "image": "/images/lima-travels.jpg"
  },
  {
    "name": "iSky9",
    "url": "https://isky9.com",
    "category": "web",
    "stack": "Next.js · Express · PostgreSQL",
    "text": "Replaced a WordPress site with a custom CMS: admin panel with a rich-text editor, and migration of 39 blog posts, 27 case studies, 679 media files and 51 redirects.",
    "image": "/images/isky9.jpg"
  },
  {
    "name": "101API",
    "url": "https://101api.online",
    "category": "web",
    "stack": "Next.js · GSAP",
    "text": "Rebuilt a WordPress website in the Next.js App Router with the original design, GSAP animations and SMTP contact and newsletter forms.",
    "image": "/images/101api.jpg"
  },
  {
    "name": "Corinthia",
    "url": "https://corinthia.vercel.app",
    "category": "web",
    "stack": "React.js",
    "text": "Frontend UI design for a clinic website. Work in progress.",
    "image": "/images/corinthia.jpg"
  }

];

export const filters = [
  {
    "key": "all",
    "label": "All"
  },
  {
    "key": "travel",
    "label": "Travel"
  },
  {
    "key": "finance",
    "label": "Fintech"
  },
  {
    "key": "business",
    "label": "Business tools"
  },
  {
    "key": "market",
    "label": "Marketplaces"
  },
  {
    "key": "web",
    "label": "Websites"
  }
];

export const jobs = [
  {
    "when": "Aug 2025 – Present",
    "role": "Senior Frontend Developer and Team Lead",
    "company": "Compilex Technologies",
    "text": "Lead a team of 3 developers delivering React and Next.js applications. Review code, define standards and reusable component libraries, run sprint planning and releases."
  },
  {
    "when": "Jan 2025 – Jul 2025 · Remote",
    "role": "Senior Frontend Developer and Team Lead",
    "company": "Softfinity Solutions",
    "text": "Led a team of 3 developers. Oversaw end-to-end production, hiring, onboarding and performance evaluations."
  },
  {
    "when": "Mar 2023 – Dec 2025",
    "role": "Frontend Developer and Team Lead",
    "company": "Binary Brix Pvt Ltd",
    "text": "Led a team of 2 developers. Built React.js interfaces, integrated REST APIs and turned Figma designs into responsive layouts."
  },
  {
    "when": "Dec 2021 – Feb 2023",
    "role": "Frontend Developer",
    "company": "ZAM Studios",
    "text": "Developed responsive, cross-browser websites with HTML, CSS and JavaScript."
  }
];

export const skills = [
  {
    "title": "Frontend",
    "text": "JavaScript (ES6+), TypeScript, React.js, Next.js, Vite, HTML5, CSS3, jQuery"
  },
  {
    "title": "UI",
    "text": "Tailwind CSS, Mantine UI, MUI, Chakra UI, Bootstrap, GSAP, Figma to HTML, responsive design"
  },
  {
    "title": "State and data",
    "text": "Redux Toolkit Query, TanStack Query, Formik, React Hook Form, REST APIs, Socket.io, payment integration"
  },
  {
    "title": "Backend",
    "text": "Node.js, Express, MongoDB (Mongoose), PostgreSQL (Sequelize), JWT authentication, Nodemailer"
  },
  {
    "title": "Testing and deployment",
    "text": "Vitest, Playwright, Git, GitHub, GitLab, Bitbucket, Postman, AWS CodeBuild, Vercel, Netlify, Hostinger, Claude"
  }
];

export const leadership = [
  {
    "title": "Code review",
    "text": "I review my team's code and show where a custom hook, a reusable component or a shared utility would make it cleaner."
  },
  {
    "title": "Mentorship",
    "text": "I have hired 3 developers and mentored them from the ground up."
  },
  {
    "title": "Delivery",
    "text": "I plan sprints, coordinate releases and connect design, frontend, backend and QA."
  }
];

export const tech = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Socket.io",
  "Redux Toolkit Query",
  "TanStack Query",
  "Mantine UI",
  "Tailwind CSS",
  "MUI",
  "Chakra UI",
  "Bootstrap",
  "REST APIs",
  "Vercel"
];

export const stats = [
  { value: 5, suffix: "+", label: "years of experience" },
  { value: projects.length, suffix: "+", label: "projects" },
  { value: 3, suffix: "", label: "developers in my current team" },
  { value: 3, suffix: "", label: "developers hired and mentored" },
];

export const email = "mati.rehman054@gmail.com";
export const linkedin = "https://www.linkedin.com/in/mati-ur-rehman-409736175";
export const github = "https://github.com/MatiurRehman900";
export const siteUrl = "https://matiurrehman.vercel.app";
export const cv = "/mati-ur-rehman-cv.pdf";

export const education = [
  { title: "BS Computer Science", text: "University of South Asia, Lahore · Sep 2018 – May 2022" },
  { title: "ICS (Physics)", text: "Government Civil Lines College, Lahore · Aug 2016 – Jul 2018" },
  { title: "Web Development certification", text: "HOP" },
];
