import React from 'react';

const CertificateTemplate = ({ userName, xp, certData }) => {
    return (
        <div className="certificate-template-wrapper">
            <div className="certificate-container" id="certificate-print">
                {/* Corner Shapes */}
                <div className="cert-corner-accent top-left"></div>
                <div className="cert-corner-accent bottom-right"></div>
                
                {/* Decorative Lines */}
                <div className="cert-line h-top"></div>
                <div className="cert-line h-bottom"></div>
                <div className="cert-line v-left"></div>
                <div className="cert-line v-right"></div>

                <div className="cert-main-content">
                    <div className="cert-logo-container">
                        <img src="/logo.svg" alt="Writer's Thing" className="cert-brand-logo" />
                    </div>
                    
                    <h1 className="cert-title-minimal">CERTIFICATE OF COMPLETION</h1>
                    <p className="cert-award-to">This is to proudly awarded to</p>
                    
                    <h2 className="cert-user-name-large">{userName?.toUpperCase() || 'STUDENT'}</h2>
                    
                    <p className="cert-desc-text">
                        for successfully completing "The Art of Prompt"<br/>
                        A structured learning program focused on developing AI prompting skills, critical thinking, and responsible use of technology.
                    </p>

                    <div className="cert-bottom-section">
                        <div className="cert-signature-area">
                            <div style={{ position: 'relative', height: '50px', display: 'flex', alignItems: 'flex-end' }}>
                                <img 
                                    src="/signature.png" 
                                    alt="Kadir Signature" 
                                    className="signature-img" 
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'block';
                                    }}
                                    onLoad={(e) => {
                                        e.target.style.display = 'block';
                                        e.target.nextSibling.style.display = 'none';
                                    }}
                                />
                                <div className="placeholder-signature">Kadir</div>
                            </div>
                            <div className="signature-label">Founder, Writersthing</div>
                        </div>
                        
                        <div className="cert-meta-info">
                            <div className="meta-item">
                                <label>Date of Completion</label>
                                <span>{certData?.date || '12-04-2026'}</span>
                            </div>
                            <div className="meta-item">
                                <label>Certificate ID</label>
                                <span>{certData?.id || 'WT-2026-0001'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CertificateTemplate;
