"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Building, GraduationCap, Plus, Trash2, Edit2, Lock, Unlock,
  Sparkles, LogOut, Loader2, AlertCircle, CheckCircle2,
  User, Mail, Phone, Calendar, FileText,
  Download, UploadCloud, X, Tag, BookOpen,
  LayoutDashboard, Users, ClipboardList, Globe, TrendingUp,
} from "lucide-react";

const FIELD = "w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600/40 transition-all placeholder:text-slate-400";

const TAG_PRESETS = [
  { label: "Most Popular", color: "#c4904a" },
  { label: "Best Value",   color: "#2d6a4f" },
  { label: "EU Access",    color: "#4a6fa5" },
  { label: "Prestigious",  color: "#7b2d8b" },
  { label: "Affordable",   color: "#c0392b" },
  { label: "New Partner",  color: "#c4904a" },
  { label: "Top Rated",    color: "#0d7377" },
];

export default function AdminDashboard() {
  const [loginEmail, setLoginEmail]       = useState("admin@globalpeak.com");
  const [loginPassword, setLoginPassword] = useState("");
  const [isUnlocked, setIsUnlocked]       = useState(false);
  const [loginError, setLoginError]       = useState("");
  const [currentUser, setCurrentUser]     = useState<any>(null);

  const [activeTab, setActiveTab]         = useState("universities");
  const [loading, setLoading]             = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMsg, setErrorMsg]           = useState("");
  const [successMsg, setSuccessMsg]       = useState("");

  const [universities, setUniversities]   = useState<any[]>([]);
  const [courses, setCourses]             = useState<any[]>([]);
  const [assessments, setAssessments]     = useState<any[]>([]);
  const [applications, setApplications]   = useState<any[]>([]);
  const [users, setUsers]                 = useState<any[]>([]);

  const [showUniModal, setShowUniModal]         = useState(false);
  const [showCourseModal, setShowCourseModal]   = useState(false);
  const [showLeadModal, setShowLeadModal]       = useState(false);
  const [showAppModal, setShowAppModal]         = useState(false);
  const [showNewAppModal, setShowNewAppModal]   = useState(false);
  const [editTarget, setEditTarget]             = useState<any>(null);

  // University form
  const [uniName, setUniName]               = useState("");
  const [uniLocation, setUniLocation]       = useState("");
  const [uniCountry, setUniCountry]         = useState("Turkey");
  const [uniDescription, setUniDescription] = useState("");
  const [uniDisciplines, setUniDisciplines] = useState("");
  const [uniTag, setUniTag]                 = useState("");
  const [uniTagBg, setUniTagBg]             = useState("#c4904a");

  // Course form
  const [courseTitle, setCourseTitle]             = useState("");
  const [courseLevel, setCourseLevel]             = useState("Bachelor's");
  const [courseDuration, setCourseDuration]       = useState("4 Years");
  const [courseTuition, setCourseTuition]         = useState("");
  const [courseUni, setCourseUni]                 = useState("");
  const [courseCountry, setCourseCountry]         = useState("Turkey");
  const [courseDept, setCourseDept]               = useState("Medicine & Health");
  const [courseDescription, setCourseDescription] = useState("");
  const [courseRequirements, setCourseRequirements] = useState("");
  const [courseIntakes, setCourseIntakes]         = useState("");

  // Lead form
  const [leadTarget, setLeadTarget] = useState<any>(null);
  const [leadStatus, setLeadStatus] = useState("Pending");
  const [leadNotes, setLeadNotes]   = useState("");

  // App form
  const [appTarget, setAppTarget] = useState<any>(null);
  const [appStatus, setAppStatus] = useState("Applied");
  const [appNotes, setAppNotes]   = useState("");

  // New app form
  const [newAppStudentName, setNewAppStudentName]   = useState("");
  const [newAppStudentEmail, setNewAppStudentEmail] = useState("");
  const [newAppCourseId, setNewAppCourseId]         = useState("");
  const [newAppDocuments, setNewAppDocuments]       = useState<any[]>([]);
  const [newAppUploading, setNewAppUploading]       = useState(false);
  const [newAppError, setNewAppError]               = useState("");

  const countries       = ["Turkey", "Poland", "Malaysia", "United Kingdom", "Albania", "Egypt", "India", "China"];
  const countryFlag: Record<string, string> = {
    Turkey: "tr", Poland: "pl", Malaysia: "my",
    "United Kingdom": "gb", Albania: "al", Egypt: "eg", India: "in", China: "cn",
  };
  const levels = ["Bachelor's", "Master's", "PhD / Doctorate"];
  const depts  = ["Medicine & Health", "Engineering & Tech", "Computing & IT", "Business & Finance"];
  const appStatusSteps = ["Applied", "Documents Review", "Interview Scheduled", "Visa Approved", "Enrolled"];

  useEffect(() => {
    (async () => {
      try {
        const res  = await fetch("/api/auth/me");
        const data = await res.json();
        if (data.success && (data.user.role === "admin" || data.user.role === "counselor")) {
          setIsUnlocked(true);
          setCurrentUser(data.user);
          await fetchData();
        }
      } catch {}
      finally { setLoading(false); }
    })();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [d, l, a, u] = await Promise.all([
        fetch("/api/data").then(r => r.json()),
        fetch("/api/assessments").then(r => r.json()),
        fetch("/api/applications").then(r => r.json()),
        fetch("/api/users").then(r => r.json()),
      ]);
      setUniversities(d.universities || []);
      setCourses(d.courses || []);
      setAssessments(l.assessments || []);
      setApplications(a.applications || []);
      setUsers(u.users || []);
    } catch (err: any) { setErrorMsg(err.message); }
    finally { setLoading(false); }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(""); setLoading(true);
    try {
      const res  = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: loginEmail, password: loginPassword }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      if (data.user.role !== "admin" && data.user.role !== "counselor") throw new Error("Access denied.");
      setIsUnlocked(true); setCurrentUser(data.user);
      await fetchData();
    } catch (err: any) { setLoginError(err.message); setLoading(false); }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setIsUnlocked(false); setCurrentUser(null); setLoginPassword("");
    setUniversities([]); setCourses([]); setAssessments([]); setApplications([]); setUsers([]);
  };

  // University CRUD
  const saveUniversity = async (e: React.FormEvent) => {
    e.preventDefault(); setActionLoading(true); setErrorMsg(""); setSuccessMsg("");
    try {
      const res = await fetch("/api/universities", {
        method: editTarget ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editTarget?._id, name: uniName, location: uniLocation,
          country: uniCountry, description: uniDescription,
          disciplines: uniDisciplines.split(",").map(d => d.trim()).filter(Boolean),
          tag: uniTag, tagBg: uniTagBg,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccessMsg(editTarget ? "University updated!" : "University created!");
      setShowUniModal(false); resetUniForm(); await fetchData();
    } catch (err: any) { setErrorMsg(err.message); }
    finally { setActionLoading(false); }
  };

  const deleteUniversity = async (id: string) => {
    if (currentUser?.role !== "admin") return alert("Only admins can delete.");
    if (!confirm("Delete this university?")) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/universities?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccessMsg("University deleted."); await fetchData();
    } catch (err: any) { setErrorMsg(err.message); }
    finally { setActionLoading(false); }
  };

  // Course CRUD
  const saveCourse = async (e: React.FormEvent) => {
    e.preventDefault(); setActionLoading(true); setErrorMsg(""); setSuccessMsg("");
    try {
      const res = await fetch("/api/courses", {
        method: editTarget ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editTarget?._id, title: courseTitle, level: courseLevel,
          duration: courseDuration, tuition: courseTuition, university: courseUni,
          country: courseCountry, dept: courseDept, description: courseDescription,
          requirements: courseRequirements.split(",").map(r => r.trim()).filter(Boolean),
          intakes: courseIntakes.split(",").map(i => i.trim()).filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccessMsg(editTarget ? "Program updated!" : "Program created!");
      setShowCourseModal(false); resetCourseForm(); await fetchData();
    } catch (err: any) { setErrorMsg(err.message); }
    finally { setActionLoading(false); }
  };

  const deleteCourse = async (id: string) => {
    if (currentUser?.role !== "admin") return alert("Only admins can delete.");
    if (!confirm("Delete this program?")) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/courses?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccessMsg("Program deleted."); await fetchData();
    } catch (err: any) { setErrorMsg(err.message); }
    finally { setActionLoading(false); }
  };

  // Lead ops
  const saveLeadEvaluation = async (e: React.FormEvent) => {
    e.preventDefault(); setActionLoading(true);
    try {
      const res = await fetch("/api/assessments", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: leadTarget._id, status: leadStatus, notes: leadNotes }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccessMsg("Lead updated!"); setShowLeadModal(false); await fetchData();
    } catch (err: any) { setErrorMsg(err.message); }
    finally { setActionLoading(false); }
  };

  const deleteLead = async (id: string) => {
    if (currentUser?.role !== "admin") return alert("Only admins can delete.");
    if (!confirm("Delete this lead?")) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/assessments?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      setSuccessMsg("Lead deleted."); await fetchData();
    } catch (err: any) { setErrorMsg(err.message); }
    finally { setActionLoading(false); }
  };

  // App ops
  const saveAppEvaluation = async (e: React.FormEvent) => {
    e.preventDefault(); setActionLoading(true);
    try {
      const res = await fetch("/api/applications", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: appTarget._id, status: appStatus, notes: appNotes }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccessMsg("Application updated!"); setShowAppModal(false); await fetchData();
    } catch (err: any) { setErrorMsg(err.message); }
    finally { setActionLoading(false); }
  };

  const deleteApplication = async (id: string) => {
    if (currentUser?.role !== "admin") return alert("Only admins can delete.");
    if (!confirm("Delete this application?")) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/applications?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      setSuccessMsg("Application deleted."); await fetchData();
    } catch (err: any) { setErrorMsg(err.message); }
    finally { setActionLoading(false); }
  };

  // User ops
  const toggleUserRole = async (userId: string, targetRole: string) => {
    if (currentUser?.role !== "admin") return alert("Only admins can change roles.");
    if (!confirm(`Set role to ${targetRole}?`)) return;
    setActionLoading(true);
    try {
      const res = await fetch("/api/users", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: userId, role: targetRole }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccessMsg("Role updated!"); await fetchData();
    } catch (err: any) { setErrorMsg(err.message); }
    finally { setActionLoading(false); }
  };

  const deleteUserAccount = async (userId: string) => {
    if (currentUser?.role !== "admin") return alert("Only admins can delete.");
    if (!confirm("Delete this account?")) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/users?id=${userId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      setSuccessMsg("User deleted."); await fetchData();
    } catch (err: any) { setErrorMsg(err.message); }
    finally { setActionLoading(false); }
  };

  // Form resets
  const resetUniForm = () => { setUniName(""); setUniLocation(""); setUniCountry("Turkey"); setUniDescription(""); setUniDisciplines(""); setUniTag(""); setUniTagBg("#c4904a"); setEditTarget(null); };
  const openEditUni  = (uni: any) => { setEditTarget(uni); setUniName(uni.name); setUniLocation(uni.location); setUniCountry(uni.country.trim()); setUniDescription(uni.description); setUniDisciplines(uni.disciplines.join(", ")); setUniTag(uni.tag || ""); setUniTagBg(uni.tagBg || "#c4904a"); setShowUniModal(true); };
  const resetCourseForm = () => { setCourseTitle(""); setCourseLevel("Bachelor's"); setCourseDuration("4 Years"); setCourseTuition(""); setCourseUni(universities[0]?.name || ""); setCourseCountry("Turkey"); setCourseDept("Medicine & Health"); setCourseDescription(""); setCourseRequirements(""); setCourseIntakes(""); setEditTarget(null); };
  const openEditCourse  = (c: any) => { setEditTarget(c); setCourseTitle(c.title); setCourseLevel(c.level); setCourseDuration(c.duration); setCourseTuition(c.tuition); setCourseUni(c.university); setCourseCountry(c.country); setCourseDept(c.dept); setCourseDescription(c.description); setCourseRequirements(Array.isArray(c.requirements) ? c.requirements.join(", ") : ""); setCourseIntakes(Array.isArray(c.intakes) ? c.intakes.join(", ") : ""); setShowCourseModal(true); };
  const resetNewAppForm = () => { setNewAppStudentName(""); setNewAppStudentEmail(""); setNewAppCourseId(courses[0]?._id || ""); setNewAppDocuments([]); setNewAppUploading(false); setNewAppError(""); };

  const handleDocUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const file = e.target.files?.[0]; if (!file) return;
    setNewAppUploading(true);
    try {
      const fd = new FormData(); fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setNewAppDocuments(prev => [...prev, { name: `${type} - ${file.name}`, url: data.url, uploadedAt: new Date() }]);
    } catch (err: any) { setNewAppError(err.message); }
    finally { setNewAppUploading(false); }
  };

  const submitNewApp = async (e: React.FormEvent) => {
    e.preventDefault(); setActionLoading(true); setNewAppError("");
    try {
      const res = await fetch("/api/applications", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ courseId: newAppCourseId, studentName: newAppStudentName, studentEmail: newAppStudentEmail, documents: newAppDocuments }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccessMsg("Application submitted!"); setShowNewAppModal(false); resetNewAppForm(); await fetchData();
    } catch (err: any) { setNewAppError(err.message); }
    finally { setActionLoading(false); }
  };

  // ── Loading splash ──────────────────────────────────────────────────────────
  if (loading && !isUnlocked) return (
    <div className="flex min-h-screen items-center justify-center" style={{ background: "#0b1a14" }}>
      <div className="flex flex-col items-center gap-4">
        <div className="text-xl font-black tracking-tight" style={{ color: "#f5f0e8" }}>GLOBAL<span style={{ color: "#c4904a" }}>.</span>PEAK</div>
        <Loader2 className="h-6 w-6 animate-spin" style={{ color: "#c4904a" }} />
      </div>
    </div>
  );

  // ── Login ───────────────────────────────────────────────────────────────────
  if (!isUnlocked) return (
    <div className="min-h-screen flex" style={{ background: "#0b1a14" }}>
      {/* Left decorative panel */}
      <div className="hidden lg:flex flex-col justify-between w-[420px] flex-shrink-0 p-12" style={{ background: "#0d2219" }}>
        <div>
          <div className="text-2xl font-black tracking-tight mb-1" style={{ color: "#f5f0e8" }}>GLOBAL<span style={{ color: "#c4904a" }}>.</span>PEAK</div>
          <div className="text-xs uppercase tracking-widest" style={{ color: "rgba(245,240,232,0.4)" }}>Admin Console</div>
        </div>
        <div className="space-y-6">
          {[{ n: "Universities", v: "Active Partner" }, { n: "Applications", v: "Managed Here" }, { n: "Student Leads", v: "Tracked Live" }].map(item => (
            <div key={item.n} className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(196,144,74,0.15)" }}>
                <Globe className="h-4 w-4" style={{ color: "#c4904a" }} />
              </div>
              <div>
                <div className="text-sm font-bold" style={{ color: "#f5f0e8" }}>{item.n}</div>
                <div className="text-xs" style={{ color: "rgba(245,240,232,0.4)" }}>{item.v}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-xs" style={{ color: "rgba(245,240,232,0.3)" }}>© {new Date().getFullYear()} Global Peak Consultancy</div>
      </div>

      {/* Right login form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl mb-5" style={{ background: "rgba(196,144,74,0.15)" }}>
              <Lock className="h-5 w-5" style={{ color: "#c4904a" }} />
            </div>
            <h1 className="text-2xl font-bold mb-1" style={{ color: "#f5f0e8" }}>Staff Sign In</h1>
            <p className="text-sm" style={{ color: "rgba(245,240,232,0.45)" }}>Access the Global Peak admin panel</p>
          </div>

          {loginError && (
            <div className="mb-5 flex items-center gap-2 text-red-400 text-xs px-4 py-3 rounded-xl border" style={{ background: "rgba(239,68,68,0.08)", borderColor: "rgba(239,68,68,0.2)" }}>
              <AlertCircle className="h-4 w-4 flex-shrink-0" />{loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "rgba(245,240,232,0.45)" }}>Email</label>
              <input type="email" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#f5f0e8" }}
                placeholder="admin@globalpeak.com" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "rgba(245,240,232,0.45)" }}>Password</label>
              <input type="password" required value={loginPassword} onChange={e => setLoginPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#f5f0e8" }}
                placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full py-3.5 rounded-xl text-sm font-bold transition-all hover:opacity-90 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              style={{ background: "#c4904a", color: "#0a120e" }}>
              Sign In to Console <Unlock className="h-4 w-4" />
            </button>
          </form>
          <div className="mt-6 text-center">
            <Link href="/" className="text-xs hover:underline" style={{ color: "rgba(245,240,232,0.35)" }}>← Back to website</Link>
          </div>
        </div>
      </div>
    </div>
  );

  // ── Dashboard ───────────────────────────────────────────────────────────────
  const tabs = [
    { id: "universities", label: "Universities", icon: Globe,          count: universities.length },
    { id: "courses",      label: "Programs",     icon: BookOpen,       count: courses.length },
    { id: "assessments",  label: "Leads",        icon: TrendingUp,     count: assessments.filter(a => a.status === "Pending").length, badge: true },
    { id: "applications", label: "Applications", icon: ClipboardList,  count: applications.filter(a => a.status === "Applied").length, badge: true },
    { id: "users",        label: "Users",        icon: Users,          count: users.length },
  ];

  const metrics = [
    { label: "Universities", value: universities.length,                                              color: "#10b981", bg: "rgba(16,185,129,0.12)" },
    { label: "Programs",     value: courses.length,                                                   color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
    { label: "New Leads",    value: assessments.filter(a => a.status === "Pending").length,            color: "#ef4444", bg: "rgba(239,68,68,0.12)" },
    { label: "Applications", value: applications.length,                                              color: "#8b5cf6", bg: "rgba(139,92,246,0.12)" },
    { label: "Users",        value: users.length,                                                     color: "#3b82f6", bg: "rgba(59,130,246,0.12)" },
  ];

  return (
    <div className="min-h-screen flex" style={{ background: "#f1ede3" }}>

      {/* ─── Sidebar ─── */}
      <aside className="fixed inset-y-0 left-0 w-64 flex-col z-40 hidden lg:flex shadow-xl" style={{ background: "#0b1a14" }}>
        {/* Logo */}
        <div className="px-6 py-6 border-b" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
          <div className="text-lg font-black tracking-tight" style={{ color: "#f5f0e8" }}>GLOBAL<span style={{ color: "#c4904a" }}>.</span>PEAK</div>
          <div className="text-[10px] uppercase tracking-widest mt-0.5" style={{ color: "rgba(245,240,232,0.35)" }}>Admin Console</div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 space-y-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer group"
                style={{
                  background: active ? "rgba(196,144,74,0.15)" : "transparent",
                  color: active ? "#c4904a" : "rgba(245,240,232,0.5)",
                }}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  <span>{tab.label}</span>
                </div>
                {tab.count > 0 && (
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                    style={{
                      background: tab.badge ? "#c4904a" : "rgba(255,255,255,0.1)",
                      color: tab.badge ? "#0a120e" : "rgba(245,240,232,0.6)",
                    }}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User footer */}
        <div className="px-4 py-4 border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-3 mb-3 px-2">
            <div className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
              style={{ background: "rgba(196,144,74,0.2)", color: "#c4904a" }}>
              {currentUser?.name?.[0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold truncate" style={{ color: "#f5f0e8" }}>{currentUser?.name?.split(" ")[0]}</div>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: "rgba(245,240,232,0.35)" }}>{currentUser?.role}</div>
            </div>
          </div>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer hover:bg-white/5"
            style={{ color: "rgba(245,240,232,0.4)" }}>
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
          <Link href="/" className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl transition-all hover:bg-white/5 mt-1"
            style={{ color: "rgba(245,240,232,0.3)" }}>
            ← Back to Website
          </Link>
        </div>
      </aside>

      {/* ─── Main content ─── */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 border-b px-6 py-4 flex items-center justify-between"
          style={{ background: "#f1ede3", borderColor: "#d8d0bc" }}>
          <div>
            <h1 className="text-lg font-bold capitalize" style={{ color: "#0a120e" }}>
              {tabs.find(t => t.id === activeTab)?.label}
            </h1>
            <p className="text-xs" style={{ color: "#6b7a70" }}>Global Peak · Admin Dashboard</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Mobile tab switcher */}
            <select value={activeTab} onChange={e => setActiveTab(e.target.value)}
              className="lg:hidden border rounded-lg text-xs font-semibold px-3 py-1.5"
              style={{ background: "#fff", borderColor: "#d8d0bc", color: "#0a120e" }}>
              {tabs.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>

            {activeTab === "universities" && (
              <button onClick={() => { resetUniForm(); setShowUniModal(true); }}
                className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                style={{ background: "#0b1a14", color: "#f5f0e8" }}>
                <Plus className="h-3.5 w-3.5" /> Add University
              </button>
            )}
            {activeTab === "courses" && (
              <button onClick={() => { if (!universities.length) return alert("Add a university first."); resetCourseForm(); setShowCourseModal(true); }}
                className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                style={{ background: "#0b1a14", color: "#f5f0e8" }}>
                <Plus className="h-3.5 w-3.5" /> Add Program
              </button>
            )}
            {activeTab === "applications" && (
              <button onClick={() => { if (!courses.length) return alert("Add a program first."); resetNewAppForm(); setShowNewAppModal(true); }}
                className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                style={{ background: "#0b1a14", color: "#f5f0e8" }}>
                <Plus className="h-3.5 w-3.5" /> New Application
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">

          {/* Alerts */}
          {errorMsg && (
            <div className="flex items-center gap-2 text-red-700 text-sm px-4 py-3 rounded-xl border"
              style={{ background: "rgba(239,68,68,0.06)", borderColor: "rgba(239,68,68,0.2)" }}>
              <AlertCircle className="h-4 w-4 flex-shrink-0" />{errorMsg}
              <button onClick={() => setErrorMsg("")} className="ml-auto cursor-pointer"><X className="h-4 w-4" /></button>
            </div>
          )}
          {successMsg && (
            <div className="flex items-center gap-2 text-emerald-700 text-sm px-4 py-3 rounded-xl border"
              style={{ background: "rgba(16,185,129,0.06)", borderColor: "rgba(16,185,129,0.2)" }}>
              <CheckCircle2 className="h-4 w-4 flex-shrink-0" />{successMsg}
              <button onClick={() => setSuccessMsg("")} className="ml-auto cursor-pointer"><X className="h-4 w-4" /></button>
            </div>
          )}

          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {metrics.map((m, i) => (
              <div key={i} className="rounded-2xl border p-5"
                style={{ background: "#fff", borderColor: "#d8d0bc" }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="h-8 w-8 rounded-xl flex items-center justify-center" style={{ background: m.bg }}>
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: m.color }} />
                  </div>
                </div>
                <div className="text-2xl font-bold mb-0.5" style={{ color: "#0a120e" }}>{m.value}</div>
                <div className="text-xs font-semibold" style={{ color: "#6b7a70" }}>{m.label}</div>
              </div>
            ))}
          </div>

          {/* Tables */}
          <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "#d8d0bc" }}>
            {actionLoading && (
              <div className="px-6 py-3 border-b flex items-center gap-2 text-xs" style={{ background: "#f8f4ec", borderColor: "#d8d0bc", color: "#6b7a70" }}>
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Processing...
              </div>
            )}

            {/* UNIVERSITIES */}
            {activeTab === "universities" && (
              universities.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead style={{ background: "#f8f4ec", borderBottom: "1px solid #d8d0bc" }}>
                      <tr>
                        {["University", "Location", "Country", "Tag", "Programs", ""].map(h => (
                          <th key={h} className="px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider" style={{ color: "#6b7a70" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {universities.map((uni, idx) => (
                        <tr key={uni._id} className="transition-colors" style={{ borderBottom: "1px solid #ede8df" }}
                          onMouseEnter={e => (e.currentTarget.style.background = "#faf6ee")}
                          onMouseLeave={e => (e.currentTarget.style.background = "")}>
                          <td className="px-5 py-4">
                            <Link href={`/universities/${uni.slug}`} className="font-semibold hover:underline" style={{ color: "#0a120e" }}>
                              {uni.name}
                            </Link>
                          </td>
                          <td className="px-5 py-4 text-xs" style={{ color: "#6b7a70" }}>{uni.location}</td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5">
                              {countryFlag[uni.country] && (
                                <img src={`https://flagcdn.com/w20/${countryFlag[uni.country]}.png`} srcSet={`https://flagcdn.com/w40/${countryFlag[uni.country]}.png 2x`} width={18} alt={uni.country} className="rounded-sm" />
                              )}
                              <span className="text-xs font-medium" style={{ color: "#3d4d45" }}>{uni.country}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            {uni.tag ? (
                              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-white px-2.5 py-1 rounded-full" style={{ background: uni.tagBg || "#c4904a" }}>
                                {uni.tag}
                              </span>
                            ) : <span className="text-xs" style={{ color: "#cdc5b0" }}>—</span>}
                          </td>
                          <td className="px-5 py-4 text-xs font-semibold" style={{ color: "#3d4d45" }}>{uni.coursesCount}</td>
                          <td className="px-5 py-4 text-right">
                            <div className="flex justify-end gap-1">
                              <button onClick={() => openEditUni(uni)} className="p-2 rounded-lg transition-colors cursor-pointer hover:bg-slate-100" style={{ color: "#6b7a70" }}><Edit2 className="h-3.5 w-3.5" /></button>
                              <button onClick={() => deleteUniversity(uni._id)} className="p-2 rounded-lg transition-colors cursor-pointer hover:bg-red-50 hover:text-red-500" style={{ color: "#6b7a70" }}><Trash2 className="h-3.5 w-3.5" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <Empty text="No universities yet. Click Add University to get started." />
            )}

            {/* PROGRAMS */}
            {activeTab === "courses" && (
              courses.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead style={{ background: "#f8f4ec", borderBottom: "1px solid #d8d0bc" }}>
                      <tr>
                        {["Program", "University", "Level", "Tuition", ""].map(h => (
                          <th key={h} className="px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider" style={{ color: "#6b7a70" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {courses.map(course => (
                        <tr key={course._id} className="transition-colors" style={{ borderBottom: "1px solid #ede8df" }}
                          onMouseEnter={e => (e.currentTarget.style.background = "#faf6ee")}
                          onMouseLeave={e => (e.currentTarget.style.background = "")}>
                          <td className="px-5 py-4 font-semibold" style={{ color: "#0a120e" }}>
                            <Link href={`/courses/${course._id}`} className="hover:underline">{course.title}</Link>
                          </td>
                          <td className="px-5 py-4 text-xs" style={{ color: "#6b7a70" }}>{course.university}</td>
                          <td className="px-5 py-4">
                            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(10,25,47,0.08)", color: "#0a192f" }}>{course.level}</span>
                          </td>
                          <td className="px-5 py-4 text-xs font-bold" style={{ color: "#c4904a" }}>{course.tuition}</td>
                          <td className="px-5 py-4 text-right">
                            <div className="flex justify-end gap-1">
                              <button onClick={() => openEditCourse(course)} className="p-2 rounded-lg transition-colors cursor-pointer hover:bg-slate-100" style={{ color: "#6b7a70" }}><Edit2 className="h-3.5 w-3.5" /></button>
                              <button onClick={() => deleteCourse(course._id)} className="p-2 rounded-lg transition-colors cursor-pointer hover:bg-red-50 hover:text-red-500" style={{ color: "#6b7a70" }}><Trash2 className="h-3.5 w-3.5" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <Empty text="No programs yet. Click Add Program to get started." />
            )}

            {/* LEADS */}
            {activeTab === "assessments" && (
              assessments.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        {["Student", "Contact", "Interest", "Status", "Notes", ""].map(h => (
                          <th key={h} className="px-5 py-3 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {assessments.map(lead => {
                        const badge =
                          lead.status === "Contacted" ? "bg-blue-100 text-blue-700" :
                          lead.status === "Approved"  ? "bg-emerald-100 text-emerald-700" :
                          lead.status === "Rejected"  ? "bg-red-100 text-red-700" :
                          "bg-amber-100 text-amber-700";
                        return (
                          <tr key={lead._id} className="hover:bg-slate-50/60 transition-colors">
                            <td className="px-5 py-3.5">
                              <div className="font-semibold text-slate-800">{lead.fullName}</div>
                              <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5"><Calendar className="h-3 w-3" />{new Date(lead.createdAt).toLocaleDateString()}</div>
                            </td>
                            <td className="px-5 py-3.5 text-xs">
                              <div className="flex items-center gap-1 text-slate-600"><Mail className="h-3 w-3" />{lead.email}</div>
                              <div className="flex items-center gap-1 text-slate-400 mt-0.5"><Phone className="h-3 w-3" />{lead.phoneNumber}</div>
                            </td>
                            <td className="px-5 py-3.5 text-xs">
                              <div className="font-semibold text-slate-700">{lead.degreeLevel} · {lead.courseInterest || "General"}</div>
                              <div className="text-slate-400 mt-0.5">{lead.studyDestination}</div>
                            </td>
                            <td className="px-5 py-3.5">
                              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${badge}`}>{lead.status}</span>
                            </td>
                            <td className="px-5 py-3.5 text-xs text-slate-400 max-w-[140px] truncate">{lead.notes || "—"}</td>
                            <td className="px-5 py-3.5 text-right">
                              <div className="flex justify-end gap-1">
                                <button onClick={() => { setLeadTarget(lead); setLeadStatus(lead.status); setLeadNotes(lead.notes || ""); setShowLeadModal(true); }} className="p-1.5 text-slate-400 hover:text-primary hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"><Edit2 className="h-3.5 w-3.5" /></button>
                                <button onClick={() => deleteLead(lead._id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : <Empty text="No leads yet." />
            )}

            {/* APPLICATIONS */}
            {activeTab === "applications" && (
              applications.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        {["Student", "Course", "Documents", "Status", "Notes", ""].map(h => (
                          <th key={h} className="px-5 py-3 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {applications.map(app => {
                        const badge =
                          app.status === "Documents Review"    ? "bg-amber-100 text-amber-700" :
                          app.status === "Interview Scheduled" ? "bg-violet-100 text-violet-700" :
                          app.status === "Visa Approved"       ? "bg-emerald-100 text-emerald-700" :
                          app.status === "Enrolled"            ? "bg-teal-100 text-teal-700" :
                          "bg-blue-100 text-blue-700";
                        return (
                          <tr key={app._id} className="hover:bg-slate-50/60 transition-colors">
                            <td className="px-5 py-3.5">
                              <div className="font-semibold text-slate-800">{app.student?.name || <span className="italic text-slate-400 font-normal">Deleted</span>}</div>
                              <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5"><Mail className="h-3 w-3" />{app.student?.email || "—"}</div>
                            </td>
                            <td className="px-5 py-3.5 text-xs">
                              <div className="font-semibold text-slate-700">{app.course?.title || "Deleted"}</div>
                              <div className="text-slate-400">{app.course?.university || "—"}</div>
                            </td>
                            <td className="px-5 py-3.5">
                              {app.documents?.length > 0 ? (
                                <div className="flex flex-col gap-1">
                                  {app.documents.map((doc: any, di: number) => (
                                    <a key={di} href={doc.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[10px] font-semibold text-primary hover:underline">
                                      <FileText className="h-3 w-3" /><span className="truncate max-w-[100px]">{doc.name}</span><Download className="h-2.5 w-2.5" />
                                    </a>
                                  ))}
                                </div>
                              ) : <span className="text-xs text-slate-300">None</span>}
                            </td>
                            <td className="px-5 py-3.5">
                              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${badge}`}>{app.status}</span>
                            </td>
                            <td className="px-5 py-3.5 text-xs text-slate-400 max-w-[140px] truncate">{app.notes || "—"}</td>
                            <td className="px-5 py-3.5 text-right">
                              <div className="flex justify-end gap-1">
                                <button onClick={() => { setAppTarget(app); setAppStatus(app.status); setAppNotes(app.notes || ""); setShowAppModal(true); }} className="p-1.5 text-slate-400 hover:text-primary hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"><Edit2 className="h-3.5 w-3.5" /></button>
                                <button onClick={() => deleteApplication(app._id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : <Empty text="No applications yet." />
            )}

            {/* USERS */}
            {activeTab === "users" && (
              users.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        {["Name", "Email", "Role", "Joined", "Actions"].map(h => (
                          <th key={h} className="px-5 py-3 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {users.map(u => (
                        <tr key={u._id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="px-5 py-3.5 font-semibold text-slate-800">{u.name}</td>
                          <td className="px-5 py-3.5 text-slate-500 text-xs">{u.email}</td>
                          <td className="px-5 py-3.5">
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                              u.role === "admin" ? "bg-violet-100 text-violet-700" :
                              u.role === "counselor" ? "bg-blue-100 text-blue-700" :
                              "bg-slate-100 text-slate-600"
                            }`}>{u.role}</span>
                          </td>
                          <td className="px-5 py-3.5 text-xs text-slate-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-2">
                              <select value={u.role} disabled={currentUser?.role !== "admin" || u._id === currentUser?.userId} onChange={e => toggleUserRole(u._id, e.target.value)} className="bg-white border border-slate-200 rounded-lg text-xs font-semibold px-2 py-1 text-slate-700 cursor-pointer disabled:opacity-40">
                                <option value="student">Student</option>
                                <option value="counselor">Counselor</option>
                                <option value="admin">Admin</option>
                              </select>
                              <button onClick={() => deleteUserAccount(u._id)} disabled={currentUser?.role !== "admin" || u._id === currentUser?.userId} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"><Trash2 className="h-3.5 w-3.5" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <Empty text="No users found." />
            )}
          </div>
        </main>
      </div>

      {/* ── UNIVERSITY MODAL ── */}
      {showUniModal && (
        <Modal title={editTarget ? "Edit University" : "Add University"} onClose={() => setShowUniModal(false)}>
          <form onSubmit={saveUniversity} className="space-y-4">
            <Field label="University Name">
              <input required value={uniName} onChange={e => setUniName(e.target.value)} className={FIELD} placeholder="e.g. Biruni University" />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="City">
                <input required value={uniLocation} onChange={e => setUniLocation(e.target.value)} className={FIELD} placeholder="e.g. Istanbul" />
              </Field>
              <Field label="Country">
                <select value={uniCountry} onChange={e => setUniCountry(e.target.value)} className={FIELD}>
                  {countries.map(c => <option key={c}>{c}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Description">
              <textarea required rows={3} value={uniDescription} onChange={e => setUniDescription(e.target.value)} className={FIELD} placeholder="University overview..." />
            </Field>
            <Field label="Disciplines (comma-separated)">
              <input value={uniDisciplines} onChange={e => setUniDisciplines(e.target.value)} className={FIELD} placeholder="Medicine, Engineering, Business..." />
            </Field>

            {/* Tag section */}
            <div className="border-t border-slate-100 pt-4 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                <Tag className="h-3.5 w-3.5" /> Destination Card Tag
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Tag Label">
                  <input value={uniTag} onChange={e => setUniTag(e.target.value)} className={FIELD} placeholder="e.g. Most Popular" />
                </Field>
                <Field label="Tag Color">
                  <div className="flex items-center gap-2">
                    <input type="color" value={uniTagBg} onChange={e => setUniTagBg(e.target.value)} className="h-9 w-12 rounded border border-slate-200 cursor-pointer p-0.5 bg-white" />
                    <input value={uniTagBg} onChange={e => setUniTagBg(e.target.value)} className={FIELD} placeholder="#c4904a" />
                  </div>
                </Field>
              </div>
              {/* Presets */}
              <div className="flex flex-wrap gap-2">
                {TAG_PRESETS.map(p => (
                  <button key={p.label} type="button" onClick={() => { setUniTag(p.label); setUniTagBg(p.color); }}
                    className="text-[10px] font-bold uppercase tracking-wider text-white px-2.5 py-1 rounded-full cursor-pointer hover:opacity-80 transition-opacity"
                    style={{ background: p.color }}>
                    {p.label}
                  </button>
                ))}
              </div>
              {/* Preview */}
              {uniTag && (
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  Preview:
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white px-2.5 py-1 rounded-full" style={{ background: uniTagBg }}>{uniTag}</span>
                </div>
              )}
            </div>

            <ModalActions onCancel={() => setShowUniModal(false)} loading={actionLoading} label="Save University" />
          </form>
        </Modal>
      )}

      {/* ── COURSE MODAL ── */}
      {showCourseModal && (
        <Modal title={editTarget ? "Edit Program" : "Add Program"} onClose={() => setShowCourseModal(false)}>
          <form onSubmit={saveCourse} className="space-y-4">
            <Field label="Program Title">
              <input required value={courseTitle} onChange={e => setCourseTitle(e.target.value)} className={FIELD} placeholder="e.g. B.Sc. Software Engineering" />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Level">
                <select value={courseLevel} onChange={e => setCourseLevel(e.target.value)} className={FIELD}>{levels.map(l => <option key={l}>{l}</option>)}</select>
              </Field>
              <Field label="Department">
                <select value={courseDept} onChange={e => setCourseDept(e.target.value)} className={FIELD}>{depts.map(d => <option key={d}>{d}</option>)}</select>
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Duration">
                <input required value={courseDuration} onChange={e => setCourseDuration(e.target.value)} className={FIELD} placeholder="4 Years" />
              </Field>
              <Field label="Annual Tuition">
                <input required value={courseTuition} onChange={e => setCourseTuition(e.target.value)} className={FIELD} placeholder="€2,800/year" />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="University">
                <select value={courseUni} onChange={e => { setCourseUni(e.target.value); const t = universities.find(u => u.name === e.target.value); if (t) setCourseCountry(t.country); }} className={FIELD}>
                  {universities.map(u => <option key={u._id} value={u.name}>{u.name}</option>)}
                </select>
              </Field>
              <Field label="Country">
                <input disabled value={courseCountry} className={`${FIELD} opacity-60`} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Entry Requirements">
                <input value={courseRequirements} onChange={e => setCourseRequirements(e.target.value)} className={FIELD} placeholder="GPA 2.5+, IELTS 6.0" />
              </Field>
              <Field label="Intake Semesters">
                <input value={courseIntakes} onChange={e => setCourseIntakes(e.target.value)} className={FIELD} placeholder="Fall 2026, Spring 2027" />
              </Field>
            </div>
            <Field label="Description">
              <textarea required rows={3} value={courseDescription} onChange={e => setCourseDescription(e.target.value)} className={FIELD} placeholder="Program overview..." />
            </Field>
            <ModalActions onCancel={() => setShowCourseModal(false)} loading={actionLoading} label="Save Program" />
          </form>
        </Modal>
      )}

      {/* ── LEAD MODAL ── */}
      {showLeadModal && leadTarget && (
        <Modal title="Evaluate Lead" onClose={() => setShowLeadModal(false)}>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs space-y-1.5 text-slate-600 mb-4">
            <div><span className="font-semibold text-slate-400">Student:</span> {leadTarget.fullName}</div>
            <div><span className="font-semibold text-slate-400">Email:</span> {leadTarget.email}</div>
            <div><span className="font-semibold text-slate-400">Interest:</span> {leadTarget.degreeLevel} · {leadTarget.courseInterest || "General"}</div>
            <div><span className="font-semibold text-slate-400">Destination:</span> {leadTarget.studyDestination}</div>
          </div>
          <form onSubmit={saveLeadEvaluation} className="space-y-4">
            <Field label="Status">
              <select value={leadStatus} onChange={e => setLeadStatus(e.target.value)} className={FIELD}>
                <option value="Pending">Pending</option>
                <option value="Contacted">Contacted</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </Field>
            <Field label="Notes">
              <textarea rows={3} value={leadNotes} onChange={e => setLeadNotes(e.target.value)} className={FIELD} placeholder="Add advisor notes..." />
            </Field>
            <ModalActions onCancel={() => setShowLeadModal(false)} loading={actionLoading} label="Save" />
          </form>
        </Modal>
      )}

      {/* ── APP MODAL ── */}
      {showAppModal && appTarget && (
        <Modal title="Evaluate Application" onClose={() => setShowAppModal(false)}>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs space-y-1.5 text-slate-600 mb-4">
            <div><span className="font-semibold text-slate-400">Student:</span> {appTarget.student?.name}</div>
            <div><span className="font-semibold text-slate-400">Course:</span> {appTarget.course?.title}</div>
            <div><span className="font-semibold text-slate-400">University:</span> {appTarget.course?.university}</div>
          </div>
          <form onSubmit={saveAppEvaluation} className="space-y-4">
            <Field label="Status">
              <select value={appStatus} onChange={e => setAppStatus(e.target.value)} className={FIELD}>
                {appStatusSteps.map(s => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Advisor Comments">
              <textarea rows={3} value={appNotes} onChange={e => setAppNotes(e.target.value)} className={FIELD} placeholder="Visible to student..." />
            </Field>
            <ModalActions onCancel={() => setShowAppModal(false)} loading={actionLoading} label="Save" />
          </form>
        </Modal>
      )}

      {/* ── NEW APP MODAL ── */}
      {showNewAppModal && (
        <Modal title="New Student Application" onClose={() => setShowNewAppModal(false)}>
          {newAppError && (
            <div className="mb-3 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2 rounded-lg">
              <AlertCircle className="h-3.5 w-3.5" />{newAppError}
            </div>
          )}
          <form onSubmit={submitNewApp} className="space-y-4">
            <Field label="Student Name">
              <input required value={newAppStudentName} onChange={e => setNewAppStudentName(e.target.value)} className={FIELD} placeholder="Full name" />
            </Field>
            <Field label="Student Email">
              <input required type="email" value={newAppStudentEmail} onChange={e => setNewAppStudentEmail(e.target.value)} className={FIELD} placeholder="email@example.com" />
            </Field>
            <Field label="Program">
              <select value={newAppCourseId} onChange={e => setNewAppCourseId(e.target.value)} className={FIELD}>
                {courses.map(c => <option key={c._id} value={c._id}>{c.university} — {c.title}</option>)}
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              {["Passport Copy", "Academic Transcript"].map(type => (
                <label key={type} className="flex flex-col items-center justify-center border border-dashed border-slate-300 rounded-lg p-3 cursor-pointer hover:bg-slate-50 transition-colors text-center h-20">
                  <UploadCloud className="h-4 w-4 text-slate-400 mb-1" />
                  <span className="text-[10px] font-semibold text-slate-500">{type}</span>
                  <input type="file" className="hidden" disabled={newAppUploading} accept=".pdf,.jpg,.jpeg,.png" onChange={e => handleDocUpload(e, type)} />
                </label>
              ))}
            </div>
            {newAppUploading && <p className="text-xs text-primary font-semibold text-center animate-pulse">Uploading...</p>}
            {newAppDocuments.length > 0 && (
              <div className="space-y-1">
                {newAppDocuments.map((doc, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs">
                    <span className="truncate max-w-[220px] text-slate-700">{doc.name}</span>
                    <button type="button" onClick={() => setNewAppDocuments(p => p.filter((_, i) => i !== idx))} className="text-red-400 hover:text-red-600 ml-2 cursor-pointer"><X className="h-3.5 w-3.5" /></button>
                  </div>
                ))}
              </div>
            )}
            <ModalActions onCancel={() => setShowNewAppModal(false)} loading={actionLoading || newAppUploading} label="Submit Application" />
          </form>
        </Modal>
      )}
    </div>
  );
}

// ── Helpers ──────────────────────────────────────────────────────────────────
function Empty({ text }: { text: string }) {
  return (
    <div className="px-6 py-20 text-center">
      <div className="text-sm" style={{ color: "#9aad9e" }}>{text}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-bold uppercase tracking-widest" style={{ color: "#6b7a70" }}>{label}</label>
      {children}
    </div>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" style={{ background: "rgba(10,18,14,0.6)", backdropFilter: "blur(4px)" }}>
      <div className="w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden" style={{ background: "#fff" }}>
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "#ede8df" }}>
          <h3 className="text-base font-bold" style={{ color: "#0a120e" }}>{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg transition-colors cursor-pointer hover:bg-slate-100" style={{ color: "#6b7a70" }}><X className="h-4 w-4" /></button>
        </div>
        <div className="px-6 py-5 max-h-[75vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

function ModalActions({ onCancel, loading, label }: { onCancel: () => void; loading: boolean; label: string }) {
  return (
    <div className="flex justify-end gap-2 pt-4 border-t" style={{ borderColor: "#ede8df" }}>
      <button type="button" onClick={onCancel}
        className="px-4 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer hover:bg-slate-50"
        style={{ color: "#6b7a70", borderColor: "#d8d0bc" }}>Cancel</button>
      <button type="submit" disabled={loading}
        className="px-5 py-2 text-xs font-bold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-60 cursor-pointer"
        style={{ background: "#0a192f", color: "#f5f0e8" }}>
        {loading ? "Saving..." : label}
      </button>
    </div>
  );
}
