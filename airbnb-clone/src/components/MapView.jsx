//Map + markers
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import { Icon } from "leaflet";
import { useEffect, useRef } from "react";

const createCustomIcon = (color = 'red') => new Icon({
  iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Component to handle map events
function MapEvents({ onMapMove }) {
  const map = useMapEvents({
    moveend: () => {
      const bounds = map.getBounds();
      const center = map.getCenter();
      
      console.log('Map moved! Bounds:', {
        north: bounds.getNorth(),
        south: bounds.getSouth(),
        east: bounds.getEast(),
        west: bounds.getWest()
      });
      
      onMapMove({
        north: bounds.getNorth(),
        south: bounds.getSouth(),
        east: bounds.getEast(),
        west: bounds.getWest()
      }, [center.lat, center.lng]);
    }
  });
  return null;
}

export default function MapView({ rooms, onMapMove, center }) {
  const mapRef = useRef();

  useEffect(() => {
    if (mapRef.current && onMapMove) {
      // Initial call after map is ready
      setTimeout(() => {
        const map = mapRef.current;
        if (map) {
          const bounds = map.getBounds();
          const center = map.getCenter();
          
          onMapMove({
            north: bounds.getNorth(),
            south: bounds.getSouth(),
            east: bounds.getEast(),
            west: bounds.getWest()
          }, [center.lat, center.lng]);
        }
      }, 1000);
    }
  }, [onMapMove]);

  return (
    <MapContainer 
      ref={mapRef}
      center={center} 
      zoom={13} 
      className="h-screen w-full"
    >
      <MapEvents onMapMove={onMapMove} />
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {rooms.map((room, index) => {
        const colors = ['red', 'blue', 'green', 'orange', 'purple', 'yellow'];
        const color = colors[index % colors.length];
        const icon = createCustomIcon(color);
        
        return (
          <Marker key={room.id} position={[room.lat, room.lng]} icon={icon}>
            <Popup>
              <div className="p-2">
                <strong className="text-lg">{room.title}</strong>
                <p className="text-gray-600 text-sm mt-1">{room.description}</p>
                <p className="text-blue-600 font-semibold mt-2">${room.price} CAD / night</p>
                <div className="flex items-center mt-1">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm ml-1">{room.rating} ({room.reviews} reviews)</span>
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
