import React, { useState, useEffect } from "react";
import { Plane, Hotel, MapPin, Clock, Calendar, BedDouble } from "lucide-react";

const API_BASE = "https://travel-app-backend-production-1aeb.up.railway.app/api/v1";

interface Flight {
  ID: number;
  city: string;
  class: string;
  price: number;
  depart_date: string;
  arrive_date: string;
}

interface HotelBooking {
  ID: number;
  name: string;
  city: string;
  address: string;
  price_per_night: number;
}

interface BookingsPageProps {
  token: string;
  user: any;
}

export default function BookingsPage({ token, user }: BookingsPageProps) {
  const [myFlights, setMyFlights] = useState<Flight[]>([]);
  const [myHotels, setMyHotels] = useState<HotelBooking[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const fetchMyBookings = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [flightRes, hotelRes] = await Promise.all([
        fetch(`${API_BASE}/flights/user/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${API_BASE}/hotels/user/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const flightData = await flightRes.json();
      const hotelData = await hotelRes.json();

      setMyFlights(flightData.data || []);
      setMyHotels(hotelData.data || []);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center animate-pulse">
          <Calendar className="text-white " size={28} />
        </div>
        <p className="text-gray-600 font-medium mt-4">Loading your trips...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-gradient-to-br rounded-full from-blue-600 to-purple-600 flex items-center justify-center">
            <Plane className="text-white " size={16} />
          </div>
          <h3 className="font-bold text-xl text-gray-900">Flight Bookings</h3>
        </div>

        {myFlights.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-lg">
            <Plane className="text-gray-400 mx-auto mb-4" size={48} />
            <p className="text-gray-600">No flight bookings yet</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {myFlights.map((flight) => (
              <div key={flight.ID} className="bg-white rounded-2xl p-5 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                      <Plane className="text-white" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">{flight.city}</h4>
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-2">
                        {flight.class}
                      </span>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                        <span className="flex items-center space-x-1">
                          <Clock size={14} />
                          <span>Depart: {flight.depart_date}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock size={14} />
                          <span>Arrive: {flight.arrive_date}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">${flight.price}</div>
                    <div className="text-sm text-gray-600">paid</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center">
            <Hotel className="text-white" size={16} />
          </div>
          <h3 className="font-bold text-xl text-gray-900">Hotel Bookings</h3>
        </div>

        {myHotels.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-lg">
            <Hotel className="text-gray-400 mx-auto mb-4" size={48} />
            <p className="text-gray-600">No hotel bookings yet</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {myHotels.map((hotel) => (
              <div key={hotel.ID} className="bg-white rounded-2xl p-5 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl flex items-center justify-center">
                      <Hotel className="text-white" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">{hotel.name}</h4>
                      <div className="flex items-center space-x-1 text-gray-600 text-sm mb-1">
                        <MapPin size={14} />
                        <span>{hotel.city}</span>
                      </div>
                      <p className="text-sm text-gray-600">{hotel.address}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-pink-600">${hotel.price_per_night}</div>
                    <div className="text-sm text-gray-600">per night</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}