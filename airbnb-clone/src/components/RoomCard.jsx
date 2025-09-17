// Single room card
export default function RoomCard({ room }) {
  return (
    <div className="border-2 border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-4 bg-white hover:border-blue-300">
      <img src={room.image} alt={room.title} className="w-full h-48 object-cover rounded-lg mb-3" />
      <h3 className="font-bold text-lg text-gray-800 mb-2">{room.title}</h3>
      <p className="text-gray-600 text-sm mb-2 line-clamp-2">{room.description}</p>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-1">
          <span className="text-yellow-500">★</span>
          <span className="text-sm font-medium">{room.rating}</span>
          <span className="text-gray-500 text-sm">({room.reviews} reviews)</span>
        </div>
      </div>
      <p className="text-blue-600 font-semibold text-lg">${room.price} CAD / night</p>
    </div>
  );
}
