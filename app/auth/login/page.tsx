"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function LoginPage() {
  const [form, setForm] = useState({ firstName: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // DEBUG: Check frontend data before sending
    console.log("DEBUG: Sending to API:", form);

    try {
      const res = await fetch("/api/doctors/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        console.log("DEBUG: Login Successful!", data);

        // 1. Set Cookie for Middleware (Server-side)
        Cookies.set("access_token", data.access_token, { expires: 7 });

        // 2. Set LocalStorage for Sidebar Timer & Axios (Client-side)
        localStorage.setItem("access_token", data.access_token);
        localStorage.setItem("refresh_token", data.refresh_token);

        // 3. Redirect to dashboard
        router.push("/dashboard");
      } else {
        console.error("DEBUG: Login Rejected:", data.message);
        setError(data.message || "Invalid Name or Password");
      }
    } catch (err) {
      console.error("DEBUG: Connection Error:", err);
      setError("Server connection failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 font-sans" dir="rtl">
      <div className="w-full max-w-md p-10 bg-white shadow-xl rounded-3xl">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-800">دخول الطبيب (Test Mode)</h1>
          <p className="text-slate-400 text-sm mt-2">استخدم الاسم والباسورد للتجربة</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {error && (
            <div className="p-3 text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2 mr-1">الاسم الأول</label>
            <input
              type="text"
              placeholder="e.g. Majdi"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2 mr-1">كلمة المرور</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-white transition-all ${
              loading ? "bg-slate-300" : "bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-100"
            }`}
          >
            {loading ? "جاري التحقق..." : "تسجيل الدخول"}
          </button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <p className="text-[10px] text-blue-800 text-center leading-relaxed">
            <strong>Testing Note:</strong> <br />
            Name: <span className="font-mono">Majdi</span> | Password: <span className="font-mono">password123</span>
          </p>
        </div>
      </div>
    </div>
  );
}