"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Building, MapPin, Globe, Sparkles, GraduationCap, ChevronRight, BookOpen, Clock, DollarSign, Loader2 } from "lucide-react";

export default function UniversityDetail() {
  const params = useParams();
  const slug = params.slug as string;

  const [loading, setLoading] = useState(true);
  const [university, setUniversity] = useState<any>(null);
  const [uniCourses, setUniCourses] = useState<any[]>([]);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchUniversityData = async () => {
      try {
        const res = await fetch("/api/data");
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to fetch university details");

        const matchedUni = data.universities.find((u: any) => u.slug === slug);
        if (!matchedUni) {
          setErrorMsg("University not found in our registry");
          return;
        }

        setUniversity(matchedUni);

        // Find all courses matching this university name
        const matchedCourses = data.courses.filter((c: any) => c.university === matchedUni.name);
        setUniCourses(matchedCourses);
      } catch (err: any) {
        setErrorMsg(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchUniversityData();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow flex items-center justify-center bg-slate-50 dark:bg-slate-950 py-20">
          <div className="text-center space-y-3">
            <Loader2 className="h-10 w-10 text-primary animate-spin mx-auto" />
            <p className="text-sm font-semibold text-slate-500">Loading university profile...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (errorMsg || !university) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow flex items-center justify-center bg-slate-50 dark:bg-slate-950 py-20">
          <div className="text-center space-y-4 max-w-md px-4">
            <Building className="h-12 w-12 text-slate-400 mx-auto" />
            <h2 className="text-2xl font-bold text-foreground">University Profile Unavailable</h2>
            <p className="text-sm text-muted-foreground">{errorMsg || "The requested university could not be located."}</p>
            <Link href="/universities" className="inline-block bg-primary text-primary-foreground px-6 py-2.5 rounded-xl text-xs font-bold shadow-md hover:bg-opacity-90">
              Return to Catalog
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

      {/* Hero Header */}
      <section className="relative py-20 bg-gradient-to-b from-blue-50/50 via-background to-background dark:from-blue-950/10 dark:via-background dark:to-background overflow-hidden border-b border-slate-100 dark:border-slate-800">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/10 blur-[100px] -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1 bg-primary/5 text-primary dark:bg-blue-500/10 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-bold">
              <Building className="h-3.5 w-3.5" />
              <span>Partner University Profile</span>
            </div>
            
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground">
                {university.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 font-semibold pt-1">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-primary dark:text-blue-400" />
                  {university.location}, {university.country}
                </span>
                <span className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800 hidden sm:inline" />
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4 text-secondary" />
                  {uniCourses.length} Programs Registered
                </span>
              </div>
            </div>

            {/* Disciplines Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {university.disciplines?.map((disc: string, idx: number) => (
                <span 
                  key={idx}
                  className="bg-primary/5 text-primary dark:bg-blue-500/10 dark:text-blue-400 text-xs font-bold px-3.5 py-1 rounded-full border border-primary/10"
                >
                  {disc}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Panel */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-12 flex-grow">
        
        {/* Left: About Description */}
        <div className="lg:w-2/3 space-y-8">
          <div className="glass border border-slate-200/50 dark:border-slate-800/50 p-8 rounded-3xl space-y-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-foreground flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-secondary" />
              About the University
            </h2>
            <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed whitespace-pre-line font-medium">
              {university.description}
            </p>
          </div>

          {/* Offerd Degrees */}
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-foreground flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary dark:text-blue-400" />
              Offered Degree Programs
            </h2>

            {uniCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {uniCourses.map((course: any) => (
                  <div 
                    key={course._id}
                    className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div>
                        <span className="bg-primary/5 text-primary dark:bg-blue-500/10 dark:text-blue-400 border border-primary/10 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                          {course.level}
                        </span>
                        <h3 className="text-base font-extrabold text-foreground mt-2">{course.title}</h3>
                        <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wide mt-1">{course.dept}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 border-t border-slate-100 dark:border-slate-800/80 pt-3 text-xs font-semibold text-slate-500">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1 text-secondary font-bold">
                          <DollarSign className="h-3.5 w-3.5 text-secondary" />
                          {course.tuition}
                        </span>
                      </div>
                    </div>

                    <div className="pt-5">
                      <Link 
                        href={`/courses/${course._id}`}
                        className="w-full text-center block bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-primary hover:text-primary-foreground py-2.5 rounded-xl text-xs font-bold transition-all"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm italic text-muted-foreground">No specific programs registered in catalog.</p>
            )}
          </div>
        </div>

        {/* Right: Sidebar Admissions Info */}
        <div className="lg:w-1/3 space-y-6">
          <div className="glass border border-slate-250/50 dark:border-slate-800/50 p-6 sm:p-8 rounded-3xl shadow-md space-y-6 relative overflow-hidden">
            <div className="absolute top-[-20%] right-[-20%] w-[50%] h-[50%] rounded-full bg-amber-400/5 blur-[50px] -z-10" />
            <h3 className="text-lg font-black text-foreground">Scholarship Admissions</h3>
            <p className="text-xs text-muted-foreground font-medium leading-relaxed">
              Global Peak is an official representative of {university.name}. Apply directly through our portal to receive up to 50% tuition scholarship packages and visa support.
            </p>

            <ul className="text-xs font-semibold text-slate-650 dark:text-slate-350 space-y-3 pt-2">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
                <span>Fast application tracking (24-hour turnaround)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
                <span>Direct integration with hospital and aviation facilities</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
                <span>Schengen/EU-accredited degrees</span>
              </li>
            </ul>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <Link 
                href={`/signup?uni=${encodeURIComponent(university.name)}`}
                className="w-full bg-primary text-primary-foreground font-extrabold text-xs py-3.5 rounded-xl flex items-center justify-center gap-1 hover:bg-opacity-95 shadow-md transition-all active:scale-97 cursor-pointer"
              >
                Apply for Scholarship
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
