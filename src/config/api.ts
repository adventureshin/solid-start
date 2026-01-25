const API_BASE_URL = "http://127.0.0.1:8000/api";

export const apiConfig = {
  baseUrl: API_BASE_URL,
  endpoints: {
    chefs: `${API_BASE_URL}/chef`,
    auth: {
      googleLogin: `${API_BASE_URL}/auth/google/login`,
      googleCallback: `${API_BASE_URL}/auth/google/callback`,
    },
  },
} as const;

export async function fetchApi<T>(endpoint: string): Promise<T> {
  const response = await fetch(endpoint);
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  const data = await response.json();
  if (data.status !== "success") {
    throw new Error("API returned error status");
  }
  return data.result;
}
