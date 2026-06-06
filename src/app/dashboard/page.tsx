"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  User, GraduationCap, Clock, FileText, Landmark, Compass, 
  LogOut, Loader2, Sparkles, AlertCircle, CheckCircle2, ChevronRight, 
  MapPin, DollarSign, Calendar, MessageSquare, Bell, Download, Trash2, UploadCloud, File
} from "lucide-react";

export default function StudentDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [assessments, setAssessments] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("applications"); // "applications" | "documents" | "notifications"
  const [errorMsg, setErrorMsg] = useState("");

  // Upload states
  const [uploading, setUploading] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState("");
  const [docType, setDocType] = useState("Passport Copy");
  const [uploadError, setUploadError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState("");

  const appStatusSteps = ["Applied", "Documents Review", "Interview Scheduled", "Visa Approved", "Enrolled"];

  useEffect(() => {
    const initDashboard = async () => {
      try {
        // 1. Verify user session
        const sessionRes = await fetch("/api/auth/me");
        const sessionData = await sessionRes.json();
        
        if (!sessionData.success || !sessionData.user) {
          router.push("/login?redirect=/dashboard");
          return;
        }

        if (sessionData.user.role === "admin" || sessionData.user.role === "counselor") {
          router.push("/admin");
          return;
        }

        setUser(sessionData.user);

        // 2. Fetch student dashboard data
        const dataRes = await fetch("/api/student/data");
        const data = await dataRes.json();
        if (!dataRes.ok) throw new Error(data.error || "Failed to load dashboard data");

        setAssessments(data.assessments || []);
        const fetchedApps = data.applications || [];
        setApplications(fetchedApps);

        if (fetchedApps.length > 0) {
          setSelectedAppId(fetchedApps[0]._id);
        }

        // 3. Fetch notifications
        const notifRes = await fetch("/api/notifications");
        if (notifRes.ok) {
          const notifData = await notifRes.json();
          setNotifications(notifData.notifications || []);
        }
      } catch (err: any) {
        setErrorMsg(err.message);
      } finally {
        setLoading(false);
      }
    };

    initDashboard();
  }, [router]);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/");
    } catch (err) {
      console.error("Logout error:", err);
      setLoading(false);
    }
  };

  const markNotificationsAsRead = async () => {
    try {
      const res = await fetch("/api/notifications", { method: "PUT" });
      if (res.ok) {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      }
    } catch (err) {
      console.error("Failed to mark notifications as read:", err);
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === "notifications") {
      markNotificationsAsRead();
    }
  };

  const handleDocumentUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!selectedAppId) {
      setUploadError("Please select an active application to attach this document.");
      return;
    }

    setUploading(true);
    setUploadError("");
    setUploadSuccess("");

    try {
      // 1. Upload to /api/upload
      const formData = new FormData();
      formData.append("file", file);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) throw new Error(uploadData.error || "File upload failed");

      const fileUrl = uploadData.url;
      const fileName = `${docType} - ${file.name}`;

      // 2. Locate target application
      const targetApp = applications.find(app => app._id === selectedAppId);
      if (!targetApp) throw new Error("Target application not found");

      // Append document to application array
      const updatedDocs = [
        ...(targetApp.documents || []),
        { name: fileName, url: fileUrl, uploadedAt: new Date() }
      ];

      // 3. Update application via PUT
      const putRes = await fetch("/api/applications", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedAppId,
          documents: updatedDocs
        })
      });

      const putData = await putRes.json();
      if (!putRes.ok) throw new Error(putData.error || "Failed to update documents registry");

      setUploadSuccess(`"${fileName}" has been successfully added to your application file!`);

      // Refresh student application dataset
      const dataRes = await fetch("/api/student/data");
      const data = await dataRes.json();
      if (dataRes.ok) {
        setApplications(data.applications || []);
      }
    } catch (err: any) {
      setUploadError(err.message);
    } finally {
      setUploading(false);
      // Reset file input
      e.target.value = "";
    }
  };

  const handleDocumentDelete = async (appId: string, docIndex: number) => {
    if (!confirm("Are you sure you want to remove this credential document from your application registry?")) return;
    
    setUploading(true);
    setUploadError("");
    setUploadSuccess("");

    try {
      const targetApp = applications.find(app => app._id === appId);
      if (!targetApp) throw new Error("Application not found");

      const updatedDocs = (targetApp.documents || []).filter((_: any, idx: number) => idx !== docIndex);

      const putRes = await fetch("/api/applications", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: appId,
          documents: updatedDocs
        }),
      });

      const putData = await putRes.json();
      if (!putRes.ok) throw new Error(putData.error || "Failed to delete document");

      setUploadSuccess("Document removed from your application registry.");
      
      // Refresh applications data
      const dataRes = await fetch("/api/student/data");
      const data = await dataRes.json();
      if (dataRes.ok) {
        setApplications(data.applications || []);
      }
    } catch (err: any) {
      setUploadError(err.message);
    } finally {
      setUploading(false);
    }
  };

  // Compile all documents registered under applications
  const allDocuments: any[] = [];
  applications.forEach(app => {
    if (app.documents && Array.isArray(app.documents)) {
      app.documents.forEach((doc: any, idx: number) => {
        allDocuments.push({
          ...doc,
          appId: app._id,
          docIndex: idx,
          courseTitle: app.course?.title,
          university: app.course?.university
        });
      });
    }
  });

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow flex items-center justify-center bg-slate-50 dark:bg-slate-950 py-20">
          <div className="text-center space-y-3">
            <Loader2 className="h-10 w-10 text-primary animate-spin mx-auto" />
            <p className="text-sm font-semibold text-slate-500">Retrieving your educational portal...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/40 dark:bg-slate-950/10">
      <Navbar />

      {/* Hero Header */}
      <section className="relative py-16 bg-gradient-to-b from-blue-50/50 via-background to-background dark:from-blue-950/10 dark:via-background dark:to-background overflow-hidden border-b border-slate-100 dark:border-slate-800">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/10 blur-[100px] -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1 bg-primary/5 text-primary dark:bg-blue-500/10 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5 text-secondary animate-pulse" />
              <span>Student Admissions Portal</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
              Hi, {user?.name || "Student"}
            </h1>
            <p className="text-muted-foreground text-xs sm:text-sm font-medium">
              Track your scholarship evaluations, visa application status, and advisor updates.
            </p>
          </div>

          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white dark:bg-card border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
          >
            Sign Out
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Main content grid */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 flex-grow w-full">
        {errorMsg && (
          <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-red-700 dark:text-red-400 p-4 rounded-xl text-xs sm:text-sm flex gap-2.5 items-center">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Dashboard Metrics grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex items-center gap-4">
            <div className="p-3.5 bg-blue-500/10 text-blue-500 rounded-xl">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-foreground">{applications.length}</div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Active Applications</div>
            </div>
          </div>

          <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex items-center gap-4">
            <div className="p-3.5 bg-amber-500/10 text-amber-500 rounded-xl">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-foreground">{assessments.length}</div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Submitted Evaluations</div>
            </div>
          </div>

          <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex items-center gap-4">
            <div className="p-3.5 bg-emerald-500/10 text-emerald-500 rounded-xl">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-foreground">Registered Profile</div>
              <div className="text-[9px] text-muted-foreground font-medium uppercase tracking-wider mt-0.5">{user?.email}</div>
            </div>
          </div>
        </div>

        {/* Tabs Switcher */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6">
          <button
            onClick={() => handleTabChange("applications")}
            className={`pb-4 text-sm font-extrabold cursor-pointer border-b-2 transition-all px-2 flex items-center gap-2 ${
              activeTab === "applications"
                ? "border-primary text-primary dark:border-blue-500 dark:text-blue-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <GraduationCap className="h-4.5 w-4.5" />
            My Applications
          </button>
          <button
            onClick={() => handleTabChange("documents")}
            className={`pb-4 text-sm font-extrabold cursor-pointer border-b-2 transition-all px-2 flex items-center gap-2 ${
              activeTab === "documents"
                ? "border-primary text-primary dark:border-blue-500 dark:text-blue-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <FileText className="h-4.5 w-4.5" />
            Documents Registry
          </button>
          <button
            onClick={() => handleTabChange("notifications")}
            className={`pb-4 text-sm font-extrabold cursor-pointer border-b-2 transition-all px-2 flex items-center gap-2 ${
              activeTab === "notifications"
                ? "border-primary text-primary dark:border-blue-500 dark:text-blue-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <Bell className="h-4.5 w-4.5" />
            Notifications
            {notifications.filter(n => !n.read).length > 0 && (
              <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                {notifications.filter(n => !n.read).length}
              </span>
            )}
          </button>
        </div>

        {/* TAB 1: APPLICATIONS & EVALUATIONS */}
        {activeTab === "applications" && (
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-xl font-extrabold text-foreground flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Degree Program Applications
              </h2>

              {applications.length > 0 ? (
                <div className="space-y-6">
                  {applications.map((app) => {
                    const currentStepIdx = appStatusSteps.indexOf(app.status);

                    return (
                      <div 
                        key={app._id}
                        className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6"
                      >
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-4">
                          <div>
                            <h3 className="text-base font-extrabold text-foreground">{app.course?.title}</h3>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-semibold mt-1">
                              <span className="flex items-center gap-1">
                                <Landmark className="h-3.5 w-3.5 text-slate-400" />
                                {app.course?.university}
                              </span>
                              <span className="h-3 w-[1px] bg-slate-200 dark:bg-slate-800 hidden sm:inline" />
                              <span className="flex items-center gap-1">
                                <DollarSign className="h-3.5 w-3.5 text-secondary" />
                                {app.course?.tuition}
                              </span>
                            </div>
                          </div>
                          
                          <div className="text-xs text-muted-foreground font-bold flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Applied: {new Date(app.createdAt).toLocaleDateString()}
                          </div>
                        </div>

                        {/* Step Visual Tracker */}
                        <div className="py-4">
                          <div className="relative flex justify-between items-center w-full">
                            {/* Horizontal Line Background */}
                            <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-slate-200 dark:bg-slate-800 -translate-y-1/2 -z-10" />
                            {/* Active Progress Line */}
                            <div 
                              className="absolute top-1/2 left-0 h-[2px] bg-primary dark:bg-blue-500 -translate-y-1/2 -z-10 transition-all duration-500" 
                              style={{ width: `${(currentStepIdx / (appStatusSteps.length - 1)) * 100}%` }}
                            />

                            {appStatusSteps.map((step, idx) => {
                              const isCompleted = idx <= currentStepIdx;
                              const isActive = idx === currentStepIdx;

                              return (
                                <div key={idx} className="flex flex-col items-center gap-2 bg-white dark:bg-card px-2">
                                  <div 
                                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black border-2 transition-all ${
                                      isCompleted 
                                        ? "bg-primary text-primary-foreground border-primary dark:bg-blue-500 dark:border-blue-500" 
                                        : "bg-slate-100 text-slate-400 border-slate-200 dark:bg-slate-900 dark:border-slate-800"
                                    } ${isActive ? "ring-4 ring-primary/20 scale-110" : ""}`}
                                  >
                                    {idx + 1}
                                  </div>
                                  <span className={`text-[9px] font-extrabold uppercase hidden sm:inline tracking-wider ${
                                    isCompleted ? "text-primary dark:text-blue-400" : "text-muted-foreground"
                                  }`}>
                                    {step}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                          {/* Mobile Step Status Text */}
                          <div className="text-center sm:hidden text-[10px] font-black text-primary dark:text-blue-400 uppercase tracking-widest pt-3">
                            Status: {app.status}
                          </div>
                        </div>

                        {/* Document Count inside Application card */}
                        {app.documents && app.documents.length > 0 && (
                          <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4">
                            <div className="text-[10px] text-muted-foreground uppercase font-black tracking-wide mb-2">Submitted Credentials ({app.documents.length})</div>
                            <div className="flex flex-wrap gap-2">
                              {app.documents.map((doc: any, dIdx: number) => (
                                <a
                                  key={dIdx}
                                  href={doc.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs text-foreground font-semibold transition-colors"
                                >
                                  <File className="h-3.5 w-3.5 text-primary" />
                                  <span className="max-w-[150px] truncate">{doc.name}</span>
                                  <Download className="h-3 w-3 text-muted-foreground" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Advisor notes */}
                        {app.notes && (
                          <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 p-4 rounded-xl flex gap-2.5 items-start">
                            <MessageSquare className="h-4.5 w-4.5 text-primary dark:text-blue-400 shrink-0 mt-0.5" />
                            <div>
                              <div className="text-[10px] text-muted-foreground uppercase font-black tracking-wide">Counselor Response</div>
                              <p className="text-xs text-foreground font-semibold mt-0.5 leading-relaxed">{app.notes}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 rounded-3xl p-12 text-center space-y-4">
                  <Compass className="h-10 w-10 text-slate-400 mx-auto" />
                  <div className="space-y-1">
                    <h3 className="text-base font-extrabold text-foreground">No active applications</h3>
                    <p className="text-xs text-muted-foreground">Select a university degree program to start your enrollment process.</p>
                  </div>
                  <div className="pt-2">
                    <Link 
                      href="/courses"
                      className="bg-primary text-primary-foreground font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm inline-flex items-center gap-1"
                    >
                      Browse Degree Catalog
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Evaluations Section */}
            <div className="space-y-6 pt-4">
              <h2 className="text-xl font-extrabold text-foreground flex items-center gap-2">
                <FileText className="h-5 w-5 text-amber-500" />
                Scholarship Evaluation History
              </h2>

              {assessments.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {assessments.map((lead) => {
                    let statusBadge = "bg-yellow-100 text-yellow-800 dark:bg-yellow-950/30 dark:text-yellow-400";
                    if (lead.status === "Contacted") statusBadge = "bg-blue-100 text-blue-800 dark:bg-blue-950/30 dark:text-blue-400";
                    if (lead.status === "Approved") statusBadge = "bg-emerald-100 text-emerald-800 dark:bg-emerald-955/30 dark:text-emerald-450";
                    if (lead.status === "Rejected") statusBadge = "bg-rose-100 text-rose-800 dark:bg-rose-950/30 dark:text-rose-400";

                    return (
                      <div 
                        key={lead._id}
                        className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4"
                      >
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <div className="text-[10px] text-muted-foreground font-bold">Preferred Destination</div>
                            <h4 className="text-sm font-extrabold text-foreground mt-0.5">
                              {lead.studyDestination} {lead.targetUni ? `(${lead.targetUni})` : ""}
                            </h4>
                          </div>
                          <span className={`text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${statusBadge}`}>
                            {lead.status}
                          </span>
                        </div>

                        <div className="text-xs font-semibold text-slate-500 space-y-1 bg-slate-50/50 dark:bg-slate-900/30 p-3 rounded-xl">
                          <div><span className="text-slate-400 font-bold">Academic Area:</span> {lead.courseInterest || "General"}</div>
                          <div><span className="text-slate-400 font-bold">Degree Level:</span> {lead.degreeLevel}</div>
                        </div>

                        {lead.notes && (
                          <div className="text-xs font-semibold text-slate-650 dark:text-slate-350 border-t border-slate-100 dark:border-slate-800 pt-3">
                            <div className="text-[9px] text-muted-foreground uppercase font-black">Advisor Notes</div>
                            <p className="mt-1 leading-relaxed">{lead.notes}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs italic text-muted-foreground">No evaluation records found matching your registered email.</p>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: DOCUMENTS REGISTRY */}
        {activeTab === "documents" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Document upload card */}
              <div className="lg:col-span-1 bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 shadow-sm h-fit space-y-6">
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-foreground flex items-center gap-2">
                    <UploadCloud className="h-5 w-5 text-primary" />
                    Upload Credentials
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Attach required academic documents (Passport copy, Transcripts, certificates) for advisor review.
                  </p>
                </div>

                {uploadError && (
                  <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-red-700 dark:text-red-400 p-3.5 rounded-xl text-xs flex gap-2 items-center">
                    <AlertCircle className="h-4.5 w-4.5 flex-shrink-0" />
                    <span>{uploadError}</span>
                  </div>
                )}
                {uploadSuccess && (
                  <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-450 p-3.5 rounded-xl text-xs flex gap-2 items-center">
                    <CheckCircle2 className="h-4.5 w-4.5 flex-shrink-0 text-emerald-500" />
                    <span>{uploadSuccess}</span>
                  </div>
                )}

                {applications.length > 0 ? (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Target Program File</label>
                      <select
                        value={selectedAppId}
                        onChange={(e) => setSelectedAppId(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs font-semibold text-foreground focus:outline-none cursor-pointer"
                      >
                        {applications.map(app => (
                          <option key={app._id} value={app._id}>
                            {app.course?.university} - {app.course?.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Document Classification</label>
                      <select
                        value={docType}
                        onChange={(e) => setDocType(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs font-semibold text-foreground focus:outline-none cursor-pointer"
                      >
                        <option value="Passport Copy">Passport Copy / ID Page</option>
                        <option value="Academic Transcript">Academic Transcript</option>
                        <option value="Graduation Certificate">Graduation Certificate</option>
                        <option value="Language Proficiency">Language Certificate (TOEFL/IELTS)</option>
                        <option value="Statement of Purpose">Statement of Purpose / CV</option>
                        <option value="Other Attachment">Other Supporting Credential</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Upload File (PDF or Image)</label>
                      <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:bg-slate-50/50 dark:hover:bg-slate-900/10 cursor-pointer transition-colors">
                        <UploadCloud className={`h-8 w-8 ${uploading ? "text-primary animate-bounce" : "text-slate-400"}`} />
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-400 mt-2">
                          {uploading ? "Uploading file..." : "Browse local files"}
                        </span>
                        <span className="text-[10px] text-muted-foreground mt-1">PDF, JPG, PNG up to 10MB</span>
                        <input
                          type="file"
                          disabled={uploading}
                          onChange={handleDocumentUpload}
                          className="hidden"
                          accept=".pdf,.jpg,.jpeg,.png"
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl">
                    <p className="text-xs text-muted-foreground font-semibold">
                      You must submit at least one program application to registry before credentials upload is enabled.
                    </p>
                  </div>
                )}
              </div>

              {/* Document list registry */}
              <div className="lg:col-span-2 space-y-6">
                <h3 className="text-base font-extrabold text-foreground flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Credentials Repository ({allDocuments.length} files)
                </h3>

                {allDocuments.length > 0 ? (
                  <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-slate-50 dark:bg-slate-900 text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-slate-250/20">
                        <tr>
                          <th className="px-5 py-3.5">File Name / Classification</th>
                          <th className="px-5 py-3.5">Degree Program File</th>
                          <th className="px-5 py-3.5">Upload Date</th>
                          <th className="px-5 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {allDocuments.map((doc, index) => (
                          <tr key={index} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10 transition-colors">
                            <td className="px-5 py-4 font-bold text-foreground flex items-center gap-2">
                              <File className="h-4 w-4 text-primary shrink-0" />
                              <span className="truncate max-w-[180px]" title={doc.name}>
                                {doc.name}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-xs font-semibold text-slate-500">
                              <div className="truncate max-w-[180px]">{doc.courseTitle}</div>
                              <div className="text-[10px] text-muted-foreground font-medium truncate max-w-[180px]">{doc.university}</div>
                            </td>
                            <td className="px-5 py-4 text-xs text-muted-foreground font-semibold">
                              {doc.uploadedAt ? new Date(doc.uploadedAt).toLocaleDateString() : "n/a"}
                            </td>
                            <td className="px-5 py-4 text-right">
                              <div className="flex justify-end gap-2">
                                <a
                                  href={doc.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-1.5 text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                                  title="Download Credential File"
                                >
                                  <Download className="h-4 w-4" />
                                </a>
                                <button
                                  onClick={() => handleDocumentDelete(doc.appId, doc.docIndex)}
                                  disabled={uploading}
                                  className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                                  title="Delete Document"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 rounded-3xl p-12 text-center space-y-4">
                    <FileText className="h-10 w-10 text-slate-300 mx-auto" />
                    <div className="space-y-1">
                      <h4 className="text-sm font-extrabold text-slate-700 dark:text-slate-350">Registry is empty</h4>
                      <p className="text-xs text-muted-foreground">Attach certificates and transcripts to active applications above.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: NOTIFICATIONS INBOX */}
        {activeTab === "notifications" && (
          <div className="space-y-6 max-w-3xl">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-extrabold text-foreground flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                Notifications Inbox ({notifications.length} received)
              </h3>
              {notifications.filter(n => !n.read).length > 0 && (
                <button
                  onClick={markNotificationsAsRead}
                  className="text-xs font-bold text-primary hover:underline"
                >
                  Mark all as read
                </button>
              )}
            </div>

            {notifications.length > 0 ? (
              <div className="space-y-4">
                {notifications.map((notif) => (
                  <div 
                    key={notif._id}
                    className={`border rounded-2xl p-5 shadow-sm transition-all flex gap-3.5 items-start ${
                      notif.read 
                        ? "bg-white border-slate-200/60 dark:bg-card dark:border-slate-800" 
                        : "bg-blue-50/20 border-blue-150/40 dark:bg-blue-950/5 dark:border-blue-900/30 ring-1 ring-blue-500/10"
                    }`}
                  >
                    <div className={`p-2 rounded-xl shrink-0 mt-0.5 ${notif.read ? "bg-slate-100 text-slate-500 dark:bg-slate-900" : "bg-blue-500/15 text-blue-500 dark:bg-blue-900/20"}`}>
                      <Bell className="h-4.5 w-4.5" />
                    </div>
                    <div className="space-y-1.5 flex-grow">
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="text-sm font-extrabold text-foreground">{notif.title}</h4>
                        <span className="text-[10px] text-muted-foreground font-semibold shrink-0">
                          {new Date(notif.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-650 dark:text-slate-350 leading-relaxed font-semibold">
                        {notif.message}
                      </p>
                      {!notif.read && (
                        <span className="inline-block bg-blue-500/10 text-blue-500 text-[9px] font-bold uppercase px-2 py-0.5 rounded">
                          Unread Update
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 rounded-3xl p-12 text-center space-y-4">
                <Bell className="h-10 w-10 text-slate-300 mx-auto" />
                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-slate-700 dark:text-slate-350">All caught up!</h4>
                  <p className="text-xs text-muted-foreground">You don't have any admissions status alerts or notifications yet.</p>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
