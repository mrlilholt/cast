// src/pages/AddCatch.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { addCatch, COMMON_SPECIES } from '../services/dbService';
import { MapPin, Check, EyeOff, Fish, Navigation } from 'lucide-react';

const AddCatch = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  // Form State
  const [species, setSpecies] = useState(COMMON_SPECIES[0]);
  const [customSpecies, setCustomSpecies] = useState('');
  const [count, setCount] = useState(1);
  const [length, setLength] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  
  // Location State
  const [location, setLocation] = useState(null);
  const [loadingLoc, setLoadingLoc] = useState(false);
  
  // Submission State
  const [submitting, setSubmitting] = useState(false);

  // 1. Get GPS Location
  const handleGetLocation = () => {
    setLoadingLoc(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLoadingLoc(false);
        },
        (error) => {
          alert("Could not get location. Make sure GPS is enabled.");
          setLoadingLoc(false);
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
      setLoadingLoc(false);
    }
  };

  // 2. Submit to Firebase
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Use custom species if "Other" or typed in
    const finalSpecies = species === 'Other' ? customSpecies : species;

    try {
      await addCatch(currentUser.uid, currentUser.email, { 
        species: finalSpecies,
        count,
        length,
        isPrivate,
        location
      });
      // Success! Go back home
      navigate('/');
    } catch (error) {
      alert("Error saving catch: " + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ color: '#1e293b', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Fish /> Log a Catch
      </h2>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        
        {/* Species Selection */}
        <div>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Species</label>
          <select 
            value={species} 
            onChange={(e) => setSpecies(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
          >
            {COMMON_SPECIES.map(fish => <option key={fish} value={fish}>{fish}</option>)}
            <option value="Other">Other (Type name)</option>
          </select>
          
          {species === 'Other' && (
            <input 
              type="text" 
              placeholder="Enter species name..."
              value={customSpecies}
              onChange={(e) => setCustomSpecies(e.target.value)}
              style={{ marginTop: '10px', width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              required
            />
          )}
        </div>

        {/* Count & Length Row */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Count</label>
            <input 
              type="number" 
              min="1"
              value={count} 
              onChange={(e) => setCount(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Length (in)</label>
            <input 
              type="number" 
              placeholder="Optional"
              value={length} 
              onChange={(e) => setLength(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
          </div>
        </div>

        {/* Location Section */}
        <div style={{ background: '#f1f5f9', padding: '15px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <label style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <MapPin size={18} /> Location
            </label>
            <button 
              type="button" 
              onClick={handleGetLocation}
              disabled={loadingLoc}
              style={{ 
                background: '#3b82f6', color: 'white', border: 'none', 
                padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', fontSize: '0.8rem',
                display: 'flex', alignItems: 'center', gap: '5px'
              }}
            >
              <Navigation size={14} />
              {loadingLoc ? 'Finding...' : 'Get GPS'}
            </button>
          </div>
          
          {location ? (
            <div style={{ fontSize: '0.9rem', color: '#059669', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Check size={16} /> GPS Locked: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
            </div>
          ) : (
            <div style={{ fontSize: '0.9rem', color: '#64748b', fontStyle: 'italic' }}>
              No location set (Tap 'Get GPS' to save this spot)
            </div>
          )}

          {/* Hidey Hole Toggle */}
          <div style={{ marginTop: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input 
              type="checkbox" 
              id="hideyHole"
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
              style={{ width: '18px', height: '18px' }}
            />
            <label htmlFor="hideyHole" style={{ fontSize: '0.9rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <EyeOff size={16} /> Secret Hidey Hole? (Hides pin from others)
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          disabled={submitting}
          style={{ 
            background: '#16a34a', color: 'white', fontWeight: 'bold', fontSize: '1rem',
            padding: '15px', border: 'none', borderRadius: '8px', marginTop: '10px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
          }}
        >
          <Fish /> {submitting ? 'Saving...' : 'Log Catch'}
        </button>

      </form>
    </div>
  );
};

export default AddCatch;