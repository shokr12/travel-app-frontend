import React, { useState } from "react";
import { Plane, User, Mail, Lock, ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const API_BASE = "https://travel-app-backend-production-1aeb.up.railway.app/api/v1";

interface AuthPageProps {
  onAuth: (token: string, user: any) => void;
}

export default function AuthPage({ onAuth }: AuthPageProps) {
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [loading, setLoading] = useState(false);
  const [authData, setAuthData] = useState({
    email: "",
    password: "",
    name: "",
  });

  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const endpoint = authMode === "login" ? "/login" : "/signup";
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          authMode === "login"
            ? { email: authData.email, password: authData.password }
            : authData
        ),
      });

      const data = await res.json();
      console.log(`${authMode} response:`, data);
      if (res.ok) {
        // Use a consistent way to extract token and user
        let token = data.token || data.data?.token;
        let user = data.user || data.data?.user;
        console.log("Extracted token:", token);
        console.log("Extracted user:", user);

        // Force a login if signup didn't return a token (common in some APIs)
        if (authMode === "signup" && !token) {
          console.log("AuthPage: Signup success, but no token. Starting auto-login delay...");
          try {
            // Give backend a moment to persist the user
            await new Promise(resolve => setTimeout(resolve, 800));
            
            console.log("AuthPage: Attempting auto-login now...");
            const loginRes = await fetch(`${API_BASE}/login`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ 
                email: authData.email, 
                password: authData.password 
              }),
            });
            
            if (loginRes.ok) {
              const loginData = await loginRes.json();
              console.log("AuthPage: Auto-login success:", loginData);
              token = loginData.token || loginData.data?.token;
              user = loginData.user || loginData.data?.user;
            } else {
              console.warn("AuthPage: Auto-login response not OK:", loginRes.status);
            }
          } catch (e) {
            console.error("AuthPage: Auto-login exception:", e);
          }
        }

        if (token) {
          console.log("AuthPage: Success with token, calling onAuth and navigate");
          localStorage.setItem("token", token);
          if (user) localStorage.setItem("user", JSON.stringify(user));
          
          onAuth(token, user);
          setLoading(false);
          // Standard login logic usually works here
          navigate("/flights", { replace: true });
        } else if (authMode === "signup") {
          console.log("AuthPage: Signup success but NO TOKEN found");
          alert("Account created successfully! Please sign in.");
          setAuthMode("login");
          setLoading(false);
        }
      } else {
        alert(data.message || "Failed. Please try again.");
        setLoading(false);
      }
    } catch (err) {
      alert("Connection error.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur rounded-3xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="relative inline-block mb-6">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg">
              <Plane className="text-white" size={40} />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
              <Sparkles size={14} className="text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Wanderlust</h1>
          <p className="text-gray-600">Your journey begins here</p>
        </div>

        <div className="flex bg-gray-100 rounded-2xl p-1.5 mb-6">
          {["login", "signup"].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setAuthMode(mode as "login" | "signup")}
              className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                authMode === mode
                  ? "bg-white text-gray-900 shadow"
                  : "text-gray-600"
              }`}
            >
              {mode === "login" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {authMode === "signup" && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all"
                value={authData.name}
                onChange={(e) => setAuthData({ ...authData, name: e.target.value })}
                required={authMode === "signup"}
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all"
              value={authData.email}
              onChange={(e) => setAuthData({ ...authData, email: e.target.value })}
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all"
              value={authData.password}
              onChange={(e) => setAuthData({ ...authData, password: e.target.value })}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-2xl font-semibold flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] disabled:opacity-50"
          >
            <span>{loading ? "Processing..." : authMode === "login" ? "Sign In" : "Create Account"}</span>
            {!loading && <ArrowRight size={20} />}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          {authMode === "login" ? (
            <>Don't have an account? <button onClick={() => setAuthMode("signup")} className="text-blue-600 font-medium">Sign up</button></>
          ) : (
            <>Already have an account? <button onClick={() => setAuthMode("login")} className="text-blue-600 font-medium">Sign in</button></>
          )}
        </p>
      </div>
    </div>
  );
}