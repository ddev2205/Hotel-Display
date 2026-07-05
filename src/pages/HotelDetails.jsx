import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { hotelService } from '../services/api';

const HotelDetails = () => {
    const { id } = useParams();
    const [hotel, setHotel] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    hotelService.getOne(id)
        .then(response => {
            setHotel(response.data); 
            setLoading(false);
        })
        .catch(err => {
            console.error(err);
            setLoading(false);
        });
}, [id]);

    if (loading) return <div className="text-center mt-10">Loading details...</div>;
    if (!hotel) return <div className="text-center mt-10">Hotel not found.</div>;

    console.log(hotel);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
                <img 
                    src={hotel.thumbnail} 
                    alt={hotel.name} 
                    className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
                
                <div className="mt-6">
                    <h1 className="text-4xl font-bold text-gray-900">{hotel.name}</h1>
                    <p className="text-xl text-gray-600 mt-2">{hotel.location}</p>
                    
                    <div className="mt-4 flex items-center gap-4">
                        <span className="text-2xl font-bold text-blue-600">
                            ₹{parseFloat(hotel.price).toFixed(2)}
                        </span>
                        <span className="text-lg bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-semibold">
                            ⭐ {hotel.rating} Rating
                        </span>
                    </div>

                    <h2 className="text-2xl font-semibold mt-8 mb-2">Description</h2>
                    <p className="text-gray-700 leading-relaxed">{hotel.description}</p>
                </div>
            </div>
        </div>
    );
};

export default HotelDetails;