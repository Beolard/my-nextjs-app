"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/checkout";
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(form.email, form.password);
      router.push(redirect);
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-white">
      <div className="hidden md:flex w-1/2 bg-yellow-300 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/pharmacy-bg.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10 text-center max-w-md p-10 text-black">
          <h1 className="text-4xl font-extrabold mb-4 leading-tight">
            Join Dokay Pharmacy Today
          </h1>
          <p className="text-lg mb-6 text-gray-800">
            Enjoy seamless shopping, quick delivery, and unbeatable prices on authentic medicines.
          </p>
          <Link
            href="/"
            className="inline-block bg-black text-yellow-300 py-2 px-5 rounded-lg shadow-md hover:bg-gray-800 transition"
          >
            ← Go back home
          </Link>
        </div>
      </div>

      <div className="flex items-center justify-center w-full lg:w-1/2 px-6 sm:px-10">
        <div className="w-full max-w-md bg-white border border-gray-100 shadow-xl rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-black text-center mb-6">
            Login to your account
          </h2>

          {error && <p className="text-red-600 text-center mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="relative">
              <label className="block text-gray-700 mb-1 font-medium">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300 pr-10"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-10 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-yellow-300 hover:bg-yellow-400 text-black font-semibold py-3 rounded-lg transition disabled:opacity-70"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="mt-6 text-center text-gray-600">
            <p>
              Don’t have an account?{" "}
              <Link
                href="/signup"
                className="text-yellow-300 font-medium hover:underline"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
