"use client";

import React from "react";
import Link from "next/link";
import { Landmark, Compass, Award, Shield, Users, Mail, Phone, MapPin, CheckCircle, Sparkles } from "lucide-react";

export default function About() {
  const coreValues = [
    {
      title: "Academic Excellence",
      description: "We are committed to directing students exclusively to accredited and highly recognized institutions.",
      icon: Award,
      color: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20",
    },
    {
      title: "Uncompromising Integrity",
      description: "Honest and transparent counseling on fees, visa requirements, and living conditions.",
      icon: Shield,
      color: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20",
    },
    {
      title: "Global Citizenship",
      description: "Cultivating international networks and fostering cross-cultural understanding.",
      icon: Compass,
      color: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20",
    },
  ];

  const team = [
    {
      name: "Dr. Ibrahim Mahmoud",
      role: "Founder & Lead Counselor",
      specialty: "EU & Turkey Higher Education Specialist",
    },
    {
      name: "Amina Yusuf",
      role: "Visa Operations Director",
      specialty: "Visa Documentation & Interview Coach",
    },
    {
      name: "Tariq Usman",
      role: "Student Admissions Head",
      specialty: "University Liaisons & Scholarship Matching",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <section
        className="w-full pt-32 pb-20 mb-16"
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
              <span>Discover Our Story</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold" style={{ color: "#f5f0e8", fontFamily: "var(--font-serif, 'Lora', serif)" }}>
              About Global Peak
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: "rgba(245,240,232,0.75)" }}>
              For over a decade, we have been the gold standard educational consultancy, linking students in Africa and beyond to world-class learning environments.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Core Pillars / Mission & Vision */}
      <section className="bg-white dark:bg-card border-y border-slate-100 dark:border-slate-800 py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-extrabold text-foreground">
                Connecting Ambitions to Opportunities
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                At Global Peak, we understand that studying abroad is more than just obtaining a degree—it is a life-defining transformational journey. Founded on the principles of transparency and excellence, we assist students through the entire administrative lifecycle: from selecting suitable accredited courses, submitting portfolios, securing exclusive scholarships, to visa processing and local logistics.
              </p>
              <div className="space-y-3 pt-2">
                {[
                  "Official and Direct Representatives of top-tier Universities",
                  "Expert assistance with complex student visas and document translations",
                  "Personalized evaluation of academic credentials and budgets",
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-center text-sm font-semibold text-foreground">
                    <CheckCircle className="h-4.5 w-4.5 text-secondary flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-8 sm:p-12 space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-3xl" />
              <div>
                <h3 className="text-xl font-extrabold text-primary dark:text-blue-500 mb-2">Our Mission</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  To democratize access to high-quality international higher education, empowering ambitious global scholars by simplifying university enrollment and visa success.
                </p>
              </div>
              <div className="border-t border-slate-200 dark:border-slate-800" />
              <div>
                <h3 className="text-xl font-extrabold text-secondary mb-2">Our Vision</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  To be the most trusted and reliable education advisory network globally, recognized for high-standard ethics, zero-stress processing, and exceptional success rates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-extrabold text-foreground">Our Fundamental Values</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
            These guiding pillars define our operations, counseling methods, and university vetting processes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="bg-white border-2 border-slate-200/90 p-8 rounded-2xl space-y-4 shadow-sm hover:shadow-xl hover:border-primary/45 transition-all duration-300 hover:-translate-y-1">
                <div className={`p-3 w-12 h-12 rounded-xl flex items-center justify-center ${val.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{val.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Kebbi Head Office */}
      <section className="bg-slate-900 text-white py-16 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2 space-y-4">
              <div className="inline-flex items-center gap-1 text-secondary uppercase tracking-widest text-xs font-bold">
                <Landmark className="h-4 w-4" />
                Local Headquarters
              </div>
              <h2 className="text-3xl font-extrabold">Visit Our Head Office</h2>
              <p className="text-slate-350 text-sm sm:text-base max-w-xl leading-relaxed">
                Interested in a physical consultation? Stop by our consultancy office. Meet our specialist advisors, review brochures, and submit your academic credentials for immediate evaluations.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-sm text-slate-300">
                <div className="flex gap-3 items-start">
                  <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span>
                    Birnin Kebbi, Kebbi State, Nigeria
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex gap-3 items-start">
                    <Phone className="h-4 w-4 text-secondary flex-shrink-0 mt-1" />
                    <span className="leading-relaxed">
                      +234 901 796 2680<br />
                      +91 95583 32849
                    </span>
                  </div>
                  <div className="flex gap-3 items-center pt-1">
                    <Mail className="h-4 w-4 text-secondary" />
                    <span>support.globalpeak@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 text-center space-y-6">
              <Users className="h-10 w-10 text-secondary mx-auto" />
              <h3 className="text-lg font-bold text-white">Need a Virtual Consultation?</h3>
              <p className="text-slate-400 text-xs sm:text-sm">
                No matter where you are in Nigeria or around the world, you can connect with us online!
              </p>
              <Link
                href="/signup"
                className="block bg-secondary text-secondary-foreground font-extrabold text-sm py-3 rounded-full hover:bg-opacity-95 active:scale-95 transition-all shadow-md"
              >
                Book Virtual Advisory
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-extrabold text-foreground">Meet Our Advisors</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
            Highly experienced counselors dedicated to your admissions and visa accomplishments.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="bg-white dark:bg-card border border-slate-100 dark:border-slate-800 p-8 rounded-2xl text-center space-y-3 group hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
              <div className="w-16 h-16 bg-primary/5 text-primary dark:text-blue-500 rounded-full flex items-center justify-center mx-auto text-xl font-bold group-hover:scale-105 transition-transform duration-200">
                {member.name.split(" ").slice(1).join("").charAt(0) || member.name.charAt(0)}
              </div>
              <h3 className="text-lg font-bold text-foreground">{member.name}</h3>
              <div className="text-xs font-bold text-secondary uppercase tracking-wider">{member.role}</div>
              <p className="text-muted-foreground text-xs">{member.specialty}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
