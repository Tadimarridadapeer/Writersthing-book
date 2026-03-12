import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AppLayout from './components/AppLayout';

// Pages
import Home from './pages/Home';
import LearnPrompting from './pages/LearnPrompting';
import MathAI from './pages/MathAI';
import ScienceAI from './pages/ScienceAI';
import HomeworkAI from './pages/HomeworkAI';
import PromptChallenge from './pages/PromptChallenge';
import AITools from './pages/AITools';
import BuildProject from './pages/BuildProject';
import Playground from './pages/Playground';
import QRResolver from './pages/QRResolver';
import AdminSection from './pages/AdminSection';
import QuizGenerator from './pages/QuizGenerator';

// Styles
import './styles/LearnPrompting.css';
import './styles/Playground.css';
import './styles/QuizGenerator.css';

function App() {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/learn-prompting" element={<LearnPrompting />} />
          <Route path="/math-ai" element={<MathAI />} />
          <Route path="/science-ai" element={<ScienceAI />} />
          <Route path="/homework-ai" element={<HomeworkAI />} />
          <Route path="/prompt-challenge" element={<PromptChallenge />} />
          <Route path="/ai-tools" element={<AITools />} />
          <Route path="/build-your-project" element={<BuildProject />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/quiz-generator" element={<QuizGenerator />} />

          {/* Admin Routing */}
          <Route path="/admin" element={<AdminSection />} />

          {/* Dynamic QR Routing */}
          <Route path="/qr/:slug" element={<QRResolver />} />

          <Route path="*" element={
            <div className="card text-center py-12">
              <h2 className="text-4xl font-bold mb-4 text-primary">404</h2>
              <p className="text-xl text-slate-600 mb-6">This page could not be found.</p>
              <Link to="/" className="btn-primary">Return Home</Link>
            </div>
          } />
        </Routes>
      </AppLayout>
    </Router>
  );
}

export default App;
