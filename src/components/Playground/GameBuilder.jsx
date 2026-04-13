import React, { useState } from 'react';
import { Box, Play } from 'lucide-react';

const topics = ["Global Warming", "Pythagoras Theorem", "Ancient Egypt"];
const levels = ["9th Grade", "10th Grade", "College Student"];
const formats = ["Bullet Points", "Short Essay", "Table"];

const GameBuilder = ({ onComplete }) => {
  const [selections, setSelections] = useState({ topic: '', level: '', format: '' });
  const [output, setOutput] = useState('');

  const handleBuild = () => {
    if (!selections.topic || !selections.level || !selections.format) return;
    const final = `Explain ${selections.topic} for a ${selections.level} in the form of a ${selections.format}.`;
    setOutput(final);
    setTimeout(() => {
      onComplete(10);
      setSelections({ topic: '', level: '', format: '' });
      setOutput('');
    }, 3000);
  };

  return (
    <div className="game-card">
      <h3>Prompt Builder Game</h3>
      <p className="game-desc">Build a perfect prompt by selecting the right pieces.</p>
      
      <div className="builder-grid">
        <div className="select-group">
          <label>Topic</label>
          <select value={selections.topic} onChange={(e) => setSelections({...selections, topic: e.target.value})}>
            <option value="">Select Topic</option>
            {topics.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="select-group">
          <label>Target Level</label>
          <select value={selections.level} onChange={(e) => setSelections({...selections, level: e.target.value})}>
            <option value="">Select Level</option>
            {levels.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div className="select-group">
          <label>Desired Format</label>
          <select value={selections.format} onChange={(e) => setSelections({...selections, format: e.target.value})}>
            <option value="">Select Format</option>
            {formats.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
      </div>

      <button onClick={handleBuild} className="game-btn build">
        <Play size={18} /> Build Prompt
      </button>

      {output && (
        <div className="output-preview">
          <h4>Generated Prompt:</h4>
          <p>{output}</p>
          <div className="success-badge">+10 XP Earned!</div>
        </div>
      )}
    </div>
  );
};

export default GameBuilder;
