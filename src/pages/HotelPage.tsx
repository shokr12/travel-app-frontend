import React, { useState, useEffect } from "react";
import { MapPin, Calendar, Search, Hotel, Check, BedDouble } from "lucide-react";
import { Navigate } from "react-router-dom";

const API_BASE = "https://travel-app-backend-production-1aeb.up.railway.app/api/v1";

interface HotelItem {
  ID: number;
  name: string;
  city: string;
  address: string;
  price_per_night: number;
  available_rooms: number;
  free_cancellation: boolean;
}

interface HotelsPageProps {
  token: string;
  user: any;
}

export default function HotelsPage({ token, user }: HotelsPageProps) {
    
  const [hotels, setHotels] = useState<HotelItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState("");
  const [checkin, setCheckin] = useState("");

  useEffect(() => {
    fetchHotels("", "");
  }, []);
  if(!token){
    return <Navigate to="/login" replace />;
  }
  async function fetchHotels (city: string, checkin: string) {
    setLoading(true);
    try {
      let url = `${API_BASE}/hotels`;
      if (city) url = `${API_BASE}/hotels/city/${city}`;
      else if (checkin) url = `${API_BASE}/hotels/checkin/${checkin}`;

      const res = await fetch(url);
      const data = await res.json();
      setHotels(data.data || []);
    } catch (err) {
      console.error("Error fetching hotels:", err);
    }
    setLoading(false);
  };

  const bookHotel = async (hotelId: number) => {
    try {
      const res = await fetch(`${API_BASE}/hotels/book`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId: user?.id, hotel_id: hotelId }),
      });

      if (res.ok) {
        alert("Hotel booked successfully!");
        fetchHotels(city, checkin);
      } else {
        const data = await res.json();
        alert(data.message || "Booking failed");
      }
    } catch (err) {
      alert("Network error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl flex items-center justify-center">
            <Hotel className="text-white" size={20} />
          </div>
          <h2 className="font-bold text-xl text-gray-900">Find Your Stay</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Destination"
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-pink-500 outline-none transition-all"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="date"
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-pink-500 outline-none transition-all"
              value={checkin}
              onChange={(e) => setCheckin(e.target.value)}
            />
          </div>
        </div>

        <button
          onClick={() => fetchHotels(city, checkin)}
          className="w-full bg-gradient-to-r from-pink-500 to-orange-500 text-white py-4 rounded-2xl font-semibold flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all"
        >
          <Search size={20} />
          <span>Search Hotels</span>
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center animate-pulse">
            <Hotel className="text-white" size={28} />
          </div>
          <p className="text-gray-600 font-medium mt-4">Finding hotels...</p>
        </div>
      ) : hotels.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center shadow-lg">
          <Hotel className="text-gray-400 mx-auto mb-4" size={48} />
          <p className="text-gray-600">No hotels found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {hotels.map((hotel) => (
            <div key={hotel.ID} className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start space-x-4 mb-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl flex items-center justify-center">
                      <Hotel className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-gray-900 mb-1">{hotel.name}</h3>
                      <div className="flex items-center space-x-2 text-gray-600 text-sm">
                        <MapPin size={14} />
                        <span>{hotel.city}</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{hotel.address}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mt-4">
                    <div className="flex items-center space-x-1.5 text-sm text-gray-600">
                      <BedDouble size={16} />
                      <span>{hotel.available_rooms} rooms available</span>
                    </div>
                    {hotel.free_cancellation && (
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        <Check size={14} />
                        <span>Free Cancellation</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between md:flex-col md:items-end gap-3">
                  <div className="text-right">
                    <div className="text-3xl font-bold text-pink-600">${hotel.price_per_night}</div>
                    <div className="text-sm text-gray-600">per night</div>
                  </div>
                  <button
                    onClick={() => bookHotel(hotel.ID)}
                    className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}