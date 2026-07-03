const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("cr_token") : null;

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Request failed" }));
    throw new Error(err.message || `HTTP ${res.status}`);
  }

  return res.json();
}

/* ── Auth ── */
export const authAPI = {
  register: (data: { name: string; email: string; password: string }) =>
    request<{ user: unknown; token: string }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  login: (data: { email: string; password: string }) =>
    request<{ user: unknown; token: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  me: () => request<{ user: unknown }>("/users/me"),
};

/* ── Sessions ── */
export const sessionAPI = {
  create: (data: {
    name: string;
    type: string;
    maxMembers: number;
    durationHours: number;
    destination?: { lat: number; lng: number; address: string };
  }) =>
    request<{ session: unknown }>("/sessions", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  get: (code: string) => request<{ session: unknown }>(`/sessions/${code}`),

  join: (id: string) =>
    request<{ session: unknown }>(`/sessions/${id}/join`, { method: "POST" }),

  leave: (id: string) =>
    request<void>(`/sessions/${id}/leave`, { method: "POST" }),

  end: (id: string) =>
    request<void>(`/sessions/${id}/end`, { method: "POST" }),

  setDestination: (
    id: string,
    dest: { lat: number; lng: number; address: string }
  ) =>
    request<void>(`/sessions/${id}/destination`, {
      method: "POST",
      body: JSON.stringify(dest),
    }),
};

/* ── Rides ── */
export const rideAPI = {
  history: () => request<{ rides: unknown[] }>("/rides/history"),
  summary: (id: string) => request<{ summary: unknown }>(`/rides/${id}/summary`),
};

/* ── Groups ── */
export const groupAPI = {
  list: () => request<{ groups: unknown[] }>("/groups"),
  get: (id: string) => request<{ group: unknown }>(`/groups/${id}`),
};

/* ── Alerts ── */
export const alertAPI = {
  list: () => request<{ alerts: unknown[] }>("/alerts"),
};
