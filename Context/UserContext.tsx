// Context/UserContext.tsx
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Role = "USER" | "ADMIN";

export interface User {
  id: string;
  name: string;
  number: string;
  role: Role;
}

interface UserContextType {
  user: User | null;
  loading: boolean;
  setUser: (user: User) => void;
  clearUser: () => void;
  refreshUser: () => Promise<User | null>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async (): Promise<User | null> => {
    const response = await fetch("/api/users", {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });

    if (response.status === 401) {
      return null;
    }

    if (!response.ok) {
      throw new Error("Unable to verify the current session.");
    }

    return (await response.json()) as User;
  };

  const refreshUser = async (): Promise<User | null> => {
    try {
      setLoading(true);
      const currentUser = await fetchUser();
      setUser(currentUser);
      return currentUser;
    } catch (error) {
      console.error("Failed to get user:", error);
      setUser(null);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    fetchUser()
      .then((data) => {
        if (active) setUser(data);
      })
      .catch((error) => {
        console.error("Failed to get user:", error);
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const clearUser = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        setUser,
        clearUser,
        refreshUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUser must be used inside UserProvider");
  }

  return context;
}