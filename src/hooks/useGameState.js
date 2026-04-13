import { useState, useEffect } from 'react';

const XP_LEVELS = [
  { name: 'Beginner', min: 0, max: 100 },
  { name: 'Explorer', min: 100, max: 300 },
  { name: 'Thinker', min: 300, max: 700 },
  { name: 'Prompt Master', min: 700, max: Infinity }
];

export const useGameState = () => {
  const [xp, setXp] = useState(() => {
    const savedXp = localStorage.getItem('prompt_playground_xp');
    return savedXp ? parseInt(savedXp, 10) : 0;
  });

  const [totalGames, setTotalGames] = useState(() => {
    const savedGames = localStorage.getItem('prompt_playground_games');
    return savedGames ? parseInt(savedGames, 10) : 0;
  });

  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('prompt_playground_user_name') || null;
  });

  const [certData, setCertData] = useState(() => {
    const saved = localStorage.getItem('prompt_playground_cert_data');
    return saved ? JSON.parse(saved) : null;
  });

  const [lastDaily, setLastDaily] = useState(() => {
    return localStorage.getItem('prompt_playground_daily_date') || '';
  });

  const today = new Date().toLocaleDateString();
  const isDailyDone = lastDaily === today;

  useEffect(() => {
    localStorage.setItem('prompt_playground_xp', xp.toString());
    localStorage.setItem('prompt_playground_games', totalGames.toString());
    localStorage.setItem('prompt_playground_user_name', userName || '');
    localStorage.setItem('prompt_playground_daily_date', lastDaily);
    if (certData) {
      localStorage.setItem('prompt_playground_cert_data', JSON.stringify(certData));
    }
  }, [xp, totalGames, lastDaily, userName, certData]);

  // Generate certificate data when reaching Master level
  useEffect(() => {
    if (xp >= 700 && !certData) {
      const newId = `WT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const nowDate = new Date().toLocaleDateString('en-GB').replace(/\//g, '-'); // DD-MM-YYYY
      setCertData({ id: newId, date: nowDate });
    }
  }, [xp, certData]);

  const addXp = (amount) => {
    setXp(prev => prev + amount);
    setTotalGames(prev => prev + 1);
  };

  const completeDaily = (bonus) => {
    if (isDailyDone) return;
    setXp(prev => prev + bonus);
    setLastDaily(today);
  };

  const updateName = (name) => {
    setUserName(name);
  };

  const debugSetMaster = () => {
    setXp(700);
    setTotalGames(prev => prev + 1);
  };

  const currentLevel = XP_LEVELS.find(lvl => xp >= lvl.min && xp < lvl.max) || XP_LEVELS[0];
  const nextLevel = XP_LEVELS[ XP_LEVELS.indexOf(currentLevel) + 1] || null;
  
  const progressToNext = nextLevel 
    ? ((xp - currentLevel.min) / (nextLevel.min - currentLevel.min)) * 100 
    : 100;

  return {
    xp,
    totalGames,
    userName,
    currentLevel,
    nextLevel,
    progressToNext,
    isDailyDone,
    certData,
    addXp,
    completeDaily,
    updateName,
    debugSetMaster
  };
};
