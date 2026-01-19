// src/pages/Profile.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { currentUser, logout } = useAuth();
  const [showKofi, setShowKofi] = useState(false); // State for the popup

  // Your Ko-fi ID
  const kofiID = "lilholtmakes"; 

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', position: 'relative' }}>
      <h2 style={{ padding: '0 10px', color: '#1e293b' }}>👤 Angler Profile</h2>

      <div style={{ background: 'white', padding: '20px', borderRadius: '12px', border: '1px solid #f1f5f9', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        
        {/* User Info */}
        <div style={{ marginBottom: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🎣</div>
          <h3 style={{ margin: 0, color: '#0f172a' }}>Current Angler</h3>
          <p style={{ color: '#64748b', marginTop: '5px' }}>{currentUser.email}</p>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: '20px 0' }} />

        {/* Support Button (This triggers the Popup) */}
        <button 
          onClick={() => setShowKofi(true)}
          style={{ 
            width: '100%',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '10px',
            background: '#FF5E5B', // Ko-fi Brand Color
            color: 'white', 
            border: 'none',
            padding: '15px', 
            borderRadius: '8px', 
            fontWeight: 'bold',
            marginBottom: '15px',
            cursor: 'pointer',
            fontSize: '1rem',
            boxShadow: '0 4px 6px -1px rgba(255, 94, 91, 0.3)'
          }}
        >
          <span>☕</span> Buy me some hooks
        </button>

        {/* Logout Button */}
        <button 
          onClick={logout}
          style={{ 
            width: '100%',
            background: '#f1f5f9', 
            color: '#ef4444', 
            padding: '15px', 
            border: 'none', 
            borderRadius: '8px', 
            fontWeight: 'bold', 
            cursor: 'pointer',
            border: '1px solid #e2e8f0'
          }}
        >
          Sign Out
        </button>

      </div>
      
      <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#cbd5e1', marginTop: '30px' }}>
        Cast. Version 1.0
      </p>

      {/* --- THE KO-FI MODAL --- */}
      {showKofi && (
        <div style={{
          position: 'fixed', // Fixed so it covers the whole screen
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '10px'
        }}>
          {/* Card Container */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '400px',
            height: '650px', // Tall enough for the payment form
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            animation: 'fadeIn 0.2s ease-out'
          }}>
            
            {/* Modal Header */}
            <div style={{ padding: '10px 15px', display: 'flex', justifyContent: 'flex-end', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
               <button 
                onClick={() => setShowKofi(false)}
                style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#64748b' }}
               >
                 &times;
               </button>
            </div>

            {/* The Ko-fi Iframe */}
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <iframe 
                id='kofiframe' 
                src={`https://ko-fi.com/${kofiID}/?hidefeed=true&widget=true&embed=true&preview=true`} 
                style={{ border: 'none', width: '100%', height: '100%', background: '#f9f9f9' }} 
                title='lilholtmakes'
              ></iframe>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Profile;