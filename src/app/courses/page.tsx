"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, Clock, DollarSign, GraduationCap, Building, ChevronRight, Sparkles, Filter, AlertCircle, BookOpen } from "lucide-react";

// Wrap contents in an inner client component to isolate search params and prevent breaking static generation
function CoursesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedDept, setSelectedDept] = useState("All");

  const degreeLevels = ["All", "Bachelor's", "Master's", "PhD / Doctorate"];
  const departments = ["All", "Medicine & Health", "Engineering & Tech", "Computing & IT", "Business & Finance"];

  const fallbackCoursesList = [
    {
      title: "General Medicine (MD)",
      level: "Bachelor's",
      duration: "6 Years",
      tuition: "€15,000 / year",
      university: "Biruni University",
      country: "Turkey",
      dept: "Medicine & Health",
      description: "Direct comprehensive medical training featuring clinical internships, robotic simulation surgeries, and intensive hospital residency integrations in Istanbul.",
    },
    {
      title: "Doctor of Dental Surgery (DDS)",
      level: "Bachelor's",
      duration: "5 Years",
      tuition: "€12,000 / year",
      university: "Biruni University",
      country: "Turkey",
      dept: "Medicine & Health",
      description: "State-of-the-art dental clinical simulations, oral pathology studies, orthodontics, and real-patient practice at the university health hospital.",
    },
    {
      title: "B.Sc. Professional Aviation & Flight",
      level: "Bachelor's",
      duration: "4 Years",
      tuition: "$5,500 / year",
      university: "Istanbul Okan University",
      country: "Turkey",
      dept: "Engineering & Tech",
      description: "Combines strict academic aerospace theory with practical flight simulations and real pilot licensing hours in partnership with flight academies.",
    },
    {
      title: "B.Sc. Aerospace Engineering",
      level: "Bachelor's",
      duration: "4 Years",
      tuition: "$4,500 / year",
      university: "Istanbul Okan University",
      country: "Turkey",
      dept: "Engineering & Tech",
      description: "Focuses on fluid dynamics, space engineering, avionics systems, structural materials, and rocket propulsion theories in fully equipped high-tech laboratories.",
    },
    {
      title: "M.Sc. Cybersecurity & Digital Forensics",
      level: "Master's",
      duration: "1.5 Years",
      tuition: "$3,800 / year",
      university: "Asia Pacific University (APU)",
      country: "Malaysia",
      dept: "Computing & IT",
      description: "Advanced defense architecture, penetration testing, malware analysis, ethical hacking, and real-time security operations center (SOC) certifications.",
    },
    {
      title: "B.Sc. Software Engineering (Hons)",
      level: "Bachelor's",
      duration: "3 Years",
      tuition: "$3,200 / year",
      university: "Asia Pacific University (APU)",
      country: "Malaysia",
      dept: "Computing & IT",
      description: "Full-stack development practices, software design patterns, AI integration, compiler designs, and continuous deployment systems modeling.",
    },
    {
      title: "M.Sc. International Finance",
      level: "Master's",
      duration: "2 Years",
      tuition: "€3,000 / year",
      university: "Vistula University",
      country: "Poland",
      dept: "Business & Finance",
      description: "Vetted EU financial frameworks, macro-economics models, investment banking portfolio analysis, and corporate taxation systems in central Warsaw.",
    },
    {
      title: "B.Sc. Artificial Intelligence & Big Data",
      level: "Bachelor's",
      duration: "3.5 Years",
      tuition: "€2,800 / year",
      university: "Wroclaw University of Science",
      country: "Poland",
      dept: "Computing & IT",
      description: "Focuses on deep learning, neural networks, advanced mathematical statistics, data clustering algorithms, and natural language processing.",
    },
    {
      title: "Global MBA",
      level: "Master's",
      duration: "1 Year",
      tuition: "£14,500 / year",
      university: "Coventry University",
      country: "United Kingdom",
      dept: "Business & Finance",
      description: "Accelerated premium leadership training, international supply chain dynamics, business ethics, executive decision simulations, and direct London study-tours.",
    },
  ];

  const [coursesList, setCoursesList] = useState<any[]>(fallbackCoursesList);

  useEffect(() => {
    fetch("/api/data")
      .then((res) => res.json())
      .then((data) => {
        if (data.courses && data.courses.length > 0) {
          setCoursesList(data.courses);
        }
      })
      .catch((err) => console.error("Error loading dynamic courses list:", err));
  }, []);

  const filteredCourses = coursesList.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.university.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = selectedLevel === "All" || course.level === selectedLevel;
    const matchesDept = selectedDept === "All" || course.dept === selectedDept;
    return matchesSearch && matchesLevel && matchesDept;
  });

  return (
    <div className="space-y-10">
      {/* Search and Filters box */}
      <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-6">
        {/* Search */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 flex items-center gap-3">
          <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
          <input
            type="text"
            placeholder="Search by degree title, topic, or university (e.g. Software, Finance, Biruni)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Degree Level Filter */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground uppercase tracking-wide">
              <GraduationCap className="h-4 w-4" />
              <span>Degree Level:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {degreeLevels.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`text-xs font-bold px-3.5 py-2 rounded-full cursor-pointer transition-colors ${
                    selectedLevel === lvl
                      ? "bg-primary text-primary-foreground"
                      : "bg-slate-50 text-slate-650 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Department Filter */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground uppercase tracking-wide">
              <BookOpen className="h-4 w-4" />
              <span>Academic Area:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`text-xs font-bold px-3.5 py-2 rounded-full cursor-pointer transition-colors ${
                    selectedDept === dept
                      ? "bg-primary text-primary-foreground"
                      : "bg-slate-50 text-slate-650 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid List */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in duration-300">
          {filteredCourses.map((course, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-primary/45 transition-all duration-300 flex flex-col group hover:-translate-y-1"
            >
              {/* Brand accent top bar */}
              <div className="h-1 w-full bg-primary/20 group-hover:bg-primary transition-colors duration-300" />
              <div className="p-6 sm:p-8 flex-grow space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <span className="bg-primary/5 text-primary dark:bg-blue-500/10 dark:text-blue-400 border border-primary/10 dark:border-blue-500/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {course.level}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wide">
                    {course.dept}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-foreground group-hover:text-primary dark:group-hover:text-blue-400 transition-colors leading-snug">
                  {course.title}
                </h3>

                <div className="space-y-2">
                  <div className="flex items-center text-muted-foreground text-xs font-semibold gap-1.5">
                    <Building className="h-4 w-4 flex-shrink-0" />
                    <span>{course.university} ({course.country})</span>
                  </div>
                  <div className="flex items-center text-muted-foreground text-xs font-semibold gap-1.5">
                    <Clock className="h-4 w-4 flex-shrink-0" />
                    <span>Duration: {course.duration}</span>
                  </div>
                  <div className="flex items-center text-secondary text-xs font-bold gap-1">
                    <DollarSign className="h-4 w-4 flex-shrink-0" />
                    <span>Est. Tuition: {course.tuition}</span>
                  </div>
                </div>

                <p className="text-muted-foreground text-xs leading-relaxed">
                  {course.description}
                </p>
              </div>

              <div className="px-6 py-4 sm:px-8 border-t border-slate-100 bg-slate-50/50">
                <Link
                  href={`/signup?course=${encodeURIComponent(course.title)}&uni=${encodeURIComponent(course.university)}`}
                  className="w-full bg-primary hover:bg-opacity-95 text-primary-foreground font-bold text-xs py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1 cursor-pointer group/btn hover:scale-[1.03] active:scale-95 duration-200"
                >
                  Apply to this Course
                  <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-card border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center space-y-4 max-w-xl mx-auto">
          <AlertCircle className="h-10 w-10 text-secondary mx-auto" />
          <h3 className="text-lg font-bold text-foreground">No Courses Found</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            We couldn't find any programs matching your request. Please consider checking spelling, adjusting filters, or resetting categories.
          </p>
        </div>
      )}
    </div>
  );
}

export default function Courses() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <section
        className="w-full pt-32 pb-20 mb-12"
        style={{
          background: "linear-gradient(135deg, #0a192f 0%, #172a45 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div
              className="inline-flex items-center gap-1 px-4 py-1 rounded-full text-xs font-bold border"
              style={{
                background: "rgba(196,144,74,0.15)",
                borderColor: "rgba(196,144,74,0.4)",
                color: "#e8b87a",
              }}
            >
              <Sparkles className="h-3 w-3 text-secondary" />
              <span>Course Catalog</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold" style={{ color: "#f5f0e8", fontFamily: "var(--font-serif, 'Lora', serif)" }}>
              Search Degree Programs
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: "rgba(245,240,232,0.75)" }}>
              Browse through hundreds of undergraduate, postgraduate, and doctoral programs offered in English at leading international campuses.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Main list block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <Suspense fallback={
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-r-2 border-primary"></div>
          </div>
        }>
          <CoursesContent />
        </Suspense>
      </section>
    </div>
  );
}
