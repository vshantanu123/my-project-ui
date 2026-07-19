import '../assets/css/About.css'

function About() {
    return (
        <div className="about-page">
            <section className="about-hero">
                <span className="about-badge">About</span>
                <h1 className="about-title">What is <span className="about-gradient">MyApp</span>?</h1>
                <p className="about-subtitle">
                    A smart Q&amp;A platform that connects your questions to intelligent answers,
                    powered by a modern React frontend and a backend built for learning.
                </p>
            </section>

            <div className="about-cards">
                <div className="about-card">
                    <div className="about-card-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"/>
                            <line x1="12" y1="8" x2="12" y2="12"/>
                            <line x1="12" y1="16" x2="12.01" y2="16"/>
                        </svg>
                    </div>
                    <h3 className="about-card-title">Purpose</h3>
                    <p className="about-card-text">
                        MyApp is built as a final course project to explore full-stack development —
                        combining a React/TypeScript UI with a RESTful backend.
                    </p>
                </div>

                <div className="about-card">
                    <div className="about-card-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="16 18 22 12 16 6"/>
                            <polyline points="8 6 2 12 8 18"/>
                        </svg>
                    </div>
                    <h3 className="about-card-title">Tech Stack</h3>
                    <p className="about-card-text">
                        React 19, TypeScript, React Router, Bootstrap 5, and Vite — chosen for
                        developer experience and production-grade reliability.
                    </p>
                </div>

                <div className="about-card">
                    <div className="about-card-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                            <circle cx="9" cy="7" r="4"/>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                        </svg>
                    </div>
                    <h3 className="about-card-title">Built For</h3>
                    <p className="about-card-text">
                        Students and learners who want a clean interface to ask questions and get
                        meaningful, structured responses from an AI-powered backend.
                    </p>
                </div>
            </div>

            <div className="about-divider" />

            <section className="about-contact">
                <p className="about-contact-label">Questions or feedback?</p>
                <a className="about-contact-link" href="mailto:shanjob09@gmail.com">
                    shanjob09@gmail.com
                </a>
            </section>
        </div>
    )
}

export default About
