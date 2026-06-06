"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap, Mail, Lock, Eye, EyeOff, ShieldCheck, Sparkles, Loader2, AlertCircle } from "lucide-react";

export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");

      setSuccess(true);
      
      // Delay redirect slightly for better UX/transition
      setTimeout(() => {
        if (data.user.role === "admin") {
          router.push("/admin");
        } else {
          router.push("/");
        }
      }, 800);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="flex flex-col min-h-screen py-20 items-center justify-center bg-gradient-to-b from-blue-50/50 via-background to-background dark:from-blue-950/10 dark:via-background dark:to-background relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/10 blur-[100px] -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[35%] h-[35%] rounded-full bg-amber-400/5 blur-[90px] -z-10" />

      <div className="w-full max-w-md px-4 sm:px-6 relative z-10">
        <div className="glass border border-slate-200/50 dark:border-slate-800/50 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-8 animate-in zoom-in-95 duration-300">
          
          {/* Logo & Header */}
          <div className="text-center space-y-3">
            <Link href="/" className="inline-flex items-center gap-2 group justify-center">
              <div className="bg-primary p-2.5 rounded-xl text-primary-foreground group-hover:scale-105 transition-transform duration-300">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-foreground">
                GLOBAL<span className="text-secondary font-black">.</span>PEAK
              </span>
            </Link>
            <h2 className="text-2xl font-extrabold text-foreground">Welcome Back</h2>
            <p className="text-muted-foreground text-xs sm:text-sm">
              Log in to access your student portal and track visa status
            </p>
          </div>

          {success ? (
            <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-400 p-6 rounded-2xl text-center space-y-4">
              <ShieldCheck className="h-10 w-10 text-emerald-500 mx-auto" />
              <h3 className="text-base font-bold">Authentication Success</h3>
              <p className="text-xs leading-relaxed">
                Loading your customized study portal. Welcome to Global Peak!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Email Address
                </label>
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                    Password
                  </label>
                  <a href="#" className="text-xs font-bold text-primary dark:text-blue-400 hover:underline">
                    Forgot?
                  </a>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 flex items-center gap-3 relative">
                  <Lock className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="bg-red-50 dark:bg-red-950/20 border border-red-200/60 dark:border-red-900/30 text-red-700 dark:text-red-400 p-4 rounded-xl text-xs flex gap-2.5 items-center">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground font-extrabold text-sm py-3.5 rounded-xl hover:bg-opacity-95 shadow-md active:scale-98 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    Logging in...
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </>
                ) : (
                  "Log In to Portal"
                )}
              </button>
            </form>
          )}

          <div className="border-t border-slate-200 dark:border-slate-800/80 my-2 pt-4 text-center">
            <span className="text-xs sm:text-sm text-slate-500">Don't have an account? </span>
            <Link
              href="/signup"
              className="text-xs sm:text-sm font-bold text-primary dark:text-blue-400 hover:underline"
            >
              Start Free Assessment
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
