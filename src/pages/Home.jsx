import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calculator, FlaskConical, PenTool, Lightbulb, Compass, Code, ArrowRight } from 'lucide-react';
import '../styles/Home.css';

const Home = () => {
    const modules = [
        { title: "Math AI Practice", icon: <Calculator />, link: "/math-ai", desc: "Learn to ask AI math questions." },
        { title: "Science AI Practice", icon: <FlaskConical />, link: "/science-ai", desc: "Explore science topics with AI." },
        { title: "Homework Helper", icon: <PenTool />, link: "/homework-ai", desc: "Get help without cheating." },
        { title: "Prompt Challenges", icon: <Lightbulb />, link: "/prompt-challenge", desc: "Test your skills." },
        { title: "AI Tools Learning", icon: <Compass />, link: "/ai-tools", desc: "Discover responsible AI tools." },
        { title: "Build Your AI Project", icon: <Code />, link: "/build-your-project", desc: "Create your own web app." }
    ];

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero fade-in-up">
                <div className="hero-content">
                    <h1 className="hero-title">Learn AI the <span className="text-gradient">Smart Way</span></h1>
                    <h2 className="hero-subtitle">Practice AI Prompting with WritersThing</h2>
                    <p className="hero-desc">
                        Scan the QR codes in the PROMPT SMART book and start learning how to use AI for your studies.
                    </p>
                    <div className="hero-buttons-centered">
                        <Link to="/learn-prompting" className="btn-primary btn-glow">
                            Start Learning <ArrowRight size={18} />
                        </Link>
                        <Link to="/playground" className="btn-secondary">
                            Try Prompt Playground
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="about-section card">
                <div className="about-content">
                    <BookOpen className="about-icon" size={40} />
                    <div>
                        <h3>About Prompt Smart</h3>
                        <p>This platform supports the PROMPT SMART book, designed for 9th and 10th-grade students to learn how to use AI responsibly and effectively for mathematics, science, and overall academic growth.</p>
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className="how-it-works">
                <h3 className="section-title">How QR Learning Works</h3>
                <div className="steps-container">
                    <div className="step-card card">
                        <div className="step-number">1</div>
                        <h4>Read the Book</h4>
                        <p>Learn the foundations of good prompting in PROMPT SMART.</p>
                    </div>
                    <div className="step-card card">
                        <div className="step-number">2</div>
                        <h4>Scan QR Codes</h4>
                        <p>Find QR codes throughout the chapters for interactive practice.</p>
                    </div>
                    <div className="step-card card">
                        <div className="step-number">3</div>
                        <h4>Practice Here</h4>
                        <p>Use the WritersThing platform to test prompts and hone your skills.</p>
                    </div>
                </div>
            </section>

            {/* Learning Modules */}
            <section className="modules-section">
                <h3 className="section-title">Learning Modules</h3>
                <div className="modules-grid">
                    {modules.map((mod, index) => (
                        <Link to={mod.link} key={index} className="module-card card">
                            <div className="module-icon">{mod.icon}</div>
                            <h4>{mod.title}</h4>
                            <p>{mod.desc}</p>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Showcase */}
            <section className="showcase-section card fade-in">
                <h3 className="section-title">Student Project Showcase</h3>
                <p className="textAlign-center">Try this fully interactive AI-powered learning tool built right into the platform!</p>
                <div className="showcase-flex">
                    <Link to="/quiz-generator" className="project-card-premium">
                        <div className="project-badge">Featured Project</div>
                        <span className="project-icon">🧠</span>
                        <h4>Quiz Generator AI</h4>
                        <p>Generate instant quizzes on any topic using AI logic.</p>
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
