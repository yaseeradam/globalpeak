"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  BookOpen, Clock, DollarSign, Landmark, Building, MapPin, 
  ChevronRight, ArrowLeft, Loader2, Sparkles, AlertCircle, CheckCircle2,
  Calendar, ShieldCheck, FileText
} from "lucide-react";

export default function CourseDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [course, setCourse] = useState<any>(null);
  const [university, setUniversity] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [uploadedDocs, setUploadedDocs] = useState<Array<{ name: string; url: string }>>([]);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, docType: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setErrorMsg("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "File upload failed");

      setUploadedDocs(prev => {
        const filtered = prev.filter(d => d.name !== docType);
        return [...filtered, { name: docType, url: data.url }];
      });
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Fetch user session
        const sessionRes = await fetch("/api/auth/me");
        const sessionData = await sessionRes.json();
        if (sessionData.success) {
          setUser(sessionData.user);
        }

        // 2. Fetch catalog details
        const res = await fetch("/api/data");
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to fetch program catalog details");

        const matchedCourse = data.courses.find((c: any) => c._id === id);
        if (!matchedCourse) {
          setErrorMsg("Degree program not found in our catalog");
          return;
        }
        setCourse(matchedCourse);

        // Find hosting university
        const matchedUni = data.universities.find((u: any) => u.name === matchedCourse.university);
        setUniversity(matchedUni);
      } catch (err: any) {
        setErrorMsg(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchData();
  }, [id]);

  const handleApply = async () => {
    if (!user) {
      router.push(`/login?redirect=/courses/${id}`);
      return;
    }

    setActionLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: id, documents: uploadedDocs }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit enrollment application");

      setSuccessMsg("Your application has been successfully submitted! An advisor will review your profile shortly.");
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow flex items-center justify-center bg-slate-50 dark:bg-slate-950 py-20">
          <div className="text-center space-y-3">
            <Loader2 className="h-10 w-10 text-primary animate-spin mx-auto" />
            <p className="text-sm font-semibold text-slate-500">Loading degree program specifications...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (errorMsg && !course) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow flex items-center justify-center bg-slate-50 dark:bg-slate-950 py-20">
          <div className="text-center space-y-4 max-w-md px-4">
            <BookOpen className="h-12 w-12 text-slate-400 mx-auto" />
            <h2 className="text-2xl font-bold text-foreground">Program Unavailable</h2>
            <p className="text-sm text-muted-foreground">{errorMsg || "The requested course could not be located."}</p>
            <Link href="/courses" className="inline-block bg-primary text-primary-foreground px-6 py-2.5 rounded-xl text-xs font-bold shadow-md">
              Return to Degrees list
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/40 dark:bg-slate-950/10">
      <Navbar />

      <section className="relative py-16 bg-gradient-to-b from-blue-50/50 via-background to-background dark:from-blue-950/10 dark:via-background dark:to-background overflow-hidden border-b border-slate-100 dark:border-slate-800">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/10 blur-[100px] -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <Link 
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Programs Catalog
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <span className="bg-primary/5 text-primary dark:bg-blue-500/10 dark:text-blue-400 border border-primary/10 text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider">
                {course.level} Degree
              </span>
              <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-350 text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider">
                {course.dept}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight leading-tight max-w-3xl">
              {course.title}
            </h1>

            {university && (
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-slate-500">
                <span className="flex items-center gap-1">
                  <Landmark className="h-4 w-4 text-primary" />
                  <Link href={`/universities/${university.slug}`} className="hover:underline text-foreground">
                    {course.university}
                  </Link>
                </span>
                <span className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800 hidden sm:inline" />
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  {course.country}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Course Details Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-12 flex-grow">
        
        {/* Left column */}
        <div className="lg:w-2/3 space-y-8">
          
          {/* Status alerts */}
          {errorMsg && (
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200/60 dark:border-red-900/30 text-red-700 dark:text-red-400 p-4 rounded-xl text-xs flex gap-2.5 items-center">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-450 p-5 rounded-2xl text-xs flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div className="flex gap-2.5 items-start">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-emerald-500 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-foreground text-sm">Application Sent!</h4>
                  <p className="text-slate-600 dark:text-slate-405 leading-relaxed mt-1">{successMsg}</p>
                </div>
              </div>
              <Link 
                href="/dashboard"
                className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-center text-xs font-bold shrink-0 shadow-sm"
              >
                Go to Student Portal
              </Link>
            </div>
          )}

          <div className="glass border border-slate-200/50 dark:border-slate-800/50 p-8 rounded-3xl space-y-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-foreground flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-secondary" />
              Program Overview
            </h2>
            <p className="text-slate-650 dark:text-slate-350 text-sm leading-relaxed whitespace-pre-line font-medium">
              {course.description}
            </p>
          </div>

          {course.requirements && course.requirements.length > 0 && (
            <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 p-8 rounded-3xl space-y-4 shadow-sm">
              <h3 className="text-lg font-extrabold text-foreground flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                Admissions Entry Requirements
              </h3>
              <ul className="text-sm font-semibold text-slate-650 dark:text-slate-350 space-y-2.5">
                {course.requirements.map((req: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {course.intakes && course.intakes.length > 0 && (
            <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 p-8 rounded-3xl space-y-4 shadow-sm">
              <h3 className="text-lg font-extrabold text-foreground flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Available Intake Semesters
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {course.intakes.map((int: string, idx: number) => (
                  <span key={idx} className="bg-primary/5 text-primary dark:bg-blue-500/10 dark:text-blue-400 text-xs font-extrabold px-4 py-1.5 rounded-full border border-primary/10">
                    {int}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 p-8 rounded-3xl shadow-sm">
            <h3 className="text-lg font-extrabold text-foreground mb-6">Program Specifications</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div className="space-y-1">
                <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Level</div>
                <div className="text-sm font-extrabold text-foreground">{course.level}</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Duration</div>
                <div className="text-sm font-extrabold text-foreground flex items-center gap-1">
                  <Clock className="h-4 w-4 text-slate-400" />
                  {course.duration}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Academic Dept</div>
                <div className="text-sm font-extrabold text-foreground">{course.dept}</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Annual Tuition</div>
                <div className="text-sm font-extrabold text-secondary flex items-center gap-0.5">
                  <DollarSign className="h-4 w-4 text-secondary" />
                  {course.tuition}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar Apply CTA */}
        <div className="lg:w-1/3 space-y-6">
          <div className="glass border border-slate-250/50 dark:border-slate-800/50 p-6 sm:p-8 rounded-3xl shadow-md space-y-6 relative overflow-hidden">
            <div className="absolute top-[-20%] right-[-20%] w-[50%] h-[50%] rounded-full bg-blue-400/5 blur-[50px] -z-10" />
            <h3 className="text-lg font-black text-foreground">Program Admission</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs border-b border-slate-100 dark:border-slate-800 pb-2">
                <span className="text-slate-500 font-semibold">Taught In:</span>
                <span className="font-bold text-foreground">English</span>
              </div>
              <div className="flex justify-between items-center text-xs border-b border-slate-100 dark:border-slate-800 pb-2">
                <span className="text-slate-500 font-semibold">Degree Awarded:</span>
                <span className="font-bold text-foreground">EU-Accredited {course.level}</span>
              </div>
              <div className="flex justify-between items-center text-xs pb-2">
                <span className="text-slate-500 font-semibold">Tuition Estimate:</span>
                <span className="font-extrabold text-secondary">{course.tuition}</span>
              </div>
            </div>

            {user && successMsg === "" && (
              <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="h-4 w-4 text-primary" />
                  Upload Credentials
                </h4>
                
                {/* Passport Upload */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-bold uppercase">Passport Copy</label>
                  <input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    onChange={(e) => handleFileUpload(e, "Passport")}
                    className="w-full text-xs text-slate-500 file:mr-3 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-[10px] file:font-bold file:bg-primary file:text-primary-foreground cursor-pointer"
                  />
                  {uploadedDocs.find(d => d.name === "Passport") && (
                    <span className="text-[10px] text-emerald-600 font-bold block pt-0.5">✓ Passport Uploaded</span>
                  )}
                </div>

                {/* Transcript Upload */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-bold uppercase">Academic Transcript</label>
                  <input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    onChange={(e) => handleFileUpload(e, "Transcript")}
                    className="w-full text-xs text-slate-500 file:mr-3 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-[10px] file:font-bold file:bg-primary file:text-primary-foreground cursor-pointer"
                  />
                  {uploadedDocs.find(d => d.name === "Transcript") && (
                    <span className="text-[10px] text-emerald-600 font-bold block pt-0.5">✓ Transcript Uploaded</span>
                  )}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handleApply}
                disabled={actionLoading || successMsg !== ""}
                className="w-full bg-primary text-primary-foreground font-extrabold text-xs py-3.5 rounded-xl flex items-center justify-center gap-1.5 hover:bg-opacity-95 shadow-md transition-all active:scale-97 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {actionLoading ? (
                  <>
                    Submitting Application...
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </>
                ) : user ? (
                  <>
                    Apply for this Program
                    <ChevronRight className="h-4 w-4" />
                  </>
                ) : (
                  "Log In to Apply"
                )}
              </button>
              
              {!user && (
                <p className="text-[10px] text-center text-muted-foreground mt-3 font-medium">
                  An assessment account is required to catalog your documents.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
