import React from 'react';
import { Calculator } from 'lucide-react';
import DynamicLearningModule from '../components/Common/DynamicLearningModule';

const MathAIPractice = () => {
    return (
        <div className="page-container">
            <div className="hero card mb-8">
                <h1 className="hero-title text-gradient">Mathematics AI Practice</h1>
                <p className="hero-desc">Learn how to ask AI math questions the right way without just copying answers.</p>
            </div>

            <div className="content-grid">
                <DynamicLearningModule category="math" icon={<Calculator size={24} />} />
            </div>
        </div>
    );
};

export default MathAIPractice;
