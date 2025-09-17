import { useState, useMemo } from "react";
import RoomList from "./components/RoomList";
import MapView from "./components/MapView";
import { rooms } from "./data/rooms";

export default function App() {
  const [mapBounds, setMapBounds] = useState(null);
  const [mapCenter, setMapCenter] = useState([41.38879, 2.15899]);

  // Filter rooms based on map bounds
  const visibleRooms = useMemo(() => {
    if (!mapBounds) {
      console.log('No map bounds, showing all rooms:', rooms.length);
      return rooms;
    }
    
    const filtered = rooms.filter(room => {
      const { lat, lng } = room;
      const { north, south, east, west } = mapBounds;
      
      return lat >= south && lat <= north && lng >= west && lng <= east;
    });
    
    console.log('Map bounds:', mapBounds);
    console.log('Filtered rooms:', filtered.length, 'of', rooms.length);
    
    return filtered;
  }, [mapBounds]);

  const handleMapMove = (bounds, center) => {
    setMapBounds(bounds);
    setMapCenter(center);
  };

  const showAllRooms = () => {
    setMapBounds(null);
    setMapCenter([41.38879, 2.15899]);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen bg-gray-100">
      <RoomList 
        rooms={visibleRooms} 
        totalRooms={rooms.length}
        mapCenter={mapCenter}
        onShowAll={showAllRooms}
        isFiltered={mapBounds !== null}
      />
      <div className="flex-1 bg-blue-50">
        <MapView 
          rooms={rooms} 
          onMapMove={handleMapMove}
          center={mapCenter}
        />
      </div>
    </div>
  );
}
