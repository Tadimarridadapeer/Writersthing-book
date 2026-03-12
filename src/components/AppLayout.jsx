import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home, Terminal, Compass, Layout } from 'lucide-react';
import '../styles/global.css';

// Layout Component with Navigation
const AppLayout = ({ children }) => {
  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="brand">
            <img src="/logo.png" alt="WritersThing Logo" className="brand-logo" />
          </Link>
          <div className="nav-links">
            <Link to="/" className="nav-link"><Home size={18} /> Home</Link>
            <Link to="/learn-prompting" className="nav-link"><Compass size={18} /> Learn Prompting</Link>
            <Link to="/playground" className="nav-link"><Terminal size={18} /> Playground</Link>
          </div>
        </div>
      </nav>

      <main className="main-content">
        {children}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <img src="/logo.png" alt="WritersThing Logo" className="footer-logo" />
          <p>&copy; {new Date().getFullYear()} WritersThing - Learn AI Prompting Responsibly</p>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;
