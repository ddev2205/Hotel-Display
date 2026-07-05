import { Link } from 'react-router-dom';

const HotelCard = ({ hotel }) => {
    return (
        <div className="border rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow bg-white">
            <img 
                src={hotel.thumbnail} 
                alt={hotel.name} 
                className="w-full h-48 object-cover" 
            />
            
            <div className="p-4">
                <h3 className="text-lg font-bold truncate">{hotel.name}</h3>
                
                <p className="text-gray-600 text-sm">{hotel.location}</p>
                
                <div className="flex justify-between items-center mt-3">
                    <span className="font-semibold text-blue-600">
                        ₹{parseFloat(hotel.price).toFixed(2)}
                    </span>
                    
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded font-medium">
                        ⭐ {hotel.rating}
                    </span>
                </div>

                <Link 
                    to={`/hotel/${hotel.id}`} 
                    className="block mt-4 text-center bg-gray-800 text-white py-2 rounded hover:bg-gray-900 transition-colors text-sm font-medium"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default HotelCard;