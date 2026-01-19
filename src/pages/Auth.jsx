// src/pages/Auth.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true); // Toggle between Login and Signup
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
const { login, signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password);
      }
      // Redirect to dashboard on success
      navigate('/');
    } catch (err) {
      // Clean up firebase error messages to be user-friendly
      setError(err.message.replace('Firebase: ', ''));
    }
    setLoading(false);
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100vh', 
      background: '#f0f9ff',
      padding: '20px' 
    }}>
      <div style={{ 
        background: 'white', 
        padding: '2rem', 
        borderRadius: '12px', 
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        width: '100%',
        maxWidth: '350px'
      }}>
        <img 
  src="/logo.png" 
  alt="Cast." 
  style={{ width: '80px', height: '80px', objectFit: 'contain', marginBottom: '1rem' }} 
/>
        <h2 style={{ textAlign: 'center', color: '#0369a1', marginBottom: '1.5rem' }}>
{isLogin ? 'Log in to Cast.' : 'Join Cast.'}
        </h2>

        {error && <div style={{ 
          background: '#fee2e2', 
          color: '#991b1b', 
          padding: '10px', 
          borderRadius: '6px', 
          marginBottom: '1rem',
          fontSize: '0.9rem' 
        }}>{error}</div>}

        <button 
  type="button"
  onClick={async () => {
    try {
      await loginWithGoogle();
      navigate('/');
    } catch (error) {
      setError("Google Log In Failed: " + error.message);
    }
  }}
  style={{
    background: '#fff',
    color: '#333',
    border: '1px solid #cbd5e1',
    padding: '10px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '1rem',
    cursor: 'pointer',
    width: '100%',
    fontWeight: '500'
  }}
>
  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="G" width="20" />
  Sign in with Google
</button>

<div style={{display: 'flex', alignItems: 'center', marginBottom: '1rem', color: '#64748b'}}>
  <div style={{flex: 1, height: '1px', background: '#cbd5e1'}}></div>
  <div style={{padding: '0 10px', fontSize: '0.8rem'}}>OR</div>
  <div style={{flex: 1, height: '1px', background: '#cbd5e1'}}></div>
</div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem', color: '#64748b' }}>Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem', color: '#64748b' }}>Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{ 
              background: '#2563eb', 
              color: 'white', 
              padding: '12px', 
              border: 'none', 
              borderRadius: '6px', 
              fontWeight: 'bold', 
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1
            }}
          >
            {isLogin ? 'Log In' : 'Sign Up'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem', color: '#64748b' }}>
          {isLogin ? "Need an account? " : "Already have an account? "}
          <span 
            onClick={() => setIsLogin(!isLogin)} 
            style={{ color: '#2563eb', cursor: 'pointer', fontWeight: 'bold' }}
          >
            {isLogin ? 'Sign Up' : 'Log In'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Auth;