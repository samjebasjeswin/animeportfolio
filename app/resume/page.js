'use client'

import Link from 'next/link'
import './resume.css'

const SKILL_GROUPS = [
    {
        label: 'Frontend',
        items: 'Next.js, React.js, HTML, CSS, JavaScript, TailwindCSS',
    },
    {
        label: 'Backend & Cloud',
        items: 'Python, PHP, MySQL, PostgreSQL, REST APIs, GraphQL, Webhooks, AWS S3, CRM Integrations',
    },
    {
        label: 'AI & Computer Vision',
        items: 'OpenCV, TensorFlow, MediaPipe, Tesseract, Pandas',
    },
    {
        label: 'Tools & SEO',
        items: 'Git, GitHub, VS Code, Postman, DevTools, Ahrefs, SEO Tools',
    },
]

const RESUME_PROJECTS = [
    {
        name: 'Valvesonly Europe',
        year: '2026',
        url: 'https://www.valvesonlyeurope.com/',
        urlLabel: 'valvesonlyeurope.com',
        description: 'Multi-product German & English industrial valve platform with EN/DIN & API catalogs.',
        stack: 'React.js, Next.js, CRM, REST API, Webhooks, AWS S3, MySQL, DE & EN',
    },
    {
        name: 'SVR Global',
        year: '2026',
        url: 'https://www.svrglobal.net/',
        urlLabel: 'svrglobal.net',
        description: 'Multi-product global industrial valve export platform for Gate, Globe, Ball & Control valves.',
        stack: 'React.js, Next.js, CRM, REST API, Webhooks, AWS S3, MySQL',
    },
    {
        name: 'Valves Only',
        year: '2026',
        url: 'https://valvesonly.com/',
        urlLabel: 'valvesonly.com',
        description: 'Multi-product US industrial valve supplier platform with structured catalogs & SEO.',
        stack: 'React.js, Next.js, CRM, REST API, Webhooks, AWS S3, MySQL',
    },
    {
        name: 'EuroValve Italia',
        year: '2026',
        url: 'https://www.eurovalveitalia.com/en/',
        urlLabel: 'eurovalveitalia.com',
        description: 'Multi-product English & Italian platform for an Italian industrial valve manufacturer.',
        stack: 'React.js, Next.js, CRM, REST API, Webhooks, AWS S3, MySQL, EN & IT',
    },
    {
        name: 'KRELSON - Pipes, Fittings & Flanges',
        url: 'https://www.krelson.com/',
        urlLabel: 'krelson.com',
        description: 'High-performance B2B industrial e-commerce platform with precision specs & bulk enquiry.',
        stack: 'Next.js, B2B, Industrial, E-commerce',
    },
    {
        name: 'African Valve',
        url: 'https://africanvalve.com',
        urlLabel: 'africanvalve.com',
        description: 'Industrial ecosystem integrating Next.js frontend with headless WordPress via GraphQL.',
        stack: 'Next.js, GraphQL, WordPress',
    },
    {
        name: 'Speciality Valve & UAE Valve',
        description: 'Custom PHP/WordPress backend logic, UI components, and SEO-optimized regional platforms.',
        stack: 'WordPress, PHP, CSS, SEO, Performance',
    },
    {
        name: 'ANPR Traffic Intelligence & Signal Gesture AI',
        description: 'Real-time license plate OCR pipeline and deep learning gesture recognition for autonomous vehicles.',
        stack: 'Python, OpenCV, Tesseract, Pandas, TensorFlow, MediaPipe',
    },
]

const CERTIFICATIONS = [
    'Software Engineer Internship — Workcohol',
    'Web Development Internship — Live Stream Technologies',
    'Ethical Hacking — Meithiran Learning Community',
    'Cyber Security — Coursera',
    'Cloud Computing — NPTEL',
    'Business Intelligence — Tableau',
    'IEEE Conference Participation — IEEE',
    'Certified Ethical Hacker — EC-Council Alternative',
]

