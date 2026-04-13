import React, { useState } from 'react';
import { Award, Lock, Download, Eye, X } from 'lucide-react';
import CertificateTemplate from './CertificateTemplate';

const CertificateCard = ({ userName, xp, certData }) => {
    const isUnlocked = xp >= 700;
    const [showPreview, setShowPreview] = useState(false);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className={`certificate-card card ${isUnlocked ? 'unlocked' : 'locked'}`}>
            <div className="card-badge">
                {isUnlocked ? <Award className="icon-unlocked" /> : <Lock className="icon-locked" />}
            </div>
            
            <div className="card-info">
                <h4>Certificate Achievement</h4>
                {isUnlocked ? (
                    <p className="success-text">Congratulations! You have reached Master Level.</p>
                ) : (
                    <p className="locked-text">Reach 700 XP to unlock your official Prompt Master Certificate.</p>
                )}
            </div>

            {isUnlocked && (
                <div className="card-actions">
                    <button onClick={() => setShowPreview(true)} className="btn-preview">
                        <Eye size={18} /> Preview
                    </button>
                    <button onClick={handlePrint} className="btn-download">
                        <Download size={18} /> Download PDF
                    </button>
                </div>
            )}

            {showPreview && (
                <div className="preview-overlay">
                    <div className="preview-modal">
                        <button className="close-btn" onClick={() => setShowPreview(false)}>
                            <X size={24} />
                        </button>
                        <CertificateTemplate userName={userName} xp={xp} certData={certData} />
                        <div className="modal-actions">
                            <button onClick={handlePrint} className="btn-primary">
                                <Download size={18} /> Confirm Download PDF
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CertificateCard;
