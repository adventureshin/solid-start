import { createSignal } from "solid-js";

const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";

export interface AccessToken {
  expired_in: number;
  issued_at: number;
  token: string;
  token_type: string;
}

export interface AuthTokens {
  access_token: AccessToken;
  refresh_token: string;
}

const [isLoggedIn, setIsLoggedIn] = createSignal(hasStoredToken());

function hasStoredToken(): boolean {
  if (typeof window === "undefined") return false;
  return !!localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function saveTokens(tokens: AuthTokens): void {
  localStorage.setItem(ACCESS_TOKEN_KEY, JSON.stringify(tokens.access_token));
  localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh_token);
  setIsLoggedIn(true);
}

export function getAccessToken(): AccessToken | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(ACCESS_TOKEN_KEY);
  return stored ? JSON.parse(stored) : null;
}

export function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function clearTokens(): void {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  setIsLoggedIn(false);
}

export function isAuthenticated(): boolean {
  const token = getAccessToken();
  if (!token) return false;
  return Date.now() < token.expired_in;
}

export { isLoggedIn };