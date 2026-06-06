"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Search, MapPin, Building, GraduationCap, ChevronRight, Filter, Sparkles, AlertCircle } from "lucide-react";

// Wrap contents in a inner client component to use search params without disabling static generation for the parent
function UniversitiesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("All");

  const fallbackUnisList = [
    {
      name: "Biruni University",
      slug: "biruni-university",
      location: "Istanbul",
      country: "Turkey",
      description: "Biruni University is a highly respected private university in Istanbul, particularly well known for its strong focus on health sciences and medical-related programs. Named after the polymath Al-Biruni, it emphasizes research and clinical simulations.",
      coursesCount: 58,
      disciplines: ["Medicine", "Dentistry", "Pharmacy", "Nursing", "Physiotherapy"],
      badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
    },
    {
      name: "Istanbul Okan University",
      slug: "okan-university",
      location: "Istanbul",
      country: "Turkey",
      description: "Okan University stands out for its partnerships with major multinational corporations, its modern aviation simulator infrastructure, and its strong focus on engineering and practical business training.",
      coursesCount: 102,
      disciplines: ["Aviation & Flight", "Civil Engineering", "Aerospace Engineering", "AI Sciences", "Business"],
      badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    },
    {
      name: "Vistula University",
      slug: "vistula-university",
      location: "Warsaw",
      country: "Poland",
      description: "One of Poland's most international universities, Vistula offers double-degree programs, outstanding economics faculties, and high integration with the European Union job market.",
      coursesCount: 42,
      disciplines: ["International Business", "Finance & Accounting", "Computer Science", "Management"],
      badgeColor: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    },
    {
      name: "Wroclaw University of Science",
      slug: "wroclaw-university",
      location: "Wroclaw",
      country: "Poland",
      description: "A premier public technical university in Poland, Wroclaw Tech is highly recognized for engineering research, advanced chemistry, cybernetics, and computer systems engineering.",
      coursesCount: 65,
      disciplines: ["Applied IT", "Mechanical Engineering", "Robotics", "Renewable Energy"],
      badgeColor: "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400",
    },
    {
      name: "City University Malaysia",
      slug: "city-university",
      location: "Petaling Jaya",
      country: "Malaysia",
      description: "City University is a well-established private institution recognized for its affordable, industry-relevant curricula, spacious urban campus, and high graduate employability.",
      coursesCount: 76,
      disciplines: ["Information Technology", "Business Management", "Creative Arts", "Architectural Sciences"],
      badgeColor: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    },
    {
      name: "Asia Pacific University (APU)",
      slug: "apu-malaysia",
      location: "Kuala Lumpur",
      country: "Malaysia",
      description: "APU is Malaysia's premier technology university. It holds multi-tier cybersecurity awards, features high-tech labs, and has a highly diverse student base from over 130 countries.",
      coursesCount: 94,
      disciplines: ["Cybersecurity", "Data Analytics", "Software Engineering", "FinTech", "Game Dev"],
      badgeColor: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400",
    },
    {
      name: "Coventry University",
      slug: "coventry-uk",
      location: "Coventry",
      country: "United Kingdom",
      description: "A forward-looking modern British university renowned for its student satisfaction, advanced engineering facilities, and highly regarded business school located in the industrial heartlands of England.",
      coursesCount: 120,
      disciplines: ["Business Administration", "Automotive Design", "Media Production", "Public Health"],
      badgeColor: "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400",
    },
  ];

  const flagCodes: { [key: string]: string } = {
    "Turkey": "tr",
    "Malaysia": "my",
    "Poland": "pl",
    "United Kingdom": "gb",
    "Albania": "al",
    "Egypt": "eg",
    "UK": "gb"
  };

  const [universitiesList, setUniversitiesList] = useState<any[]>(fallbackUnisList);

  useEffect(() => {
    // Initial parameter check for country
    const countryParam = searchParams.get("country");
    if (countryParam) {
      setSelectedCountry(countryParam);
    }

    fetch("/api/data")
      .then((res) => res.json())
      .then((data) => {
        if (data.universities && data.universities.length > 0) {
          const formatted = data.universities.map((u: any) => ({
            name: u.name,
            slug: u.slug || u.name.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-"),
            location: u.location,
            country: u.country,
            description: u.description,
            coursesCount: u.coursesCount,
            disciplines: u.disciplines,
            badgeColor: u.badgeColor || "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
          }));
          setUniversitiesList(formatted);

          // If direct slug filter in params, load it after data is ready
          const slugParam = searchParams.get("slug");
          if (slugParam) {
            const match = formatted.find((u: any) => u.slug === slugParam);
            if (match) {
              setSearchTerm(match.name);
            }
          }
        }
      })
      .catch((err) => console.error("Error loading dynamic universities list:", err));
  }, [searchParams]);

  const countries = ["All", "Turkey", "Poland", "Malaysia", "United Kingdom"];

  const filteredUniversities = universitiesList.filter((uni) => {
    const matchesSearch = uni.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          uni.disciplines.some((d: string) => d.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCountry = selectedCountry === "All" || uni.country === selectedCountry;
    return matchesSearch && matchesCountry;
  });

  return (
    <div className="space-y-10">
      {/* Search and Filters Bar */}
      <div className="bg-white dark:bg-card border border-slate-200/60 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Field */}
          <div className="flex-grow bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 flex items-center gap-3">
            <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              placeholder="Search by university name or course discipline (e.g. Medicine, Aviation)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Quick Clear */}
          {(searchTerm !== "" || selectedCountry !== "All") && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCountry("All");
                router.replace("/universities");
              }}
              className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-semibold px-4 py-3 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Country Filter Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground uppercase tracking-wide mr-2">
            <Filter className="h-3.5 w-3.5" />
            <span>Country:</span>
          </div>
          {countries.map((country) => (
            <button
              key={country}
              onClick={() => {
                setSelectedCountry(country);
                // Also update the search query parameter seamlessly
                const params = new URLSearchParams(searchParams);
                if (country === "All") {
                  params.delete("country");
                } else {
                  params.set("country", country);
                }
                router.replace(`/universities?${params.toString()}`);
              }}
              className={`text-xs font-bold px-4 py-2 rounded-full cursor-pointer transition-colors ${
                selectedCountry === country
                  ? "bg-primary text-primary-foreground"
                  : "bg-slate-50 text-slate-650 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
              }`}
            >
              {country}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Results */}
      {filteredUniversities.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-300">
          {filteredUniversities.map((uni, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-primary/45 transition-all duration-300 flex flex-col group relative"
            >
              {/* Color accent bar matching university country theme */}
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

                {/* Disciplines Tag list */}
                <div className="space-y-2 pt-1">
                  <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>Core Disciplines</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {uni.disciplines.map((d: string, dIdx: number) => (
                      <span
                        key={dIdx}
                        className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-muted-foreground font-semibold text-[10px] sm:text-xs px-2.5 py-1 rounded-lg"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Apply bar */}
              <div className="px-8 py-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/20 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {uni.coursesCount} Programs Configured
                </span>
                <Link
                  href={`/signup?uni=${encodeURIComponent(uni.name)}`}
                  className="text-primary dark:text-blue-500 text-xs font-extrabold flex items-center gap-1 hover:underline"
                >
                  Apply to this School
                  <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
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
            We couldn't find any partner universities matching "{searchTerm}" in the selected region. Please refine your query or choose another country.
          </p>
        </div>
      )}
    </div>
  );
}

export default function Universities() {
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
              <span>Accredited Registry</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold" style={{ color: "#f5f0e8", fontFamily: "var(--font-serif, 'Lora', serif)" }}>
              Our Partner Universities
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: "rgba(245,240,232,0.75)" }}>
              Find the perfect academic setting from our handpicked network of verified universities across Europe, Asia, and the UK.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Main content block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <Suspense fallback={
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-r-2 border-primary"></div>
          </div>
        }>
          <UniversitiesContent />
        </Suspense>
      </section>
    </div>
  );
}
