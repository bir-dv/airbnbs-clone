// Sidebar list of rooms
import RoomCard from "./RoomCard";

export default function RoomList({ rooms, totalRooms, mapCenter, onShowAll, isFiltered }) {
  return (
    <div className="w-full md:w-1/3 h-screen overflow-y-auto p-6 bg-white shadow-lg border-r-2 border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Available Rooms</h2>
        {isFiltered && (
          <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
            {rooms.length} of {totalRooms}
          </span>
        )}
      </div>
      
      {/* {isFiltered && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800 mb-2">
            📍 Showing rooms in current map view. Pan or zoom to see more rooms.
          </p>
          <button 
            onClick={onShowAll}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium underline"
          >
            Show all {totalRooms} rooms
          </button>
        </div>
      )} */}

      {rooms.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-gray-400 text-6xl mb-4">🏠</div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">No rooms in this area</h3>
          <p className="text-gray-500 text-sm">
            Try panning or zooming the map to find available rooms.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      )}
    </div>
  );
}
