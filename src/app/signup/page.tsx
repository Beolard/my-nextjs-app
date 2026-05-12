"use client";

import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { GoogleLogin, CredentialResponse } from "@react-oauth/google";
import axios from "axios";

export default function SignupPage() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [agreePolicy, setAgreePolicy] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const { signup, googleAuth } = useAuth();
  const router = useRouter();

  // ------------------ Manual Signup ------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!agreePolicy) {
      setError("You must agree to the terms and privacy policy");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await signup(form.username, form.email, form.password);
      router.push("/login"); // redirect to login page after signup
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Signup failed");
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Signup failed");
      }
    }
  };

  const handleGoogleAuth = async (response: CredentialResponse) => {
    try {
      if (!response.credential) return;

      await googleAuth(response.credential);
      router.push("/login"); // redirect to login page after Google signup
    } catch (err) {
      setError("Google login/signup failed");
    }
  };

  // ------------ PASSWORD STRENGTH CHECK ------------
  const isStrongPassword = (password: string) => {
    const conditions = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      specialChar: /[!@#$%^&*]/.test(password),
    };
    return conditions;
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-yellow-50 to-white">
      {/* LEFT SIDE INFO */}
      <div className="hidden md:flex w-1/2 bg-yellow-300 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/pharmacy-bg.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10 text-center max-w-md p-10 text-black">
          <h1 className="text-4xl font-extrabold mb-4 leading-tight">
            Join Dokay Pharmacy Today
          </h1>
          <p className="text-lg mb-6 text-gray-800">
            Seamless shopping, quick delivery, and authentic medicines.
          </p>
          <Link
            href="/"
            className="inline-block bg-black text-yellow-300 py-2 px-5 rounded-lg shadow-md hover:bg-gray-800 transition"
          >
            ← Go back home
          </Link>
        </div>
      </div>

      {/* RIGHT SIDE - FORM */}
      <div className="flex items-center justify-center w-full md:w-1/2 px-6 sm:px-10">
        <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-center mb-2">Create an Account</h2>

          {error && <p className="text-red-600 text-center mb-4">{error}</p>}

          {/* Google login/signup */}
          <div className="flex justify-center mb-4">
            <GoogleLogin
              onSuccess={handleGoogleAuth}
              onError={() => setError("Google login failed")}
              type="standard"
              theme="outline"
              size="large"
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-gray-700 mb-1">Username</label>
              <input
                type="text"
                placeholder="Enter your Username"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300"
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 mb-1">Email Address</label>
             <input
  type="email"
  name="email"
  autoComplete="email"
  placeholder="Enter your email"
  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300"
  onChange={(e) => setForm({ ...form, email: e.target.value })}
  required
/>
            </div>

            {/* Password */}
            <div className="relative">
              <label className="block text-gray-700 mb-1">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300 pr-10"
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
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
              {passwordFocused && (
                <ul className="text-sm text-gray-600 mt-1 ml-2 space-y-1">
                  {Object.entries(isStrongPassword(form.password)).map(([key, value]) => (
                    <li key={key} className={value ? "text-green-600" : "text-red-600"}>
                      {key === "length" && "At least 8 characters"}
                      {key === "uppercase" && "At least 1 uppercase letter"}
                      {key === "lowercase" && "At least 1 lowercase letter"}
                      {key === "number" && "At least 1 number"}
                      {key === "specialChar" && "At least 1 special character (!@#$%^&*)"}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <label className="block text-gray-700 mb-1">Confirm Password</label>
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300 pr-10"
                onChange={(e) =>
                  setForm({ ...form, confirmPassword: e.target.value })
                }
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-10 text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Agree to Policy */}
            <div className="flex items-center space-x-2">
              <input
  type="checkbox"
  checked={agreePolicy}
  onChange={() => setAgreePolicy(!agreePolicy)}
  id="agreePolicy"
  className="accent-yellow-300 w-4 h-4"
/>
              <label htmlFor="agreePolicy" className=" text-sm">
                I agree to the <Link href="/terms" className="text-yellow-300 underline">Terms & Privacy Policy</Link>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-300 font-semibold py-3 rounded-lg transition disabled:opacity-50"
              disabled={!agreePolicy}
            >
              Sign Up
            </button>
          </form>

          <div className="mt-6 text-center text-gray-600">
            <p>
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-yellow-300 font-medium hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