export default function ResumePage() {
    return (
        <div className="resume-page-wrapper">
            <div className="resume-toolbar">
                <Link href="/" className="resume-back-link">
                    ← Back to Portfolio
                </Link>
                <div className="resume-toolbar-actions">
                    <a
                        href="/Samjebas-Jeswin-K-Resume.pdf"
                        download="Samjebas-Jeswin-K-Resume.pdf"
                        className="resume-back-link"
                    >
                        Download PDF
                    </a>
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="resume-print-btn"
                    >
                        Print / Save PDF
                    </button>
                </div>
            </div>

            <main className="resume-sheet">
                <header className="resume-header">
                    <h1 className="resume-name">SAMJEBAS JESWIN K</h1>
                    <p className="resume-role">WordPress &amp; Full-Stack Developer</p>
                    <div className="resume-contact-row">
                        <span><a href="mailto:jeswinsam287@gmail.com">jeswinsam287@gmail.com</a></span>
                        <span><a href="tel:+918925091475">+91 8925091475</a></span>
                        <span>
                            LinkedIn:{' '}
                            <a href="https://www.linkedin.com/in/samjebasjeswin-k-989b11350" target="_blank" rel="noopener noreferrer">
                                samjebasjeswin-k-989b11350
                            </a>
                        </span>
                        <span>
                            GitHub:{' '}
                            <a href="https://github.com/samjebas" target="_blank" rel="noopener noreferrer">
                                github.com/samjebas
                            </a>
                        </span>
                    </div>
                </header>

                <section className="resume-section">
                    <h2 className="resume-section-title">Professional Summary</h2>
                    <p className="resume-summary">
                        WordPress &amp; Full-Stack Developer with 1.5+ years of experience and 10+ deployed web platforms.
                        B.Tech CSE graduate specializing in scalable multi-product and multilingual B2B websites using
                        React.js, Next.js, REST APIs, GraphQL, Webhooks, CRM integrations, AWS S3, and MySQL,
                        with hands-on experience in SEO optimization (Ahrefs) and Python Computer Vision / AI systems.
                    </p>
                </section>

                <section className="resume-section">
                    <h2 className="resume-section-title">Experience</h2>

                    <div className="resume-entry">
                        <div className="resume-entry-header">
                            <h3 className="resume-entry-title">WordPress &amp; Full-Stack Developer</h3>
                            <span className="resume-entry-date">OCT 2025 – PRESENT</span>
                        </div>
                        <div className="resume-entry-sub">SVR Global Solutions India</div>
                        <ul className="resume-bullets">
                            <li>Joined as a Developer Trainee in October 2025 and transitioned to full-time developer in January 2026.</li>
                            <li>Architected and delivered multi-product industrial platforms (Valvesonly Europe, SVR Global, Valves Only, EuroValve Italia, KRELSON) using React.js, Next.js, REST APIs, GraphQL, and MySQL.</li>
                            <li>Integrated CRM enquiry pipelines, automated Webhooks, and AWS S3 asset storage, along with multilingual localizations (German/English and English/Italian) and Ahrefs SEO optimization.</li>
                        </ul>
                    </div>

                    <div className="resume-entry">
                        <div className="resume-entry-header">
                            <h3 className="resume-entry-title">Software Engineer Intern</h3>
                            <span className="resume-entry-date">JAN 2025 – MAR 2025</span>
                        </div>
                        <div className="resume-entry-sub">Workcohol | Chennai</div>
                        <ul className="resume-bullets">
                            <li>Contributed to production web applications using Python, Django, MySQL, and React.js within an agile team.</li>
                            <li>Built RESTful APIs, managed database integration, and improved application performance.</li>
                        </ul>
                    </div>

                    <div className="resume-entry">
                        <div className="resume-entry-header">
                            <h3 className="resume-entry-title">Web Development Intern</h3>
                            <span className="resume-entry-date">JUNE 2022 – JULY 2022</span>
                        </div>
                        <div className="resume-entry-sub">Live Stream Technologies | Coimbatore</div>
                        <ul className="resume-bullets">
                            <li>Built responsive web interfaces with HTML and CSS and developed Python/MySQL backend features including REST APIs and user authentication.</li>
                        </ul>
                    </div>
                </section>

                <section className="resume-section">
                    <h2 className="resume-section-title">Technical Skills</h2>
                    <div className="resume-skills-list">
                        {SKILL_GROUPS.map((group) => (
                            <div key={group.label} className="resume-skill-row">
                                <strong>{group.label}:</strong> {group.items}
                            </div>
                        ))}
                    </div>
                </section>

                <section className="resume-section">
                    <h2 className="resume-section-title">Selected Projects</h2>
                    <div className="resume-projects-grid">
                        {RESUME_PROJECTS.map((project) => (
                            <div key={project.name} className="resume-project-item">
                                <div className="resume-project-head">
                                    <span className="resume-project-name">
                                        {project.name}{project.year ? ` (${project.year})` : ''}
                                    </span>
                                    {project.url && (
                                        <a
                                            href={project.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="resume-project-link"
                                        >
                                            {project.urlLabel}
                                        </a>
                                    )}
                                </div>
                                <p className="resume-project-desc">{project.description}</p>
                                <div className="resume-project-stack">{project.stack}</div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="resume-section">
                    <h2 className="resume-section-title">Education</h2>
                    <div className="resume-entry">
                        <div className="resume-entry-header">
                            <h3 className="resume-entry-title">Bachelor of Technology (B.Tech) in Computer Science &amp; Engineering</h3>
                        </div>
                    </div>
                </section>

                <section className="resume-section">
                    <h2 className="resume-section-title">Certifications</h2>
                    <ul className="resume-certs-grid">
                        {CERTIFICATIONS.map((cert) => (
                            <li key={cert}>{cert}</li>
                        ))}
                    </ul>
                </section>
            </main>
        </div>
    )
}
