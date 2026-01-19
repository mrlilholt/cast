// src/pages/MapView.jsx
import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { subscribeToCatches } from '../services/dbService';
import { useAuth } from '../context/AuthContext';
import L from 'leaflet';
import { Map, EyeOff } from 'lucide-react';

// --- LEAFLET ICON FIX ---
// (Fixes missing marker icons in React builds)
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;
// ------------------------

const MapView = () => {
  const [catches, setCatches] = useState([]);
  const { currentUser } = useAuth();
  
  // Default center (USA) - You can change this to your local lake coordinates
  const defaultCenter = [39.8283, -98.5795]; 
  const defaultZoom = 4;

  useEffect(() => {
    const unsubscribe = subscribeToCatches((data) => {
      setCatches(data);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div style={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column' }}>
      <h2 style={{ padding: '0 10px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Map /> Catch Map
      </h2>
      
      {/* The Map Container needs a defined height to show up */}
      <div style={{ flex: 1, minHeight: '400px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #cbd5e1' }}>
        <MapContainer center={defaultCenter} zoom={defaultZoom} style={{ height: '100%', width: '100%' }}>
          
          {/* The "Skin" of the map (OpenStreetMap - Free) */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Plot the Pins */}
          {catches.map((fish) => {
            // 1. Skip if no location data
            if (!fish.location) return null;

            // 2. PRIVACY LOGIC:
            // If it is private, ONLY show it if *I* am the owner.
            // If I am not the owner, skip it (return null).
            if (fish.isPrivate && fish.userId !== currentUser.uid) {
              return null;
            }

            return (
              <Marker key={fish.id} position={[fish.location.lat, fish.location.lng]}>
                <Popup>
                  <div style={{ textAlign: 'center' }}>
                    <strong>{fish.species}</strong> <br/>
                    {fish.length ? `${fish.length} inches` : ''} <br/>
                    <small>Caught by {fish.userId === currentUser.uid ? 'You' : 'Another Angler'}</small>
                    {fish.isPrivate && <div style={{color: 'red', fontSize: '0.8em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'}}><EyeOff size={12} /> Private Spot</div>}
                  </div>
                </Popup>
              </Marker>
            );
          })}

        </MapContainer>
      </div>
      <p style={{textAlign: 'center', fontSize: '0.8rem', color: '#64748b', marginTop: '10px'}}>
        * Private catches are hidden from this map.
      </p>
    </div>
  );
};

export default MapView;