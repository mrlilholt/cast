// src/pages/Dashboard.jsx
import { useEffect, useState } from 'react';
import { subscribeToCatches } from '../services/dbService';
import { useAuth } from '../context/AuthContext';
import { formatDistanceToNow } from 'date-fns'; // Requires: npm install date-fns
import { Fish, MapPin, EyeOff, User } from 'lucide-react';

const Dashboard = () => {
  const [catches, setCatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    // Connect to the database
    const unsubscribe = subscribeToCatches((data) => {
      setCatches(data);
      setLoading(false);
    });

    // Cleanup when leaving the page
    return () => unsubscribe();
  }, []);

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Loading catches...</div>;

  return (
    <div>
      <h2 style={{ padding: '0 10px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Fish color="#3b82f6" /> Recent Catches
      </h2>
      
      {catches.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#64748b', marginTop: '50px' }}>
          <p>No catches yet!</p>
          <p>Go catch some fish!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {catches.map((fish) => (
            <div key={fish.id} style={{ 
              background: 'white', 
              borderRadius: '12px', 
              padding: '15px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              border: '1px solid #f1f5f9'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#0f172a' }}>
                    {fish.species} 
                    <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 'normal', marginLeft: '8px' }}>
                      x{fish.count}
                    </span>
                  </h3>
                  <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '4px' }}>
                    {/* Check if timestamp exists before formatting to avoid crash */}
                    {fish.timestamp ? formatDistanceToNow(fish.timestamp.toDate()) + ' ago' : 'Just now'}
                  </div>
                </div>
                
                {/* Length Badge */}
                {fish.length && (
                  <div style={{ 
                    background: '#ecfccb', 
                    color: '#365314', 
                    padding: '4px 8px', 
                    borderRadius: '20px', 
                    fontSize: '0.8rem', 
                    fontWeight: 'bold' 
                  }}>
                    {fish.length}"
                  </div>
                )}
              </div>

              {/* Location Status */}
              <div style={{ marginTop: '10px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                {fish.isPrivate ? (
                  <span style={{ color: '#d97706', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <EyeOff size={14} /> Secret Spot
                  </span>
                ) : (
                  <span style={{ color: '#059669', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} /> Public Spot
                  </span>
                )}
                
                {/* Show "My Catch" tag if it belongs to logged in user */}
                {currentUser.uid === fish.userId && (
                  <span style={{ background: '#eff6ff', color: '#1d4ed8', padding: '2px 6px', borderRadius: '4px', marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <User size={12} /> You
                  </span>
                )}
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;