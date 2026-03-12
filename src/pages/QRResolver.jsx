import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Loader } from 'lucide-react';

const QRResolver = () => {
    const { slug } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        // Map QR slugs to internal routes
        const routeMap = {
            'math': '/math-ai',
            'science': '/science-ai',
            'prompt-basics': '/learn-prompting',
            'homework': '/homework-ai',
            'project': '/build-your-project',
            'tools': '/ai-tools',
            'challenge': '/prompt-challenge',
            'play': '/playground'
        };

        const timer = setTimeout(() => {
            const destination = routeMap[slug?.toLowerCase()];
            if (destination) {
                navigate(destination);
            } else {
                // Fallback if QR code is entirely unknown
                navigate('/');
            }
        }, 1500); // Small realistic delay to show the "scanning/resolving" UI

        return () => clearTimeout(timer);
    }, [slug, navigate]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-indigo-100 max-w-sm w-full">
                <Loader className="animate-spin text-primary mx-auto mb-4" size={48} />
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Scanning QR Code...</h2>
                <p className="text-slate-500">Redirecting you to the activity for: <span className="font-mono bg-slate-100 px-2 rounded text-indigo-600">{slug}</span></p>
            </div>
        </div>
    );
};

export default QRResolver;
