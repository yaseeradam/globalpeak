"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
  GraduationCap,
  Globe,
  BookOpen,
  FileText,
  Plane,
  Award,
  MapPin,
  Phone,
  Mail,
  Star,
  Users,
  TrendingUp,
  Shield,
  Clock,
  Search,
} from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    icon: GraduationCap,
    title: "University Admissions",
    desc: "Expert guidance on selecting the right program, preparing your application, and securing your offer letter.",
    stat: "150+ partner universities",
    href: "/universities",
  },
  {
    icon: Award,
    title: "Scholarship Matching",
    desc: "We identify and apply for scholarships and financial aid programs you qualify for — maximizing your funding.",
    stat: "Funding found for 60% of students",
    href: "/services",
  },
  {
    icon: FileText,
    title: "Document Preparation",
    desc: "Professional support for SOPs, essays, transcripts, and all supporting documents your application requires.",
    stat: "Every document reviewed by a counselor",
    href: "/services",
  },
  {
    icon: Plane,
    title: "Visa Assistance",
    desc: "End-to-end student visa support with a 99% success rate across Turkey, Malaysia, Poland, UK, and more.",
    stat: "99% visa approval rate",
    href: "/services",
  },
  {
    icon: Globe,
    title: "Pre-Departure Support",
    desc: "Accommodation guidance, airport pickups, orientation sessions, and settling-in support at your destination.",
    stat: "Support until you land on campus",
    href: "/services",
  },
  {
    icon: Shield,
    title: "Free Consultation",
    desc: "Your first consultation is completely free. No commitment — just honest advice from certified counselors.",
    stat: "No fees, no obligation",
    href: "/signup",
  },
];

const DESTINATIONS = [
  {
    flag: "tr",
    country: "Turkey",
    city: "Istanbul · Ankara · Izmir",
    highlight: "Medicine, Engineering, Business",
    programs: "180+",
    tuition: "From $3,500/yr",
    tag: "Most Popular",
    tagBg: "#c4904a",
  },
  {
    flag: "my",
    country: "Malaysia",
    city: "Kuala Lumpur · Petaling Jaya",
    highlight: "Business, Technology, Arts",
    programs: "140+",
    tuition: "From $4,200/yr",
    tag: "Best Value",
    tagBg: "#2d6a4f",
  },
  {
    flag: "pl",
    country: "Poland",
    city: "Warsaw · Kraków · Wrocław",
    highlight: "Medical Sciences, Law",
    programs: "95+",
    tuition: "From $5,800/yr",
    tag: "EU Access",
    tagBg: "#4a6fa5",
  },
  {
    flag: "gb",
    country: "United Kingdom",
    city: "London · Manchester · Birmingham",
    highlight: "Law, Finance, Humanities",
    programs: "60+",
    tuition: "From $18,000/yr",
    tag: "Prestigious",
    tagBg: "#7b2d8b",
  },
  {
    flag: "al",
    country: "Albania",
    city: "Tirana · Durrës",
    highlight: "Dentistry, Pharmacy, Medicine",
    programs: "45+",
    tuition: "From $2,800/yr",
    tag: "Affordable",
    tagBg: "#c0392b",
  },
  {
    flag: "eg",
    country: "Egypt",
    city: "Cairo · Alexandria",
    highlight: "Architecture, Engineering, Arts",
    programs: "38+",
    tuition: "From $3,100/yr",
    tag: "New Partner",
    tagBg: "#c4904a",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Free Assessment",
    desc: "Tell us about your academic background, budget, and goals. We'll evaluate your profile at no cost.",
    icon: Users,
  },
  {
    num: "02",
    title: "Course & Scholarship Matching",
    desc: "Our counselors shortlist programs and available scholarships from 150+ partner universities.",
    icon: Search,
  },
  {
    num: "03",
    title: "Application & Admission",
    desc: "We handle your documents, submit your application, and negotiate your offer directly with institutions.",
    icon: FileText,
  },
  {
    num: "04",
    title: "Visa & Departure",
    desc: "We secure your student visa and walk you through every pre-departure step until you land.",
    icon: Plane,
  },
];

