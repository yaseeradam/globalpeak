"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram, Linkedin, Sparkles } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="text-slate-300 border-t border-primary/20" style={{ background: "#0b251c" }}>
      {/* Newsletter Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-1">
            <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-secondary animate-pulse" />
              Keep up with Opportunities
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Subscribe to get notified about scholarship openings, university fairs, and intake deadlines.
            </p>
          </div>
          <div className="lg:col-span-2">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-secondary flex-grow transition-colors"
                style={{ background: "#081d16", border: "1px solid rgba(255, 255, 255, 0.15)" }}
              />
              <button
                type="submit"
                className="bg-secondary text-secondary-foreground font-bold text-sm px-6 py-3 rounded-xl hover:bg-secondary/90 transition-all flex items-center justify-center gap-2 hover:scale-102 active:scale-98"
              >
                {subscribed ? (
                  "Subscribed!"
                ) : (
                  <>
                    Subscribe <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand block */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div>
                <img
                  src="/apple-touch-icon.png"
                  alt="Global Peak Logo"
                  className="h-10 w-10 rounded-xl shadow-md object-contain"
                />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                GLOBAL<span className="text-secondary font-black">.</span>PEAK
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Where Dreams Meet Destinations. We are your premium, trusted partner for global education counseling, university enrollment, and visa support.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-secondary text-slate-400 transition-colors p-2 rounded-lg hover:-translate-y-1 duration-200" style={{ background: "#081d16" }}>
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="hover:text-secondary text-slate-400 transition-colors p-2 rounded-lg hover:-translate-y-1 duration-200" style={{ background: "#081d16" }}>
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="hover:text-secondary text-slate-400 transition-colors p-2 rounded-lg hover:-translate-y-1 duration-200" style={{ background: "#081d16" }}>
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="hover:text-secondary text-slate-400 transition-colors p-2 rounded-lg hover:-translate-y-1 duration-200" style={{ background: "#081d16" }}>
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white text-base mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-[2px] after:bg-secondary">
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link href="/universities" className="hover:text-secondary hover:underline transition-all">
                  Universities Registry
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-secondary hover:underline transition-all">
                  Degree Courses
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-secondary hover:underline transition-all">
                  Our Consultancy Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-secondary hover:underline transition-all">
                  About the Agency
                </Link>
              </li>
            </ul>
          </div>

          {/* Study Countries */}
          <div>
            <h4 className="font-bold text-white text-base mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-[2px] after:bg-secondary">
              Top Destinations
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link href="/universities?country=India" className="hover:text-secondary hover:underline transition-all">
                  Study in India
                </Link>
              </li>
              <li>
                <Link href="/universities?country=Turkey" className="hover:text-secondary hover:underline transition-all">
                  Study in Türkiye (Turkey)
                </Link>
              </li>
              <li>
                <Link href="/universities?country=Malaysia" className="hover:text-secondary hover:underline transition-all">
                  Study in Malaysia
                </Link>
              </li>
              <li>
                <Link href="/universities?country=Egypt" className="hover:text-secondary hover:underline transition-all">
                  Study in Egypt
                </Link>
              </li>
              <li>
                <Link href="/universities" className="hover:text-secondary hover:underline transition-all">
                  Study in China & others
                </Link>
              </li>
            </ul>
          </div>
 
          {/* Contact Details */}
          <div>
            <h4 className="font-bold text-white text-base mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-[2px] after:bg-secondary">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 items-start">
                <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-slate-400">
                  Birnin Kebbi, Kebbi State, Nigeria
                </span>
              </li>
              <li className="flex gap-3 items-start">
                <Phone className="h-4 w-4 text-secondary flex-shrink-0 mt-1" />
                <span className="text-slate-400 font-semibold leading-relaxed">
                  +234 901 796 2680<br />
                  +91 95583 32849
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="h-4 w-4 text-secondary" />
                <span className="text-slate-400">support.globalpeak@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
 
        {/* Footer Bottom */}
        <div className="mt-16 pt-8 border-t border-slate-800 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
            <p>© 2026 Global Peak Consultancy Ltd. All rights reserved.</p>
            <span className="hidden sm:inline text-slate-700">|</span>
            <p className="text-slate-400">
              Made by <span className="font-bold text-white">FrontalMinds</span> — If you&apos;d like to own a website, call{" "}
              <a href="tel:08104827838" className="font-bold text-secondary hover:underline">
                08104827838
              </a>
            </p>
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-secondary">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-secondary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
