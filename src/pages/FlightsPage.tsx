import React, { useState, useEffect } from "react";
import { MapPin, Calendar, Search, Plane, Clock, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const API_BASE = "https://travel-app-backend-production-1aeb.up.railway.app/api/v1";

interface Flight {
  ID: number;
  city: string;
  class: string;
  price: number;
  seats_available: number;
  depart_date: string;
  arrive_date: string;
}

interface FlightsPageProps {
  token: string;
  user: any;
}

export default function FlightsPage({ token, user }: FlightsPageProps) {
    const navigate = useNavigate();
    const [flights, setFlights] = useState<Flight[]>([]);
    const [loading, setLoading] = useState(false);
    const [city, setCity] = useState("");
    const [date, setDate] = useState("");
    
    useEffect(() => {
        fetchFlights("", "");
    }, []);
    if (!token) {
        navigate("/login");
    }
    
  async function  fetchFlights(city: string, date: string) {
    setLoading(true);
    try {
      let url = `${API_BASE}/flights`;
      if (city) url = `${API_BASE}/flights/city/${city}`;
      else if (date) url = `${API_BASE}/flights/date/${date}`;

      const res = await fetch(url);
      const data = await res.json();
      setFlights(data.data || []);
    } catch (err) {
      console.error("Error fetching flights:", err);
    }
    setLoading(false);
  };

  const bookFlight = async (flightId: number) => {
    try {
      const res = await fetch(`${API_BASE}/flights/book`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId: user?.id, flight_id: flightId }),
      });

      if (res.ok) {
        alert("Flight booked successfully!");
        fetchFlights(city, date);
      } else {
        const data = await res.json();
        alert(data.message || "Booking failed");
      }
    } catch (err) {
      alert("Network error");
    }
  };

  const handleSearch = () => {
    fetchFlights(city, date);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
            <Search className="text-white" size={20} />
          </div>
          <h2 className="font-bold text-xl text-gray-900">Search Flights</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Where to?"
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-blue-500 outline-none transition-all"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="date"
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-blue-500 outline-none transition-all"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <button
          onClick={handleSearch}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-2xl font-semibold flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all"
        >
          <Search size={20} />
          <span>Search Flights</span>
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center animate-pulse">
            <Plane className="text-white" size={28} />
          </div>
          <p className="text-gray-600 font-medium mt-4">Searching flights...</p>
        </div>
      ) : flights.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center shadow-lg">
          <Plane className="text-gray-400 mx-auto mb-4" size={48} />
          <p className="text-gray-600">No flights found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {flights.map((flight) => (
            <div key={flight.ID} className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                      <Plane className="text-white" size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-gray-900">{flight.city}</h3>
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        {flight.class}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1.5">
                      <Clock size={16} />
                      <span>Depart: {flight.depart_date}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <Clock size={16} />
                      <span>Arrive: {flight.arrive_date}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <Users size={16} />
                      <span>{flight.seats_available} seats left</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:flex-col md:items-end gap-3">
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600">${flight.price}</div>
                    <div className="text-sm text-gray-600">per person</div>
                  </div>
                  <button
                    onClick={() => bookFlight(flight.ID)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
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