const TESTIMONIALS = [
  {
    name: "Amara Okonkwo",
    program: "Medicine — Biruni University, Turkey",
    text: "I had no idea where to start. Global Peak handled everything — from my application to my visa — in under 8 weeks. I'm now in my second year of Medicine.",
    rating: 5,
    initials: "AO",
  },
  {
    name: "Khalid Mansour",
    program: "Aerospace Engineering — Okan University, Turkey",
    text: "They found me a partial scholarship I didn't even know existed. The counselors were professional, fast, and always reachable. Highly recommended.",
    rating: 5,
    initials: "KM",
  },
  {
    name: "Priya Sharma",
    program: "Business Administration — City University, Malaysia",
    text: "The entire process was smooth. My counselor guided me step by step, and I got my offer letter within 3 weeks. The visa team was excellent too.",
    rating: 5,
    initials: "PS",
  },
];

const FEATURED_UNIS_FALLBACK = [
  {
    name: "Biruni University",
    location: "Istanbul, Turkey",
    country: "Turkey",
    description:
      "World-renowned for health sciences, medicine, pharmacy, and dentistry with state-of-the-art research facilities.",
    coursesCount: 58,
    slug: "biruni-university",
  },
  {
    name: "Okan University",
    location: "Istanbul, Turkey",
    country: "Turkey",
    description:
      "A top-ranked private university with leading programs in aerospace engineering, aviation, business, and AI.",
    coursesCount: 102,
    slug: "okan-university",
  },
  {
    name: "City University Malaysia",
    location: "Petaling Jaya, Malaysia",
    country: "Malaysia",
    description:
      "Internationally recognized degrees in engineering, IT, management, and visual arts with industry partnerships.",
    coursesCount: 76,
    slug: "city-university",
  },
];

