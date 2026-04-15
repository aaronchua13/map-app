import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Pin } from '../../types';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

let ActiveIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  className: 'active-pin-red'
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapProps {
  center?: [number, number];
  zoom?: number;
  className?: string;
  pins?: Pin[];
  activePinId?: string | null;
  onPinClick?: (pin: Pin) => void;
  onMapClick?: (lat: number, lon: number) => void;
  showUserLocation?: boolean;
  isAddMode?: boolean;
  onLocate?: (lat: number, lon: number) => void;
}

function MapController({ 
  pins, 
  activePinId, 
  userPosition 
}: { 
  pins: Pin[], 
  activePinId: string | null,
  userPosition: [number, number] | null
}) {
  const map = useMap();

  useEffect(() => {
    if (activePinId) {
      const activePin = pins.find(p => p.id === activePinId);
      if (activePin) {
        const isMobile = window.innerWidth < 768;
        
        if (isMobile) {
          const point = map.project(activePin.position, 15);
          const offsetPoint = L.point(point.x, point.y + 40);
          const offsetLatLng = map.unproject(offsetPoint, 15);
          
          map.flyTo(offsetLatLng, 15, {
            duration: 0.8,
            easeLinearity: 0.25
          });
        } else {
          map.flyTo(activePin.position, 15, {
            duration: 0.8,
            easeLinearity: 0.25
          });
        }
      }
    }
  }, [activePinId, pins, map]);

  useEffect(() => {
    if (userPosition) {
      const isMobile = window.innerWidth < 768;
      
      if (isMobile) {
        const point = map.project(userPosition, 15);
        const offsetPoint = L.point(point.x, point.y + 100);
        const offsetLatLng = map.unproject(offsetPoint, 15);
        
        map.flyTo(offsetLatLng, 15, {
          duration: 0.8,
          easeLinearity: 0.25
        });
      } else {
        map.flyTo(userPosition, 15, {
          duration: 0.8,
          easeLinearity: 0.25
        });
      }
    }
  }, [userPosition, map]);

  return null;
}

function MapEvents({ onClick }: { onClick?: (lat: number, lon: number) => void }) {
  useMapEvents({
    click(e) {
      onClick?.(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export const Map = ({ 
  center: initialCenter = [51.505, -0.09], 
  zoom: initialZoom = 13,
  className = '',
  pins = [],
  activePinId = null,
  onPinClick,
  onMapClick,
  showUserLocation = true,
  isAddMode = false,
  onLocate
}: MapProps) => {
  const [userPosition, setUserPosition] = useState<[number, number] | null>(null);

  const handleLocate = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const newPos: [number, number] = [latitude, longitude];
        setUserPosition(newPos);
        onLocate?.(latitude, longitude);
      },
      (error) => {
        console.error('Error getting location:', error);
        alert('Could not get your location. Please check permissions.');
      }
    );
  };

  return (
    <div className={`relative w-full h-full ${className} ${isAddMode ? '[&_.leaflet-container]:!cursor-crosshair' : ''}`}>
      <MapContainer
        center={initialCenter}
        zoom={initialZoom}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController 
          pins={pins} 
          activePinId={activePinId} 
          userPosition={userPosition}
        />
        <MapEvents onClick={isAddMode ? onMapClick : undefined} />
        
        {userPosition && (
          <Marker position={userPosition}>
            <Popup>You are here!</Popup>
          </Marker>
        )}

        {pins.map(pin => {
          const isActive = activePinId === pin.id;
          return (
            <Marker 
              key={`${pin.id}-${isActive}`}
              position={pin.position}
              icon={isActive ? ActiveIcon : DefaultIcon}
              zIndexOffset={isActive ? 1000 : 0}
              eventHandlers={{
                click: () => onPinClick?.(pin)
              }}
            >
              <Popup>
                <div className="p-1 min-w-[150px]">
                  <h3 className="font-bold text-neutral-900">{pin.name}</h3>
                  <p className="text-sm text-neutral-600 leading-tight mt-1">{pin.description}</p>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleLocate();
        }}
        className={`absolute bottom-8 right-8 z-[1000] bg-white p-3.5 rounded-2xl shadow-xl border border-neutral-200 hover:bg-neutral-50 active:scale-95 transition-all group ${
          !showUserLocation ? 'opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto' : 'opacity-100'
        }`}
        title="Find my location"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="text-brand-600 group-hover:scale-110 transition-transform"
        >
          <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      </button>

      {isAddMode && (
        <div className="absolute top-6 md:top-8 left-1/2 -translate-x-1/2 z-[1000] bg-brand-600 text-white px-4 py-2 md:px-6 md:py-2.5 rounded-full shadow-2xl flex items-center space-x-2 md:space-x-3 animate-in fade-in slide-in-from-top-4 whitespace-nowrap">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="w-4 h-4 md:w-5 md:h-5"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span className="font-semibold text-sm md:text-base">Click on map to add location</span>
        </div>
      )}
    </div>
  );
};
