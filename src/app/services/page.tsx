"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, FileCheck, Landmark, ShieldAlert, BadgeInfo, GraduationCap, Home as HomeIcon, Plane, HeartHandshake, HelpCircle } from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      title: "1. Admissions & Placement Advisory",
      icon: GraduationCap,
      description: "Our core advisory streamlines your university admission applications. We assess your secondary/university transcripts, recommend courses, align you with top partner institutions that fit your budget, and manage your entire application cycle directly with admissions boards.",
      points: [
        "Transcripts & credentials evaluation",
        "Personalized university matching",
        "Standardized application forms management",
        "Prompt offer letters acquisition",
      ],
      badge: "Free Consultation",
      color: "bg-blue-500/10 text-blue-500",
    },
    {
      title: "2. Comprehensive Visa Assistance",
      icon: FileCheck,
      description: "Securing admission is only the first step. Our specialized visa desk simplifies complex student visa protocols. We ensure all documents (bank statements, police clearances, sponsor papers) conform perfectly to embassy demands, and conduct comprehensive mock interview preps.",
      points: [
        "Accurate visa forms & check-lists compilation",
        "Document authentication & official translations",
        "Financial sponsor files vetting",
        "Simulated mock consular interview coaching",
      ],
      badge: "High Success Rate",
      color: "bg-amber-500/10 text-amber-500",
    },
    {
      title: "3. Scholarship & Discount Guidance",
      icon: Landmark,
      description: "We help lighten your financial burden. Global Peak routinely negotiates exclusive tuition fee discounts, waivers, and merit-based scholarship placements ranging from 25% to 100% with our partner universities.",
      points: [
        "Merit-based university scholarships search",
        "Motivation letters & essays guidance",
        "Application for exclusive partner waivers",
        "Bursary and grant filings",
      ],
      badge: "25% - 100% Waivers",
      color: "bg-emerald-500/10 text-emerald-500",
    },
    {
      title: "4. Accommodation & Arrival Logistics",
      icon: HomeIcon,
      description: "Moving to a new country can be overwhelming. We guide you through student housing options (on-campus dorms and off-campus apartments), arrange airport pick-up services with local university representatives, and assist with student registrations upon arrival.",
      points: [
        "Safe dorms & student apartments booking",
        "Mandatory local student health insurance",
        "Airport pick-ups and arrival shuttles setup",
        "On-campus registration & enrollment assistance",
      ],
      badge: "End-to-End Support",
      color: "bg-purple-500/10 text-purple-500",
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
              <span>Our Offerings</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold" style={{ color: "#f5f0e8", fontFamily: "var(--font-serif, 'Lora', serif)" }}>
              Our Premium Services
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: "rgba(245,240,232,0.75)" }}>
              We provide a unified, zero-stress pipeline for international students, ensuring every administrative and logistical barrier is eliminated.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Services Cards Details */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="space-y-16">
          {servicesList.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="bg-white border-2 border-slate-200/90 rounded-3xl p-8 sm:p-12 shadow-sm hover:shadow-2xl hover:border-primary/45 transition-all duration-300 relative overflow-hidden grid grid-cols-1 lg:grid-cols-3 gap-8 hover:-translate-y-1"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-3xl" />
                
                {/* Heading Block */}
                <div className="lg:col-span-1 space-y-4">
                  <div className={`p-4 w-14 h-14 rounded-2xl flex items-center justify-center ${service.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-foreground leading-tight">
                    {service.title}
                  </h2>
                  <div>
                    <span className="inline-block bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs px-3 py-1 rounded-full border border-slate-200/50 dark:border-slate-700">
                      {service.badge}
                    </span>
                  </div>
                </div>

                {/* Description & List Block */}
                <div className="lg:col-span-2 space-y-6">
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                    {service.points.map((point, pIdx) => (
                      <div key={pIdx} className="flex gap-2.5 items-start text-xs sm:text-sm font-medium text-foreground">
                        <FileCheck className="h-4.5 w-4.5 text-secondary flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Advisory CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-gradient-to-r from-primary to-blue-900 text-white rounded-3xl p-10 sm:p-12 text-center space-y-6 shadow-xl border border-primary/20">
          <HeartHandshake className="h-10 w-10 text-secondary mx-auto" />
          <h2 className="text-2xl sm:text-3xl font-extrabold">Ready to Consult an Academic Advisor?</h2>
          <p className="text-slate-200/90 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Every journey begins with a conversation. Let our certified counselors review your targets, credentials, and constraints completely free of charge.
          </p>
          <div className="pt-2">
            <Link
              href="/signup"
              className="inline-block bg-secondary text-secondary-foreground font-extrabold text-sm px-8 py-3.5 rounded-full hover:bg-opacity-95 active:scale-95 transition-all shadow-md"
            >
              Request Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
