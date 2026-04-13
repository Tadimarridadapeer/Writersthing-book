import React from 'react';
import { Trophy, Star, Target, Zap } from 'lucide-react';
import CertificateCard from './CertificateCard';

const ProgressDashboard = ({ xp, userName, certData, currentLevel, nextLevel, progressToNext, totalGames }) => {
  return (
    <div className="dashboard-container">
      <div className="stats-grid">
        <div className="stat-card xp">
          <Zap className="stat-icon" />
          <div className="stat-text">
            <span>Total XP</span>
            <h3>{xp}</h3>
          </div>
        </div>
        <div className="stat-card games">
          <Target className="stat-icon" />
          <div className="stat-text">
            <span>Games Played</span>
            <h3>{totalGames}</h3>
          </div>
        </div>
      </div>

      <div className="level-box card">
        <div className="level-header">
          <Trophy className="level-icon" />
          <div>
            <h4>Level: {currentLevel.name}</h4>
            <p>{nextLevel ? `${nextLevel.min - xp} XP to ${nextLevel.name}` : 'Max Level Reached!'}</p>
          </div>
        </div>
        
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${progressToNext}%` }}></div>
        </div>
        
        <div className="level-badges">
          <div className={`badge ${xp >= 0 ? 'active' : ''}`}>Beginner</div>
          <div className={`badge ${xp >= 100 ? 'active' : ''}`}>Explorer</div>
          <div className={`badge ${xp >= 300 ? 'active' : ''}`}>Thinker</div>
          <div className={`badge ${xp >= 700 ? 'active' : ''}`}>Master</div>
        </div>
      </div>

      {/* Certificate Achievement Section */}
      <h3 className="section-subtitle-pg">Certificates</h3>
      <CertificateCard userName={userName} xp={xp} certData={certData} />
    </div>
  );
};

export default ProgressDashboard;
