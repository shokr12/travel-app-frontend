import React, { useState, useEffect } from "react";
import { Headphones, MessageSquare, Send, CheckCircle, Clock, AlertCircle } from "lucide-react";

const API_BASE = "https://travel-app-backend-production-1aeb.up.railway.app/api/v1";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  reservations: null;
  visa_applications: null;
  support_tickets: null;
}

interface Ticket {
  id: number;
  user_id: number;
  User: User;
  subject: string;
  message: string;
  status: string;
}

interface SupportPageProps {
  token: string;
  user: any;
}

export default function SupportPage({ token, user }: SupportPageProps) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    subject: "",
    message: "",
  });

  useEffect(() => {
    fetchMyTickets();
  }, []);

  const fetchMyTickets = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/support/user/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setTickets(data.data || []);
    } catch (err) {
      console.error("Error fetching tickets:", err);
    }
    setLoading(false);
  };

  const submitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/support`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...form, userId: user?.id }),
      });

      if (res.ok) {
        alert("Support ticket created!");
        fetchMyTickets();
        setForm({ subject: "", message: "" });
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
      case "resolved":
        return { icon: CheckCircle, bgClass: "bg-green-100", textClass: "text-green-700" };
      case "in_progress":
        return { icon: Clock, bgClass: "bg-blue-100", textClass: "text-blue-700" };
      default:
        return { icon: AlertCircle, bgClass: "bg-yellow-100", textClass: "text-yellow-700" };
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center">
            <Headphones className="text-white" size={20} />
          </div>
          <h2 className="font-bold text-xl text-gray-900">Need Help?</h2>
        </div>

        <form onSubmit={submitTicket} className="space-y-4">
          <div className="relative">
            <MessageSquare className="absolute left-4 top-4 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Subject"
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-purple-500 outline-none transition-all"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              required
            />
          </div>

          <textarea
            placeholder="Describe your issue..."
            rows={4}
            className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-purple-500 outline-none transition-all resize-none"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-2xl font-semibold flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          >
            <Send size={20} />
            <span>{loading ? "Sending..." : "Submit Ticket"}</span>
          </button>
        </form>
      </div>

      <div>
        <h3 className="font-bold text-xl text-gray-900 mb-4">My Tickets</h3>
        
        {tickets.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-lg">
            <Headphones className="text-gray-400 mx-auto mb-4" size={48} />
            <p className="text-gray-600">No support tickets yet</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {tickets.map((ticket) => {
              const statusConfig = getStatusConfig(ticket.status);
              const StatusIcon = statusConfig.icon;

              return (
                <div key={ticket.id} className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center">
                        <Headphones className="text-white" size={22} />
                      </div>
                      <div className="flex-1">
                        {/* Display Subject */}
                        <h4 className="font-semibold text-gray-900 mb-1">{ticket.subject}</h4>

                        {/* Display User info */}
                        <p className="text-sm text-gray-600 mb-1">
                          From: {ticket.User?.name} ({ticket.User?.email})
                        </p>

                        {/* Display message */}
                        <p className="text-sm text-gray-600">{ticket.message}</p>
                      </div>
                    </div>

                    {/* Status badge */}
                    <span className={`inline-flex items-center space-x-1.5 px-4 py-2 rounded-full text-sm font-medium ${statusConfig.bgClass} ${statusConfig.textClass}`}>
                      <StatusIcon size={16} />
                      <span className="capitalize">{ticket.status.replace("_", " ")}</span>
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