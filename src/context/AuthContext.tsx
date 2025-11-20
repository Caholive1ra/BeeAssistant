import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type User = {
  id: number;
  email: string;
};

type AuthContextValue = {
  user: User | null;
  token: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
const STORAGE_KEY = "bee-assistant-auth";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const parseErrorMessage = async (response: Response) => {
  try {
    const data = await response.json();
    return data?.detail || data?.message || "Erro ao comunicar com o servidor.";
  } catch {
    return response.statusText || "Erro ao comunicar com o servidor.";
  }
};

type StoredAuth = {
  token: string;
  user: User | null;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const clearAuth = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const saveAuth = useCallback((newToken: string, userData: User) => {
    setToken(newToken);
    setUser(userData);
    const payload: StoredAuth = { token: newToken, user: userData };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, []);

  const fetchCurrentUser = useCallback(
    async (currentToken: string) => {
      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
        });
        if (!response.ok) {
          throw new Error(await parseErrorMessage(response));
        }
        const userData: User = await response.json();
        saveAuth(currentToken, userData);
      } catch (error) {
        clearAuth();
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [clearAuth, saveAuth]
  );

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      setLoading(false);
      return;
    }

    try {
      const parsed: StoredAuth = JSON.parse(stored);
      if (parsed?.token) {
        fetchCurrentUser(parsed.token).catch(() => {
          // errors already handled in fetchCurrentUser
        });
      } else {
        setLoading(false);
      }
    } catch {
      clearAuth();
      setLoading(false);
    }
  }, [clearAuth, fetchCurrentUser]);

  const register = useCallback(async (email: string, password: string) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error(await parseErrorMessage(response));
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error(await parseErrorMessage(response));
      }

      const data = await response.json();
      await fetchCurrentUser(data.access_token);
    },
    [fetchCurrentUser]
  );

  const logout = useCallback(() => {
    clearAuth();
  }, [clearAuth]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(user && token),
      login,
      register,
      logout,
    }),
    [user, token, loading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }
  return context;
};

