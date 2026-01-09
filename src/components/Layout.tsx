import React, { useState } from "react";
import { useNavigate, useLocation, Outlet, replace } from "react-router-dom";
import { Plane, Hotel, FileText, Headphones, Briefcase, Menu, X, LogOut, User, Sparkles } from "lucide-react";

interface LayoutProps {
  user: any;
  onLogout: () => void;
  children: React.ReactNode;
}

const tabs = [
  { id: "flights", icon: Plane, label: "Flights", path: "/flights" },
  { id: "hotels", icon: Hotel, label: "Hotels", path: "/hotels" },
  { id: "visa", icon: FileText, label: "Visa", path: "/visa" },
  { id: "support", icon: Headphones, label: "Support", path: "/support" },
  { id: "bookings", icon: Briefcase, label: "My Trips", path: "/bookings" },
];

export default function Layout({ user, onLogout, children }: LayoutProps) {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const handleLogout = () => {
    onLogout();
    setShowMenu(false);
    navigate("/login",{replace:true});
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="px-6 py-5">
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <div className="flex items-center space-x-4 cursor-pointer" onClick={() => navigate("/flights")}>
              <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center">
                <Plane size={24} />
              </div>
              <div>
                <h1 className="font-bold text-xl">Wanderlust</h1>
                <p className="text-sm text-white/80">Welcome, {user?.name?.split(" ")[0]}</p>
              </div>
            </div>
            
            <button onClick={() => setShowMenu(!showMenu)} className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
              {showMenu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {showMenu && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowMenu(false)} />
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl p-8">
            <div className="mb-10">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-4">
                <User className="text-white" size={36} />
              </div>
              <h2 className="font-bold text-2xl text-gray-900">{user?.name}</h2>
              <p className="text-gray-600">{user?.email}</p>
            </div>
            <button
              onClick={() => { handleLogout() }}
              className="flex items-center space-x-4 w-full p-4 text-red-600 hover:bg-red-50 rounded-xl transition-all"
            >
              <LogOut size={22} />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      )}

      <div className="bg-white shadow sticky top-0 z-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex overflow-x-auto px-4 py-3 gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className={`flex items-center space-x-2.5 px-5 py-3 rounded-xl whitespace-nowrap transition-all ${
                  location.pathname === tab.path
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                <tab.icon size={20} />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-6 pb-24">
        {children}
        <Outlet/>
      </main>
    </div>
  );
}
