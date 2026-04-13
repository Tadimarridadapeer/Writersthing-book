import React from 'react';
import { PenTool } from 'lucide-react';
import DynamicLearningModule from '../components/Common/DynamicLearningModule';

const HomeworkAI = () => {
    return (
        <div className="page-container">
            <div className="hero card mb-8">
                <h1 className="hero-title text-gradient">Homework Helper</h1>
                <p className="hero-desc">How to ask AI for help instead of cheating.</p>
            </div>

            <div className="content-grid">
                <DynamicLearningModule category="writing" icon={<PenTool size={24} />} />
            </div>
        </div>
    );
};

export default HomeworkAI;
