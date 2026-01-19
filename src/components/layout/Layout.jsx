// src/components/layout/Layout.jsx
import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, PlusCircle, Map, Trophy, User, Coffee, LogOut, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Layout = () => {
  const [showProfile, setShowProfile] = useState(false);
  const [showKofi, setShowKofi] = useState(false); // <--- NEW STATE
  const { currentUser, logout } = useAuth();
  const location = useLocation();

  // Your Ko-fi ID
  const kofiID = "lilholtmakes"; 

  // Simple active tab styling
  const getLinkStyle = (path) => {
    return location.pathname === path 
      ? { color: '#2563eb', fontWeight: 'bold' } 
      : { color: '#64748b' }; 
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      
      {/* Top Bar */}
      <header style={{ 
        padding: '1rem', 
        background: '#fff', 
        borderBottom: '1px solid #e2e8f0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        zIndex: 50
      }}>
        <img 
          src="/logo.png" 
          alt="Cast." 
          style={{ height: '40px', objectFit: 'contain' }} 
        />
        
        {/* Profile Button (Triggers Profile Popup) */}
        <button 
          onClick={() => setShowProfile(true)}
          style={{ 
            background: '#f1f5f9', 
            border: 'none', 
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '50%',
            color: '#1e293b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <User size={24} />
        </button>
      </header>

      {/* --- PROFILE MODAL --- */}
      {showProfile && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
        }} onClick={() => setShowProfile(false)}>
          
          <div style={{
            background: 'white', width: '100%', maxWidth: '350px',
            borderRadius: '16px', padding: '24px', position: 'relative',
            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'
          }} onClick={e => e.stopPropagation()}>
            
            <button 
              onClick={() => setShowProfile(false)}
              style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
            >
              <X size={24} />
            </button>

            {/* User Info */}
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ 
                width: '80px', height: '80px', background: '#eff6ff', 
                borderRadius: '50%', display: 'flex', alignItems: 'center', 
                justifyContent: 'center', margin: '0 auto 16px auto', color: '#2563eb'
              }}>
                <User size={40} />
              </div>
              <h3 style={{ margin: 0, color: '#0f172a', fontSize: '1.25rem' }}>Current Angler</h3>
              <p style={{ color: '#64748b', marginTop: '4px', fontSize: '0.9rem' }}>{currentUser?.email}</p>
            </div>

            {/* --- THE FIX: Button instead of Link --- */}
            <button 
              onClick={() => {
                setShowProfile(false); // Close profile
                setShowKofi(true);     // Open Ko-fi
              }}
              style={{ 
                width: '100%',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                background: '#FF5E5B', color: 'white', border: 'none',
                padding: '14px', borderRadius: '12px', fontWeight: '600',
                marginBottom: '16px', boxShadow: '0 4px 6px -1px rgba(255, 94, 91, 0.3)',
                cursor: 'pointer', fontSize: '1rem'
              }}
            >
              <Coffee size={20} />
              <span>Buy me some hooks</span>
            </button>

            {/* Logout Button */}
            <button 
              onClick={() => { logout(); setShowProfile(false); }}
              style={{ 
                width: '100%', background: '#f8fafc', color: '#ef4444', 
                padding: '14px', border: '1px solid #e2e8f0', borderRadius: '12px', 
                fontWeight: '600', cursor: 'pointer', display: 'flex', 
                alignItems: 'center', justifyContent: 'center', gap: '8px'
              }}
            >
              <LogOut size={18} />
              Sign Out
            </button>
            
            <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.75rem', color: '#cbd5e1' }}>
              Cast. v1.0
            </div>
          </div>
        </div>
      )}

      {/* --- KO-FI IFRAME MODAL --- */}
      {showKofi && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)', zIndex: 2000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px'
        }}>
          <div style={{
            background: 'white', borderRadius: '16px',
            width: '100%', maxWidth: '400px', height: '650px',
            display: 'flex', flexDirection: 'column', overflow: 'hidden',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)', animation: 'fadeIn 0.2s ease-out'
          }}>
            <div style={{ padding: '10px 15px', display: 'flex', justifyContent: 'flex-end', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
               <button onClick={() => setShowKofi(false)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#64748b' }}>&times;</button>
            </div>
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

      {/* Main Content */}
      <main style={{ flex: 1, overflowY: 'auto', padding: '1rem', background: '#f8fafc' }}>
        <Outlet />
      </main>

      {/* Bottom Nav */}
      <nav style={{ 
        display: 'flex', justifyContent: 'space-between', 
        padding: '0.8rem 1.2rem', background: '#fff', borderTop: '1px solid #e2e8f0'
      }}>
        <Link to="/" style={{ textDecoration: 'none', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', ...getLinkStyle('/') }}>
          <Home size={24} />
          <div style={{ fontSize: '0.7rem', marginTop: '4px' }}>Home</div>
        </Link>
        <Link to="/add" style={{ textDecoration: 'none', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', ...getLinkStyle('/add') }}>
          <PlusCircle size={24} />
          <div style={{ fontSize: '0.7rem', marginTop: '4px' }}>Catch</div>
        </Link>
        <Link to="/map" style={{ textDecoration: 'none', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', ...getLinkStyle('/map') }}>
          <Map size={24} />
          <div style={{ fontSize: '0.7rem', marginTop: '4px' }}>Map</div>
        </Link>
        <Link to="/leaderboard" style={{ textDecoration: 'none', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', ...getLinkStyle('/leaderboard') }}>
          <Trophy size={24} />
          <div style={{ fontSize: '0.7rem', marginTop: '4px' }}>Rank</div>
        </Link>
      </nav>
    </div>
  );
};

export default Layout;