"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { GraduationCap, Mail, Phone, User, Globe, BookOpen, ChevronRight, ShieldCheck, Sparkles, Lock, Loader2, AlertCircle } from "lucide-react";

function SignupContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const isAgent = searchParams.get("type") === "agent";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [degreeLevel, setDegreeLevel] = useState("Bachelor's");
  const [studyDestination, setStudyDestination] = useState("Turkey");
  const [courseInterest, setCourseInterest] = useState("");
  const [targetUni, setTargetUni] = useState("");
  const [agentReferral, setAgentReferral] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const courseParam = searchParams.get("course");
    const uniParam = searchParams.get("uni");
    const agentParam = searchParams.get("agent");
    
    if (courseParam) setCourseInterest(courseParam);
    if (uniParam) setTargetUni(uniParam);
    if (agentParam) setAgentReferral(agentParam);
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      if (isAgent) {
        if (!password || password.length < 6) {
          throw new Error("A secure password (minimum 6 characters) is required to access the agent portal.");
        }
        const signupRes = await fetch("/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: fullName, email, password, role: "counselor" }),
        });
        const signupData = await signupRes.json();
        if (!signupRes.ok) throw new Error(signupData.error || "Failed to create agent account");
      } else {
        // 1. If password is provided, register a student user account
        if (password) {
          const signupRes = await fetch("/api/auth/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: fullName, email, password, agentEmail: agentReferral }),
          });
          const signupData = await signupRes.json();
          if (!signupRes.ok) throw new Error(signupData.error || "Failed to create user account");
        }

        // 2. Submit student assessment lead to database
        const res = await fetch("/api/assessments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName,
            email,
            phoneNumber,
            degreeLevel,
            studyDestination,
            courseInterest,
            targetUni,
            agentEmail: agentReferral
          })
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to submit assessment lead");
      }

      setSuccess(true);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="glass border border-slate-200/50 dark:border-slate-800/50 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-8 animate-in zoom-in-95 duration-300">
      {/* Header */}
      <div className="text-center space-y-3">
        <Link href="/" className="inline-flex items-center gap-2 group justify-center">
          <div className="bg-primary p-2.5 rounded-xl text-primary-foreground group-hover:scale-105 transition-transform duration-300">
            <GraduationCap className="h-6 w-6" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-foreground">
            GLOBAL<span className="text-secondary font-black">.</span>PEAK
          </span>
        </Link>
        <h2 className="text-2xl font-extrabold text-foreground">
          {isAgent ? "Agent Partnership Registration" : "Free Study Assessment"}
        </h2>
        <p className="text-muted-foreground text-xs sm:text-sm">
          {isAgent 
            ? "Register your agency profile to manage student files, track visa status, and collaborate with us."
            : "Submit your academic details to receive personalized scholarship placements"
          }
        </p>
      </div>

      {success ? (
        <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-400 p-8 rounded-2xl text-center space-y-4">
          <ShieldCheck className="h-12 w-12 text-emerald-500 mx-auto" />
          <h3 className="text-lg font-bold">
            {isAgent ? "Agency Account Registered!" : "Assessment Submitted!"}
          </h3>
          <p className="text-sm leading-relaxed">
            {isAgent ? (
              <>
                Thank you, <strong>{fullName}</strong>. Your agency account has been created successfully. You can now log in to access the agent portal.
              </>
            ) : (
              <>
                Thank you, <strong>{fullName}</strong>. Your profile has been queued for evaluation. An expert advisor will contact you at <strong>{phoneNumber}</strong> or via <strong>{email}</strong> within 24 hours with custom admissions options.
              </>
            )}
          </p>
          <div className="pt-2">
            <Link
              href={isAgent ? "/login" : "/"}
              className="inline-block bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-bold text-xs hover:bg-opacity-95 transition-all shadow-sm"
            >
              {isAgent ? "Log In to Agent Portal" : "Back to Home"}
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Section 1: Contact Details */}
          <div className="space-y-4">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-1.5">
              1. Contact Information
            </div>
            
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                Full Name
              </label>
              <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 flex items-center gap-3">
                <User className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            {/* Grid Email + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Email Address
                </label>
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Phone Number
                </label>
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <input
                    type="tel"
                    required
                    placeholder="+234..."
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </div>
            </div>

            {/* Optional Password field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Password {isAgent ? "" : "(Optional)"}
                </label>
                <span className="text-[10px] text-slate-400 font-medium">
                  {isAgent 
                    ? "A secure password is required to access the agent portal"
                    : "Create a password to track visa & application"
                  }
                </span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 flex items-center gap-3">
                <Lock className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <input
                  type="password"
                  required={isAgent}
                  placeholder={isAgent ? "Create secure password" : "Create portal password (min. 6 characters)"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>
          </div>


          {/* Section 2: Study Program Details */}
          {!isAgent && (
            <div className="space-y-4 pt-2">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-1.5">
                2. Academic Interests
              </div>

            {/* Level + Destination Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Degree Level
                </label>
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <select
                    value={degreeLevel}
                    onChange={(e) => setDegreeLevel(e.target.value)}
                    className="w-full bg-transparent outline-none text-sm text-foreground cursor-pointer focus:ring-0"
                  >
                    <option value="Bachelor's" className="dark:bg-card">Bachelor's Degree</option>
                    <option value="Master's" className="dark:bg-card">Master's Degree</option>
                    <option value="PhD / Doctorate" className="dark:bg-card">PhD / Doctorate</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Preferred Country
                </label>
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 flex items-center gap-2">
                  <Globe className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <select
                    value={studyDestination}
                    onChange={(e) => setStudyDestination(e.target.value)}
                    className="w-full bg-transparent outline-none text-sm text-foreground cursor-pointer focus:ring-0"
                  >
                    <option value="Turkey" className="dark:bg-card">Turkey</option>
                    <option value="Poland" className="dark:bg-card">Poland</option>
                    <option value="Malaysia" className="dark:bg-card">Malaysia</option>
                    <option value="United Kingdom" className="dark:bg-card">United Kingdom</option>
                    <option value="Albania" className="dark:bg-card">Albania</option>
                    <option value="Egypt" className="dark:bg-card">Egypt</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Course Interest */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                Course of Interest
              </label>
              <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <input
                  type="text"
                  placeholder="e.g. Software Engineering or General Medicine"
                  value={courseInterest}
                  onChange={(e) => setCourseInterest(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            {/* Target University */}
            {targetUni && (
              <div className="bg-primary/5 border border-primary/10 rounded-xl p-3 text-xs flex justify-between items-center text-foreground font-semibold">
                <span>Selected School: <strong>{targetUni}</strong></span>
                <button
                  type="button"
                  onClick={() => setTargetUni("")}
                  className="text-secondary hover:underline cursor-pointer"
                >
                  Clear Selection
                </button>
              </div>
            )}
          </div>
          )}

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
                {isAgent ? "Registering Agency..." : "Submitting Assessment..."}
                <Loader2 className="h-4 w-4 animate-spin" />
              </>
            ) : (
              <>
                {isAgent ? "Register Agency Profile" : "Submit Assessment"}
                <ChevronRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      )}

      <div className="border-t border-slate-200 dark:border-slate-800/80 my-2 pt-4 text-center">
        <span className="text-slate-500 text-xs sm:text-sm">Already registered? </span>
        <Link
          href="/login"
          className="text-xs sm:text-sm font-bold text-primary dark:text-blue-400 hover:underline"
        >
          Log In to Portal
        </Link>
      </div>
    </div>
  );
}

export default function Signup() {
  return (
    <div className="flex flex-col min-h-screen py-20 items-center justify-center bg-gradient-to-b from-blue-50/50 via-background to-background dark:from-blue-950/10 dark:via-background dark:to-background relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/10 blur-[100px] -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[35%] h-[35%] rounded-full bg-amber-400/5 blur-[90px] -z-10" />

      <div className="w-full max-w-xl px-4 sm:px-6 relative z-10">
        <Suspense fallback={
          <div className="glass border border-slate-200/50 p-12 text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-r-2 border-primary mx-auto"></div>
          </div>
        }>
          <SignupContent />
        </Suspense>
      </div>
    </div>
  );
}
