import React from 'react';
import { FlaskConical } from 'lucide-react';
import DynamicLearningModule from '../components/Common/DynamicLearningModule';

const ScienceAIPractice = () => {
    return (
        <div className="page-container">
            <div className="hero card mb-8">
                <h1 className="hero-title text-gradient">Science AI Practice</h1>
                <p className="hero-desc">Discover how to explore complex science topics by guiding the AI correctly.</p>
            </div>

            <div className="content-grid two-cols">
                <DynamicLearningModule category="science" icon={<FlaskConical size={24} />} />
            </div>
        </div>
    );
};

export default ScienceAIPractice;
