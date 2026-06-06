"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Search, MapPin, Building, GraduationCap, ChevronRight, Sparkles, Filter, AlertCircle, BookOpen, Clock, DollarSign, Globe } from "lucide-react";

// Wrap search params logic in a nested client component to support dynamic routing and avoid client-side-rendering bails
function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [activeTab, setActiveTab] = useState("courses"); // "courses" | "universities"

  const flagCodes: { [key: string]: string } = {
    "Turkey": "tr",
    "Malaysia": "my",
    "Poland": "pl",
    "United Kingdom": "gb",
    "Albania": "al",
    "Egypt": "eg",
    "UK": "gb"
  };

  useEffect(() => {
    const qParam = searchParams.get("q");
    const countryParam = searchParams.get("country");
    
    if (qParam) setSearchQuery(qParam);
    if (countryParam) setSelectedCountry(countryParam);
  }, [searchParams]);

  const fallbackUnisList = [
    {
      name: "Biruni University",
      location: "Istanbul",
      country: "Turkey",
      description: "Biruni University is a highly respected private university in Istanbul, particularly well known for its strong focus on health sciences and medical-related programs.",
      coursesCount: 58,
      disciplines: ["Medicine", "Dentistry", "Pharmacy", "Nursing"],
      badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
    },
    {
      name: "Istanbul Okan University",
      location: "Istanbul",
      country: "Turkey",
      description: "Okan University stands out for its partnerships with major multinational corporations, modern aviation simulator infrastructure, and aviation training.",
      coursesCount: 102,
      disciplines: ["Aviation & Flight", "Civil Engineering", "Aerospace Engineering", "AI Sciences"],
      badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    },
    {
      name: "Vistula University",
      location: "Warsaw",
      country: "Poland",
      description: "One of Poland's most international universities, Vistula offers double-degree programs, outstanding economics faculties, and high EU integrations.",
      coursesCount: 42,
      disciplines: ["International Business", "Finance & Accounting", "Computer Science"],
      badgeColor: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    },
    {
      name: "Wroclaw University of Science",
      location: "Wroclaw",
      country: "Poland",
      description: "A premier public technical university in Poland, Wroclaw Tech is highly recognized for engineering research and applied IT.",
      coursesCount: 65,
      disciplines: ["Applied IT", "Mechanical Engineering", "Robotics"],
      badgeColor: "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400",
    },
    {
      name: "City University Malaysia",
      location: "Petaling Jaya",
      country: "Malaysia",
      description: "City University is a well-established private institution recognized for its affordable, industry-relevant curricula and graduate employment.",
      coursesCount: 76,
      disciplines: ["Information Technology", "Business Management", "Creative Arts"],
      badgeColor: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    },
    {
      name: "Asia Pacific University (APU)",
      location: "Kuala Lumpur",
      country: "Malaysia",
      description: "APU is Malaysia's premier technology university. It holds multi-tier cybersecurity awards and features state-of-the-art tech labs.",
      coursesCount: 94,
      disciplines: ["Cybersecurity", "Data Analytics", "Software Engineering", "FinTech"],
      badgeColor: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400",
    },
    {
      name: "Coventry University",
      location: "Coventry",
      country: "United Kingdom",
      description: "A forward-looking British university renowned for its student satisfaction, advanced engineering facilities, and highly regarded business school.",
      coursesCount: 120,
      disciplines: ["Business Administration", "Automotive Design", "Media Production", "Public Health"],
      badgeColor: "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400",
    },
  ];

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

  const [universitiesList, setUniversitiesList] = useState<any[]>(fallbackUnisList);
  const [coursesList, setCoursesList] = useState<any[]>(fallbackCoursesList);

  useEffect(() => {
    fetch("/api/data")
      .then((res) => res.json())
      .then((data) => {
        if (data.universities && data.universities.length > 0) {
          const formattedUnis = data.universities.map((u: any) => ({
            name: u.name,
            location: u.location,
            country: u.country,
            description: u.description,
            coursesCount: u.coursesCount,
            disciplines: u.disciplines,
            slug: u.slug || u.name.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-"),
            badgeColor: u.badgeColor || "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
          }));
          setUniversitiesList(formattedUnis);
        }
        if (data.courses && data.courses.length > 0) {
          setCoursesList(data.courses);
        }
      })
      .catch((err) => console.error("Error loading dynamic search datasets:", err));
  }, []);

  const countries = ["All", "Turkey", "Poland", "Malaysia", "United Kingdom"];

  // Filter logic
  const filteredCourses = coursesList.filter((c) => {
    const matchesQuery = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         c.university.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         c.dept.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCountry = selectedCountry === "All" || c.country === selectedCountry;
    return matchesQuery && matchesCountry;
  });

  const filteredUnis = universitiesList.filter((u) => {
    const matchesQuery = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         u.disciplines.some((d: string) => d.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCountry = selectedCountry === "All" || u.country === selectedCountry;
    return matchesQuery && matchesCountry;
  });

  const handleLiveSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("q", value);
    } else {
      params.delete("q");
    }
    router.replace(`/search?${params.toString()}`);
  };

  const handleCountryFilter = (country: string) => {
    setSelectedCountry(country);
    const params = new URLSearchParams(searchParams);
    if (country === "All") {
      params.delete("country");
    } else {
      params.set("country", country);
    }
    router.replace(`/search?${params.toString()}`);
  };

  return (
    <div className="space-y-8">
      {/* 1. Integrated Search & Filter panel */}
      <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-grow bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 flex items-center gap-3">
            <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              placeholder="Search courses, universities, or keywords (e.g. Software, Biruni)..."
              value={searchQuery}
              onChange={handleLiveSearch}
              className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <div className="w-full sm:w-[220px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 flex items-center gap-2">
            <Globe className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <select
              value={selectedCountry}
              onChange={(e) => handleCountryFilter(e.target.value)}
              className="w-full bg-transparent outline-none text-sm text-foreground focus:ring-0 cursor-pointer"
            >
              {countries.map((c) => (
                <option key={c} value={c} className="dark:bg-card">
                  {c === "All" ? "All Countries" : c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 2. Results Navigation Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 items-center justify-between">
        <div className="flex gap-6 -mb-[1px]">
          <button
            onClick={() => setActiveTab("courses")}
            className={`pb-4 text-sm font-extrabold cursor-pointer border-b-2 transition-all px-2 ${
              activeTab === "courses"
                ? "border-primary text-primary dark:border-blue-500 dark:text-blue-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Programs ({filteredCourses.length})
          </button>
          <button
            onClick={() => setActiveTab("universities")}
            className={`pb-4 text-sm font-extrabold cursor-pointer border-b-2 transition-all px-2 ${
              activeTab === "universities"
                ? "border-primary text-primary dark:border-blue-500 dark:text-blue-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Universities ({filteredUnis.length})
          </button>
        </div>
        
        <span className="text-xs font-semibold text-muted-foreground hidden sm:inline">
          Showing {activeTab === "courses" ? filteredCourses.length : filteredUnis.length} total results
        </span>
      </div>

      {/* 3. Render items */}
      {activeTab === "courses" ? (
        filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in duration-200">
            {filteredCourses.map((course, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-primary/45 transition-all duration-300 flex flex-col group hover:-translate-y-1"
              >
                {/* Accent top border */}
                <div className="h-1 w-full bg-primary/20 group-hover:bg-primary transition-colors duration-300" />
                <div className="p-6 sm:p-8 flex-grow space-y-4">
                  <div className="flex justify-between items-start gap-4">
                    <span className="bg-primary/5 text-primary dark:bg-blue-500/10 dark:text-blue-400 border border-primary/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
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
              We couldn't find any courses matching your search criteria. Please adjust your keywords or choose another study country.
            </p>
          </div>
        )
      ) : (
        filteredUnis.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-200">
            {filteredUnis.map((uni, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-primary/45 transition-all duration-300 flex flex-col group relative hover:-translate-y-1"
              >
                {/* Accent top border */}
                <div className="h-1 w-full bg-primary/20 group-hover:bg-primary transition-colors duration-300" />
                <div className="p-8 flex-grow space-y-5">
                  <div className="flex justify-between items-start gap-4">
                    <span className={`px-3.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1.5 ${uni.badgeColor}`}>
                      {uni.country}
                      {flagCodes[uni.country] && (
                        <img
                          src={`https://flagcdn.com/w20/${flagCodes[uni.country]}.png`}
                          srcSet={`https://flagcdn.com/w40/${flagCodes[uni.country]}.png 2x`}
                          width={16}
                          height={11}
                          alt={uni.country}
                          className="rounded-sm shadow-sm"
                        />
                      )}
                    </span>
                    <Building className="h-5 w-5 text-slate-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xl font-black text-foreground group-hover:text-primary transition-colors">
                      {uni.name}
                    </h3>
                    <div className="flex items-center text-muted-foreground text-xs font-bold gap-1.5">
                      <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
                      <span>{uni.location}, {uni.country}</span>
                      {flagCodes[uni.country] && (
                        <img
                          src={`https://flagcdn.com/w20/${flagCodes[uni.country]}.png`}
                          srcSet={`https://flagcdn.com/w40/${flagCodes[uni.country]}.png 2x`}
                          width={18}
                          height={12}
                          alt={uni.country}
                          className="rounded-sm shadow-sm ml-1"
                        />
                      )}
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                    {uni.description}
                  </p>

                  <div className="space-y-2 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {uni.disciplines.map((d: string, dIdx: number) => (
                        <span
                          key={dIdx}
                          className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-muted-foreground font-semibold text-xs px-2.5 py-1 rounded-lg"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-8 py-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/20 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {uni.coursesCount} Programs Configured
                  </span>
                  <Link
                    href={`/signup?uni=${encodeURIComponent(uni.name)}`}
                    className="text-primary dark:text-blue-500 text-xs font-extrabold flex items-center gap-1 hover:underline"
                  >
                    Apply to this School
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-card border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center space-y-4 max-w-xl mx-auto">
            <AlertCircle className="h-10 w-10 text-secondary mx-auto" />
            <h3 className="text-lg font-bold text-foreground">No Universities Found</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We couldn't find any partner universities matching your request. Please consider checking spelling or country filters.
            </p>
          </div>
        )
      )}
    </div>
  );
}

export default function SearchPage() {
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
              <span>Search Engine</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold" style={{ color: "#f5f0e8", fontFamily: "var(--font-serif, 'Lora', serif)" }}>
              Unified Program Finder
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: "rgba(245,240,232,0.75)" }}>
              Search our databases of courses and universities concurrently to find the ideal combination for your future.
            </p>
          </div>
        </div>
      </section>

      {/* Main search block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <Suspense fallback={
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-r-2 border-primary"></div>
          </div>
        }>
          <SearchContent />
        </Suspense>
      </section>
    </div>
  );
}
