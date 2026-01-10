const API_BASE = "https://travel-app-backend-production-1aeb.up.railway.app/api/v1";

export const authService = {
  login: async (email: string, password: string) => {
    const res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },
  
  signup: async (name: string, email: string, password: string) => {
    const res = await fetch(`${API_BASE}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    return res.json();
  }
};

export const flightsService = {
  getAll: async () => {
    const res = await fetch(`${API_BASE}/flights`);
    return res.json();
  },
  
  getByCity: async (city: string) => {
    const res = await fetch(`${API_BASE}/flights/city/${city}`);
    return res.json();
  },
  
  getByDate: async (date: string) => {
    const res = await fetch(`${API_BASE}/flights/date/${date}`);
    return res.json();
  },
  
  book: async (token: string, userId: number, flightId: number) => {
    const res = await fetch(`${API_BASE}/flights/book`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId, flight_id: flightId }),
    });
    return res.json();
  },
  
  getUserFlights: async (token: string, userId: number) => {
    const res = await fetch(`${API_BASE}/flights/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  }
};

export const hotelsService = {
  getAll: async () => {
    const res = await fetch(`${API_BASE}/hotels`);
    return res.json();
  },
  
  getByCity: async (city: string) => {
    const res = await fetch(`${API_BASE}/hotels/city/${city}`);
    return res.json();
  },
  
  getByCheckin: async (checkin: string) => {
    const res = await fetch(`${API_BASE}/hotels/checkin/${checkin}`);
    return res.json();
  },
  
  book: async (token: string, userId: number, hotelId: number) => {
    const res = await fetch(`${API_BASE}/hotels/book`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId, hotel_id: hotelId }),
    });
    return res.json();
  },
  
  getUserHotels: async (token: string, userId: number) => {
    const res = await fetch(`${API_BASE}/hotels/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  }
};

export const visaService = {
  getUserVisas: async (token: string, userId: number) => {
    const res = await fetch(`${API_BASE}/visas/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  },
  
  submit: async (token: string, visaData: any) => {
    const res = await fetch(`${API_BASE}/visas`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(visaData),
    });
    return res.json();
  }
};

export const supportService = {
  getUserTickets: async (token: string, userId: number) => {
    const res = await fetch(`${API_BASE}/support/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  },
  
  submit: async (token: string, ticketData: any) => {
    const res = await fetch(`${API_BASE}/support`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(ticketData),
    });
    return res.json();
  }
};