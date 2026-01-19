// src/pages/Leaderboard.jsx
import { useEffect, useState } from 'react';
import { subscribeToCatches } from '../services/dbService';
import { useAuth } from '../context/AuthContext';
import { Trophy, Medal } from 'lucide-react';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const { currentUser } = useAuth();

  useEffect(() => {
    const unsubscribe = subscribeToCatches((catches) => {
      // 1. Group catches by User
      const stats = {};

      catches.forEach((fish) => {
        const id = fish.userId;
        const name = fish.userEmail ? fish.userEmail.split('@')[0] : 'Unknown Angler';
        
        if (!stats[id]) {
          stats[id] = { 
            userId: id, 
            name: name, 
            totalFish: 0, 
            biggestFish: 0 
          };
        }

        // Add to total
        stats[id].totalFish += fish.count;

        // Check for personal best length
        if (fish.length && fish.length > stats[id].biggestFish) {
          stats[id].biggestFish = fish.length;
        }
      });

      // 2. Convert to Array and Sort (Highest totalFish first)
      const sortedLeaders = Object.values(stats).sort((a, b) => b.totalFish - a.totalFish);
      setLeaders(sortedLeaders);
    });

    return () => unsubscribe();
  }, []);

  // Helper for medals
  const getMedal = (index) => {
    if (index === 0) return <Medal color="#fbbf24" fill="#fbbf24" />; // Gold
    if (index === 1) return <Medal color="#94a3b8" fill="#94a3b8" />; // Silver
    if (index === 2) return <Medal color="#b45309" fill="#b45309" />; // Bronze
    return <span style={{ fontSize: '1.2rem', color: '#64748b' }}>#{index + 1}</span>;
  };

  return (
    <div>
      <h2 style={{ padding: '0 10px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Trophy color="#eab308" /> Leaderboard
      </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {leaders.map((user, index) => (
          <div key={user.userId} style={{ 
            background: currentUser.uid === user.userId ? '#eff6ff' : 'white', // Highlight You
            border: currentUser.uid === user.userId ? '1px solid #3b82f6' : '1px solid #f1f5f9',
            borderRadius: '12px', 
            padding: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
          }}>
            
            {/* Left: Rank & Name */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', minWidth: '30px' }}>
                {getMedal(index)}
              </div>
              <div>
                <div style={{ fontWeight: 'bold', color: '#0f172a' }}>
                  {user.name} {currentUser.uid === user.userId && '(You)'}
                </div>
                {user.biggestFish > 0 && (
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    PB: {user.biggestFish}" fish
                  </div>
                )}
              </div>
            </div>

            {/* Right: Score */}
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2563eb' }}>
                {user.totalFish}
              </div>
              <div style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase' }}>
                Fish
              </div>
            </div>

          </div>
        ))}

        {leaders.length === 0 && (
          <p style={{ textAlign: 'center', color: '#64748b' }}>No stats yet. Go fishing!</p>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;