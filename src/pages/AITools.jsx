import React from 'react';
import { Compass, Sparkles, Brain, Image as ImageIcon, Layout } from 'lucide-react';

const AITools = () => {
    const tools = [
        { name: "ChatGPT / Claude", icon: <Brain />, desc: "Great for text generation, brainstorming, and acting as a conversational tutor.", type: "Text & Logic" },
        { name: "Antigravity", icon: <Sparkles />, desc: "An advanced coding assistant for building entire applications from instructions.", type: "Coding" },
        { name: "Midjourney / DALL-E", icon: <ImageIcon />, desc: "Creates images from text descriptions. Great for art projects or presentations.", type: "Images" },
        { name: "Website AI", icon: <Layout />, desc: "Generates UI layouts and web structural components quickly.", type: "Design" }
    ];

    return (
        <div className="page-container">
            <div className="hero card">
                <h1 className="hero-title text-gradient">AI Tools Learning</h1>
                <p className="hero-desc">An introduction to the different types of AI tools available to students.</p>
            </div>

            <section className="card">
                <h2 className="section-title"><Compass className="inline-icon" /> Landscape of AI</h2>
                <p className="mb-6 text-center text-slate-600 max-w-2xl mx-auto">Different problems require different tools. Learning which AI to use for a specific task is just as important as knowing how to write the prompt.</p>

                <div className="modules-grid">
                    {tools.map((tool, idx) => (
                        <div key={idx} className="module-card card">
                            <div className="module-icon">{tool.icon}</div>
                            <span className="text-xs font-bold uppercase tracking-wider text-primary mb-2">{tool.type}</span>
                            <h4>{tool.name}</h4>
                            <p className="mt-2 text-sm">{tool.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="card bg-red-50 border-red-100">
                <h3 className="section-title text-red-800">Safety & Responsibility</h3>
                <ul className="list-disc list-inside space-y-2 text-red-900 ml-4">
                    <li><strong>Never share personal information</strong> (name, address, passwords) with AI tools.</li>
                    <li><strong>Verify facts</strong>. AI can "hallucinate" and confidently give wrong answers. Always double-check historical and scientific facts.</li>
                    <li><strong>Check your school's policy</strong> regarding AI usage on assignments.</li>
                </ul>
            </section>
        </div>
    );
};

export default AITools;