// ─── AnimatedCounter ──────────────────────────────────────────────────────────
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let current = 0;
          const duration = 1600;
          const step = target / (duration / 16);
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 16);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [featuredUnis, setFeaturedUnis] = useState<any[]>(FEATURED_UNIS_FALLBACK);
  const [heroSlide, setHeroSlide] = useState(0);
  const heroImages = ["/1.png", "/2.png", "/3.png", "/4.png", "/5.png"];

  useEffect(() => {
    const t = setInterval(() => setHeroSlide((s) => (s + 1) % heroImages.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    fetch("/api/data")
      .then((r) => r.json())
      .then((data) => {
        if (data.universities?.length > 0) {
          setFeaturedUnis(
            data.universities.slice(0, 3).map((u: any) => ({
              name: u.name,
              location: u.location,
              country: u.country,
              description: u.description,
              coursesCount: u.coursesCount,
              slug: u.slug || u.name.toLowerCase().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-"),
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="flex flex-col min-h-screen" style={{ fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)" }}>

      {/* ═══════════════════════════════════════════════
          1. HERO SECTION
      ═══════════════════════════════════════════════ */}
      <section
        className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #0a192f 0%, #061325 100%)",
        }}
      >
        {/* Background Carousel */}
        <div className="absolute inset-0 z-0">
          {heroImages.map((src, i) => (
            <div
              key={src}
              className={`absolute inset-0 transition-all duration-[2000ms] ease-in-out ${
                heroSlide === i ? "opacity-80 scale-105" : "opacity-0 scale-100 pointer-events-none"
              }`}
              style={{
                backgroundImage: `url(${src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          ))}
          {/* Elegant Dark Navy Blue Overlay (reduced opacity to make images clearly visible) */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(160deg, rgba(10, 25, 47, 0.55) 0%, rgba(10, 25, 47, 0.65) 60%, rgba(10, 25, 47, 0.8) 100%)",
            }}
          />
        </div>

        {/* Subtle dot grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.07] z-1"
          style={{
            backgroundImage: "radial-gradient(circle, #f5f0e8 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            {/* Label */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-8 border"
              style={{
                background: "rgba(196,144,74,0.15)",
                borderColor: "rgba(196,144,74,0.4)",
                color: "#e8b87a",
              }}
            >
              <Award className="h-3.5 w-3.5" />
              Official University Representatives · Since 2014
            </div>

            {/* Headline */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6"
              style={{
                fontFamily: "var(--font-serif, 'Lora', serif)",
                color: "#f5f0e8",
              }}
            >
              Study Abroad with{" "}
              <span style={{ color: "#e8b87a" }}>Confidence.</span>
              <br />
              We Handle Everything.
            </h1>

            <p
              className="text-base sm:text-lg leading-relaxed mb-10 max-w-xl"
              style={{ color: "rgba(245,240,232,0.72)" }}
            >
              From choosing the right university and securing scholarships to
              getting your visa approved — Global Peak is your end-to-end
              partner for studying abroad.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-bold text-sm transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{ background: "#c4904a", color: "#0a120e" }}
              >
                <GraduationCap className="h-4 w-4" />
                Start Free Assessment
              </Link>
              <Link
                href="/universities"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-bold text-sm border transition-all duration-200 hover:bg-white/10 active:scale-95"
                style={{
                  background: "transparent",
                  color: "#f5f0e8",
                  borderColor: "rgba(245,240,232,0.3)",
                }}
              >
                Browse Universities
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Partner / Agent Link */}
            <div className="mb-12 flex items-center gap-2 text-xs">
              <span style={{ color: "rgba(245,240,232,0.6)" }}>Partner with us?</span>
              <Link
                href="/signup?type=agent"
                className="font-bold underline decoration-secondary hover:opacity-80 transition-opacity"
                style={{ color: "#e8b87a" }}
              >
                Become an Agent →
              </Link>
            </div>

            {/* Quick destination buttons */}
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "rgba(245,240,232,0.45)", alignSelf: "center" }}>
                Study in:
              </span>
              {["Turkey", "Malaysia", "Poland", "UK", "Albania"].map((c) => (
                <Link
                  key={c}
                  href={`/search?country=${encodeURIComponent(c)}`}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 hover:bg-white/10"
                  style={{
                    borderColor: "rgba(245,240,232,0.2)",
                    color: "rgba(245,240,232,0.7)",
                  }}
                >
                  {c}
                </Link>
              ))}
            </div>
          </div>

          {/* Slide dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {heroImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setHeroSlide(i)}
                className="h-2 rounded-full transition-all duration-300"
                style={{ width: heroSlide === i ? 20 : 8, background: heroSlide === i ? "#e8b87a" : "rgba(255,255,255,0.45)" }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          2. STATS BAR
      ═══════════════════════════════════════════════ */}
      <section className="py-12 border-b" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 5000, suffix: "+", label: "Students Placed" },
              { value: 150, suffix: "+", label: "Partner Universities" },
              { value: 99, suffix: "%", label: "Visa Success Rate" },
              { value: 10, suffix: "+ Years", label: "Experience" },
            ].map((s, i) => (
              <div key={i}>
                <div
                  className="text-3xl sm:text-4xl font-bold mb-1"
                  style={{ fontFamily: "var(--font-serif, 'Lora', serif)", color: "var(--primary)" }}
                >
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--muted-foreground)" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          3. OUR SERVICES
      ═══════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: "var(--background)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#c4904a" }}>
              What We Do
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold mb-4"
              style={{ fontFamily: "var(--font-serif, 'Lora', serif)", color: "var(--foreground)" }}
            >
              Complete Study Abroad Support
            </h2>
            <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: "var(--muted-foreground)" }}>
              We cover every stage of your international education journey — from first inquiry to landing at your campus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={i}
                  href={svc.href}
                  className="group flex flex-col gap-5 p-8 rounded-xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  style={{ background: "var(--card)", borderColor: "var(--border)" }}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="h-11 w-11 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(11,37,28,0.07)" }}
                    >
                      <Icon className="h-5 w-5" style={{ color: "var(--primary)" }} />
                    </div>
                    <span
                      className="text-4xl font-black tabular-nums leading-none"
                      style={{ color: "var(--border)", fontFamily: "var(--font-serif, 'Lora', serif)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold mb-1.5" style={{ color: "var(--foreground)" }}>
                      {svc.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                      {svc.desc}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-xs font-semibold transition-colors duration-300" style={{ color: "#c4904a" }}>
                      {svc.stat}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                      style={{ color: "var(--primary)" }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          4. STUDY DESTINATIONS
      ═══════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: "var(--muted)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#c4904a" }}>
                Destinations
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold"
                style={{ fontFamily: "var(--font-serif, 'Lora', serif)", color: "var(--foreground)" }}
              >
                Where Would You Like to Study?
              </h2>
            </div>
            <Link
              href="/universities"
              className="flex items-center gap-1 text-sm font-bold hover:underline group whitespace-nowrap"
              style={{ color: "var(--primary)" }}
            >
              All Destinations <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DESTINATIONS.map((dest, i) => (
              <Link
                key={i}
                href={`/search?country=${encodeURIComponent(dest.country)}`}
                className="group block rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ background: "var(--card)", borderColor: "var(--border)" }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={`https://flagcdn.com/w40/${dest.flag}.png`}
                      srcSet={`https://flagcdn.com/w80/${dest.flag}.png 2x`}
                      width={40}
                      height={27}
                      alt={dest.country}
                      className="rounded shadow-sm"
                    />
                    <div>
                      <div className="font-bold text-base" style={{ color: "var(--foreground)" }}>
                        {dest.country}
                      </div>
                      <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                        {dest.city}
                      </div>
                    </div>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white flex-shrink-0"
                    style={{ background: dest.tagBg }}
                  >
                    {dest.tag}
                  </span>
                </div>

                <div className="space-y-2 mb-5">
                  <div className="flex justify-between text-xs">
                    <span style={{ color: "var(--muted-foreground)" }}>Top Fields</span>
                    <span className="font-semibold text-right" style={{ color: "var(--foreground)" }}>
                      {dest.highlight}
                    </span>
                  </div>
                  <div
                    className="h-px"
                    style={{ background: "var(--border)" }}
                  />
                  <div className="flex justify-between text-xs">
                    <span style={{ color: "var(--muted-foreground)" }}>Programs</span>
                    <span className="font-semibold" style={{ color: "var(--foreground)" }}>{dest.programs}</span>
                  </div>
                  <div
                    className="h-px"
                    style={{ background: "var(--border)" }}
                  />
                  <div className="flex justify-between text-xs">
                    <span style={{ color: "var(--muted-foreground)" }}>Tuition</span>
                    <span className="font-semibold" style={{ color: "var(--primary)" }}>{dest.tuition}</span>
                  </div>
                </div>

                <div
                  className="flex items-center gap-1 text-xs font-bold group-hover:gap-2 transition-all"
                  style={{ color: "var(--primary)" }}
                >
                  Explore Programs <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          5. HOW IT WORKS
      ═══════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: "var(--background)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#c4904a" }}>
              The Process
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: "var(--font-serif, 'Lora', serif)", color: "var(--foreground)" }}
            >
              How We Get You There
            </h2>
            <p className="mt-3 text-sm max-w-md mx-auto" style={{ color: "var(--muted-foreground)" }}>
              A simple, transparent 4-step process — no hidden fees, no guesswork.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="relative text-center">
                  {/* Connector line */}
                  {i < STEPS.length - 1 && (
                    <div
                      className="absolute top-10 left-1/2 w-full h-px hidden lg:block"
                      style={{
                        background: "var(--border)",
                        transform: "translateX(50%)",
                        zIndex: 0,
                      }}
                    />
                  )}

                  {/* Step bubble */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div
                      className="h-20 w-20 rounded-full flex items-center justify-center mb-5 border-2 mx-auto"
                      style={{
                        background: "var(--card)",
                        borderColor: "var(--primary)",
                      }}
                    >
                      <Icon className="h-7 w-7" style={{ color: "var(--primary)" }} />
                    </div>

                    <div
                      className="text-xs font-bold uppercase tracking-widest mb-2"
                      style={{ color: "#c4904a" }}
                    >
                      Step {step.num}
                    </div>
                    <h3
                      className="text-base font-bold mb-2"
                      style={{ color: "var(--foreground)" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed max-w-[220px] mx-auto"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-bold text-sm transition-all hover:opacity-90 active:scale-95"
              style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
            >
              Start Step 1 — Free Assessment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          6. FEATURED UNIVERSITIES
      ═══════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: "var(--muted)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#c4904a" }}>
                Partner Institutions
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold"
                style={{ fontFamily: "var(--font-serif, 'Lora', serif)", color: "var(--foreground)" }}
              >
                Featured Universities
              </h2>
            </div>
            <Link
              href="/universities"
              className="flex items-center gap-1 text-sm font-bold hover:underline group whitespace-nowrap"
              style={{ color: "var(--primary)" }}
            >
              View All <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredUnis.map((uni, i) => (
              <div
                key={i}
                className="rounded-xl border overflow-hidden flex flex-col group hover:-translate-y-1 transition-all duration-300 hover:shadow-lg"
                style={{ background: "var(--card)", borderColor: "var(--border)" }}
              >
                {/* Color accent bar */}
                <div className="h-1" style={{ background: i === 1 ? "#c4904a" : "var(--primary)" }} />

                <div className="p-7 flex-grow">
                  <div className="flex items-start justify-between mb-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{ background: "rgba(11,37,28,0.08)", color: "var(--primary)" }}
                    >
                      {uni.country}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="h-3 w-3 fill-current" style={{ color: "#c4904a" }} />
                      ))}
                    </div>
                  </div>

                  <h3
                    className="text-lg font-bold mb-2"
                    style={{ fontFamily: "var(--font-serif, 'Lora', serif)", color: "var(--foreground)" }}
                  >
                    {uni.name}
                  </h3>

                  <div
                    className="flex items-center gap-1.5 text-xs mb-4"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                    {uni.location}
                  </div>

                  <p
                    className="text-sm leading-relaxed line-clamp-3"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {uni.description}
                  </p>
                </div>

                <div
                  className="px-7 py-4 border-t flex items-center justify-between"
                  style={{ borderColor: "var(--border)", background: "var(--muted)" }}
                >
                  <span className="text-xs font-semibold" style={{ color: "var(--foreground)" }}>
                    {uni.coursesCount} Programs
                  </span>
                  <Link
                    href={`/universities?slug=${uni.slug}`}
                    className="text-xs font-bold flex items-center gap-1 hover:underline"
                    style={{ color: "var(--primary)" }}
                  >
                    View Programs <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          7. TESTIMONIALS
      ═══════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: "var(--background)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#c4904a" }}>
              Student Stories
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: "var(--font-serif, 'Lora', serif)", color: "var(--foreground)" }}
            >
              What Our Students Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="rounded-xl p-7 border flex flex-col"
                style={{ background: "var(--card)", borderColor: "var(--border)" }}
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-5">
                  {[...Array(t.rating)].map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" style={{ color: "#c4904a" }} />
                  ))}
                </div>

                <p
                  className="text-sm leading-relaxed flex-grow mb-6"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  "{t.text}"
                </p>

                <div className="flex items-center gap-3 border-t pt-5" style={{ borderColor: "var(--border)" }}>
                  <div
                    className="h-10 w-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: "rgba(11,37,28,0.1)", color: "var(--primary)" }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold" style={{ color: "var(--foreground)" }}>
                      {t.name}
                    </div>
                    <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                      {t.program}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          8. CONSULTATION CTA
      ═══════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: "var(--muted)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #0b251c 0%, #163d2c 100%)",
            }}
          >
            <div className="p-10 sm:p-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              {/* Left */}
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-widest mb-4"
                  style={{ color: "#e8b87a" }}
                >
                  Free Consultation
                </p>
                <h2
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-4"
                  style={{
                    fontFamily: "var(--font-serif, 'Lora', serif)",
                    color: "#f5f0e8",
                  }}
                >
                  Ready to Start Your Study Abroad Journey?
                </h2>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(245,240,232,0.65)" }}
                >
                  Speak to one of our certified academic counselors today. The first session is completely free — no commitment required.
                </p>
              </div>

              {/* Right: Contact options */}
              <div className="space-y-4">
                <div
                  className="flex items-center gap-4 p-5 rounded-xl border"
                  style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.1)" }}
                >
                  <div
                    className="h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(196,144,74,0.25)" }}
                  >
                    <GraduationCap className="h-5 w-5" style={{ color: "#e8b87a" }} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold mb-0.5" style={{ color: "#f5f0e8" }}>
                      Online Assessment
                    </div>
                    <div className="text-xs" style={{ color: "rgba(245,240,232,0.55)" }}>
                      5-minute form — get matched in 24hrs
                    </div>
                  </div>
                  <Link
                    href="/signup"
                    className="text-xs font-bold flex items-center gap-1 hover:underline"
                    style={{ color: "#e8b87a" }}
                  >
                    Start <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>

                <div
                  className="flex items-center gap-4 p-5 rounded-xl border"
                  style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.1)" }}
                >
                  <div
                    className="h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(196,144,74,0.25)" }}
                  >
                    <Mail className="h-5 w-5" style={{ color: "#e8b87a" }} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold mb-0.5" style={{ color: "#f5f0e8" }}>
                      Email a Counselor
                    </div>
                    <div className="text-xs" style={{ color: "rgba(245,240,232,0.55)" }}>
                      info@globalpeakconsult.com
                    </div>
                  </div>
                  <a
                    href="mailto:info@globalpeakconsult.com"
                    className="text-xs font-bold flex items-center gap-1 hover:underline"
                    style={{ color: "#e8b87a" }}
                  >
                    Email <ArrowRight className="h-3 w-3" />
                  </a>
                </div>

                <Link
                  href="/signup"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold transition-all hover:opacity-90 active:scale-95"
                  style={{ background: "#c4904a", color: "#0a120e" }}
                >
                  Book Free Consultation Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
