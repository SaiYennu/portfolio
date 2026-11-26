import { useState, type FormEvent } from 'react';
import { ArrowDown, BookOpen, ClipboardList, Code2, Database, Download, GraduationCap, Mail, MapPin, MessageCircle, PanelsTopLeft, Server, Wrench } from 'lucide-react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';

const resumeUrl = import.meta.env.BASE_URL + 'resume.pdf';
const portraitUrl = import.meta.env.BASE_URL + 'portrait.jpg';
const email = 'mailto:saiyennu29@gmail.com';
const web3FormsAccessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() || '87e4db9f-2cda-4c38-997c-f4147ad1e4aa';
const contactFeedback = {
  idle: web3FormsAccessKey ? 'I’ll use your email address to reply.' : 'Review and send the draft from your email app.',
  sending: 'Sending your message…',
  sent: 'Thanks, your message was sent.',
  error: <>I couldn’t confirm delivery. Try again or <a href={email}>email me directly</a>.</>,
  draft: <>If a draft didn’t open, <a href={email}>email me directly</a>.</>,
};

const skillGroups = [
  { name: 'Frontend', icon: PanelsTopLeft, skills: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { name: 'Backend', icon: Server, skills: ['Java', 'Spring Boot', 'Spring MVC', 'REST APIs'] },
  { name: 'Data & Persistence', icon: Database, skills: ['MySQL', 'SQL', 'Spring Data JPA', 'JDBC'] },
  { name: 'Developer Tools', icon: Wrench, skills: ['Git', 'GitHub', 'Maven', 'Postman'] },
];

const education = [
  {
    institution: 'Centurion University of Technology and Management',
    qualification: 'B.Tech in Computer Science and Engineering',
    dates: 'Aug 2021 – May 2025',
    result: 'CGPA 8.44 / 10',
  },
  {
    institution: 'Sri Chaitanya Junior College',
    qualification: 'Intermediate · Mathematics, Physics, and Chemistry',
    dates: 'Jun 2019 – May 2021',
    result: 'Marks 899 / 1000',
  },
  {
    institution: 'Geetanjali High School',
    qualification: 'Secondary Education',
    dates: 'Jun 2018 – May 2019',
    result: 'CGPA 9.0 / 10',
  },
];

const projects = [
  {
    name: 'Library Management System',
    description: 'Search the catalog, check book availability, and track issues and returns.',
    technologies: ['React', 'Spring Boot', 'MySQL'],
    icon: BookOpen,
  },
  {
    name: 'Quiz Application',
    description: 'Take multiple-choice quizzes with answer validation and automatic scoring.',
    technologies: ['Core Java', 'JDBC', 'SQL'],
    icon: ClipboardList,
  },
];

export default function Portfolio() {
  const [contactStatus, setContactStatus] = useState<keyof typeof contactFeedback>('idle');
  const isSending = contactStatus === 'sending';
  const submitLabel = web3FormsAccessKey ? 'Send message' : 'Open email draft';
  const reducedMotion = useReducedMotion();

  function reveal(delay = 0) {
    return {
      initial: reducedMotion ? false as const : { opacity: 0, y: 18 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : delay },
    };
  }

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get('name') ?? '').trim();
    const replyEmail = String(fields.get('email') ?? '').trim();
    const message = String(fields.get('message') ?? '').trim();

    if (!web3FormsAccessKey) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${replyEmail}\n\n${message}`);
      setContactStatus('draft');
      window.location.href = `${email}?subject=${subject}&body=${body}`;
      return;
    }

    fields.set('access_key', web3FormsAccessKey);
    fields.set('name', name);
    fields.set('email', replyEmail);
    fields.set('message', message);
    fields.set('subject', 'New portfolio enquiry');
    fields.set('from_name', 'Yennu Sai Portfolio');
    setContactStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fields,
        signal: AbortSignal.timeout(15_000),
      });
      const result: { success?: boolean } = response.ok ? await response.json() : {};
      if (result.success !== true) {
        setContactStatus('error');
        return;
      }

      form.reset();
      setContactStatus('sent');
    } catch {
      setContactStatus('error');
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <header className="site-header">
        <div className="shell navigation">
          <a className="wordmark" href="#home"><span aria-hidden="true">YS</span> Yennu Sai</a>
          <nav aria-label="Main navigation">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="home" className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="intro">
            <motion.p className="role" {...reveal()}>Java Full-Stack Developer</motion.p>
            <motion.h1 id="hero-title" {...reveal(0.08)}>Yennu <span>Sai.</span></motion.h1>
            <motion.p className="intro-copy" {...reveal(0.16)}>
              I build web applications with React, Spring Boot, and MySQL, from the user interface to the database.
            </motion.p>
            <motion.div className="actions" {...reveal(0.24)}>
              <a className="button primary" href="#projects">View projects <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="button secondary" href={resumeUrl}>View résumé <Download size={17} aria-hidden="true" /></a>
            </motion.div>
          </div>

          <motion.figure className="portrait-panel" {...reveal(0.12)}>
            <div className="portrait-frame">
              <img src={portraitUrl} alt="Yennu Sai wearing a light-blue blazer" width={1159} height={1159} fetchPriority="high" />
            </div>
            <figcaption><MapPin size={16} aria-hidden="true" /> Hyderabad, India</figcaption>
          </motion.figure>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <h2 id="projects-title">Selected projects</h2>
          <div className="project-grid">
            {projects.map(({ name, description, technologies, icon: Icon }, index) => (
              <motion.article
                className="project"
                key={name}
                initial={reducedMotion ? false : { opacity: 0.7, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.1 }}
              >
                <span className="project-icon"><Icon size={23} aria-hidden="true" /></span>
                <h3>{name}</h3>
                <p>{description}</p>
                <ul className="tech" aria-label="Technologies">
                  {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-title">
          <h2 id="skills-title">Technical skills</h2>
          <div className="project-grid skills-grid">
            {skillGroups.map(({ name, icon: Icon, skills }, index) => (
              <motion.article
                className="project skill-card"
                key={name}
                initial={reducedMotion ? false : { opacity: 0.7, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.08 }}
              >
                <div className="skill-heading">
                  <span className="project-icon"><Icon size={21} aria-hidden="true" /></span>
                  <h3>{name}</h3>
                </div>
                <ul className="tech">
                  {skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="about" className="section about" aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <p>I completed my B.Tech in Computer Science and Engineering at Centurion University of Technology and Management. My projects span React interfaces, Spring Boot APIs, and Java applications backed by SQL.</p>
        </section>

        <section id="education" className="section" aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <ul className="education-list">
            {education.map(({ institution, qualification, dates, result }) => (
              <li className="education-row" key={institution}>
                <span className="project-icon"><GraduationCap size={22} aria-hidden="true" /></span>
                <div>
                  <h3>{qualification}</h3>
                  <p>{institution}</p>
                </div>
                <div className="education-meta">
                  <p>{dates}</p>
                  <strong>{result}</strong>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <footer id="contact" className="section contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Get in touch</h2>
            <p>Have a role or project in mind? Send me a message.</p>
            <div className="actions">
              <a className="button secondary" href={email}><Mail size={17} aria-hidden="true" /> Email me directly</a>
              <a className="button secondary" href="https://github.com/saiyennu"><Code2 size={17} aria-hidden="true" /> GitHub</a>
              <a className="button secondary" href="https://www.linkedin.com/in/sai-yennu-java-developer/">LinkedIn</a>
              <a className="button secondary" href="https://wa.me/918790782833" target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" /> WhatsApp</a>
            </div>
          </div>
          <form className="contact-form" onSubmit={submitContact} onChange={() => setContactStatus('idle')}>
            <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
            <div className="form-row">
              <label htmlFor="contact-name">Name
                <input id="contact-name" name="name" autoComplete="name" required readOnly={isSending} maxLength={100} pattern={String.raw`.*\S.*`} />
              </label>
              <label htmlFor="contact-email">Email
                <input id="contact-email" name="email" type="email" autoComplete="email" required readOnly={isSending} maxLength={254} />
              </label>
            </div>
            <label htmlFor="contact-message">Message
              <textarea id="contact-message" name="message" rows={5} required readOnly={isSending} maxLength={1500}
                onChange={(event) => event.currentTarget.setCustomValidity(event.currentTarget.value.trim() ? '' : 'Enter a message.')} />
            </label>
            <button className="button primary" type="submit" disabled={isSending} aria-describedby="contact-help">
              <Mail size={17} aria-hidden="true" /> {isSending ? 'Sending…' : submitLabel}
            </button>
            <p id="contact-help" role="status">{contactFeedback[contactStatus]}</p>
          </form>
        </footer>
      </main>
    </MotionConfig>
  );
}
