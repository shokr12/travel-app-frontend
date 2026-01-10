import React, { useState, useEffect, useMemo } from "react";
import { FileText, Globe, Calendar, Flag, Send, CheckCircle, XCircle, Clock } from "lucide-react";
import { CountryDropdown } from "react-country-region-selector";

const API_BASE = "https://travel-app-backend-production-1aeb.up.railway.app/api/v1";

interface Visa {
  id: number;
  VisaType: string;
  Destination: string;
  TravelDate: string;
  Status: string;
}

interface VisaPageProps {
  token: string;
  user: any;
}

export default function VisaPage({ token, user }: VisaPageProps) {
  const [visas, setVisas] = useState<Visa[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    visa_type: "",
    destination: "",
    travel_date: "",
    passport_number: "",
    nationality: "",
  });

  useEffect(() => {
    if (user?.id) fetchMyVisas();
  }, [user]);

  const fetchMyVisas = async () => {
    if (!user) {
    return (
      <div className="text-center text-gray-500">
        Loading user...
      </div>
    );
  }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/visas/user/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      
      setVisas(data.data || []);
    } catch (err) {
      console.error("Error fetching visas:", err);
    }
    setLoading(false);
  };

  const submitVisa = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/visas`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...form, userId: user?.id }),
      });

      if (res.ok) {
        alert("Visa application submitted!");
        fetchMyVisas();
        setForm({
          visa_type: "",
          destination: "",
          travel_date: "",
          passport_number: "",
          nationality: "",
        });
      } else {
        const data = await res.json();
        alert(data.message || "Submission failed");
      }
    } catch (err) {
      alert("Network error");
    }
    setLoading(false);
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "approved":
        return { icon: CheckCircle, bgClass: "bg-green-100", textClass: "text-green-700" };
      case "rejected":
        return { icon: XCircle, bgClass: "bg-red-100", textClass: "text-red-700" };
      default:
        return { icon: Clock, bgClass: "bg-yellow-100", textClass: "text-yellow-700" };
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center">
            <FileText className="text-white" size={20} />
          </div>
          <h2 className="font-bold text-xl text-gray-900">Apply for Visa</h2>
        </div>

        <form onSubmit={submitVisa} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Visa Type (e.g., Tourist)"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-blue-500 outline-none transition-all"
                value={form.visa_type}
                onChange={(e) => setForm({ ...form, visa_type: e.target.value })}
                required
              />
            </div>
            <div className="relative">
              <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Destination"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-blue-500 outline-none transition-all"
                value={form.destination}
                onChange={(e) => setForm({ ...form, destination: e.target.value })}
                required
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="date"
                placeholder="Travel Date"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-blue-500 outline-none transition-all"
                value={form.travel_date}
                onChange={(e) => setForm({ ...form, travel_date: e.target.value })}
                required
              />
            </div>
            <div className="relative">
              <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Passport Number"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-blue-500 outline-none transition-all"
                value={form.passport_number}
                onChange={(e) => setForm({ ...form, passport_number: e.target.value })}
                required
              />
            </div>
            <div className="relative">
              <Flag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <CountryDropdown
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-blue-500 outline-none transition-all"
                value={form.nationality}
                onChange={(val) => setForm({ ...form, nationality: val })}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-4 rounded-2xl font-semibold flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          >
            <Send size={20} />
            <span>{loading ? "Submitting..." : "Submit Application"}</span>
          </button>
        </form>
      </div>

      <div>
        <h3 className="font-bold text-xl text-gray-900 mb-4">My Applications</h3>
        
        {visas.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-lg">
            <FileText className="text-gray-400 mx-auto mb-4" size={48} />
            <p className="text-gray-600">No visa applications yet</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {visas.map((visa) => {
              const statusConfig = getStatusConfig(visa.Status);
              const StatusIcon = statusConfig.icon;
              
              return (
                <div key={visa.id} className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center">
                        <Globe className="text-white" size={22} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{visa.VisaType}</h4>
                        <p className="text-sm text-gray-600">{visa.Destination}</p>
                        <p className="text-xs text-gray-500 mt-1">Travel: {visa.TravelDate}</p>
                      </div>
                    </div>
                    <span className={`inline-flex items-center space-x-1.5 px-4 py-2 rounded-full text-sm font-medium ${statusConfig.bgClass} ${statusConfig.textClass}`}>
                      <StatusIcon size={16} />
                      <span className="capitalize">{visa.Status}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}