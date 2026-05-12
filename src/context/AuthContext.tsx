"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

// ------------------ TYPES ------------------
interface User {
  _id: string;
  username: string;
  email: string;
  token?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (
    email: string,
    password: string
  ) => Promise<{ user: User; token: string }>;
  signup: (
    username: string,
    email: string,
    password: string
  ) => Promise<{ user: User; token: string }>;
  googleAuth: (credential: string) => Promise<{ user: User; token: string }>;
  logout: () => void;
  setUser: (user: User | null) => void;
}

// ------------------ CONTEXT ------------------
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const API_URL = "http://localhost:5000/api/auth";

  // Load token and fetch profile on mount
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
      fetchProfile(storedToken);
    }
  }, []);

  // ------------ FETCH PROFILE ------------
  const fetchProfile = async (jwt: string) => {
    try {
      const { data } = await axios.get(`${API_URL}/profile`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });

      // Backend sends _id, username, email
      setUser({
        _id: data._id,
        username: data.username,
        email: data.email,
      });
    } catch {
      logout();
    }
  };

  // ------------ LOGIN ------------
  const login = async (email: string, password: string) => {
    const { data } = await axios.post(`${API_URL}/login`, {
      email,
      password,
    });

    // Map backend response to user object
    const user = {
      _id: data._id,
      username: data.username,
      email: data.email,
    };

    setUser(user);
    setToken(data.token);
    localStorage.setItem("token", data.token);

    return { user, token: data.token };
  };

  // ------------ SIGNUP ------------
  const signup = async (username: string, email: string, password: string) => {
    const { data } = await axios.post(`${API_URL}/register`, {
      username,
      email,
      password,
    });

    const user = {
      _id: data._id,
      username: data.username,
      email: data.email,
    };

    setUser(user);
    setToken(data.token);
    localStorage.setItem("token", data.token);

    return { user, token: data.token };
  };

  // ------------ GOOGLE AUTH ------------
  const googleAuth = async (credential: string) => {
    const { data } = await axios.post(
      `${API_URL}/google`,
      { tokenId: credential },
      { headers: { "Content-Type": "application/json" } }
    );

    const user = {
      _id: data._id,
      username: data.username,
      email: data.email,
    };

    setUser(user);
    setToken(data.token);
    localStorage.setItem("token", data.token);

    return { user, token: data.token };
  };

  // ------------ LOGOUT ------------
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, login, signup, googleAuth, logout, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ------------------ CUSTOM HOOK ------------------
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

