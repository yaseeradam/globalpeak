"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, Menu, X, Sparkles, Globe, User, LogOut } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<any>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Ensure dark mode is disabled and storage is cleaned up
    document.documentElement.classList.remove("dark");
    try {
      localStorage.removeItem("theme");
    } catch (e) {}

    // Scroll listener
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (data.success) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Failed to load user session", err);
      }
    };
    fetchSession();
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      window.location.reload();
    } catch (err) {
      console.error("Logout failed", err);
    }
  };




  const navLinks = [
    { name: "Universities", href: "/universities" },
    { name: "Courses", href: "/courses" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* ── Main navbar ── */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "glass shadow-md border-b border-slate-200/50 py-3"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="group-hover:scale-105 transition-transform duration-300">
                  <img
                    src="/apple-touch-icon.png"
                    alt="Global Peak Logo"
                    className="h-10 w-10 rounded-xl shadow-md object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className={`text-lg font-extrabold tracking-tight sm:text-xl transition-colors duration-300 ${scrolled ? "text-foreground" : "text-white"}`}>
                    GLOBAL<span className="text-secondary font-black">.</span>PEAK
                  </span>
                  <span className={`text-[9px] uppercase tracking-widest font-semibold -mt-1 transition-colors duration-300 ${scrolled ? "text-muted-foreground" : "text-white/60"}`}>
                    Education Consultancy
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <div className="flex space-x-6">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`relative text-sm font-medium transition-colors duration-200 pb-0.5
                        after:absolute after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-secondary after:transition-all after:duration-300
                        ${
                          isActive
                            ? scrolled
                              ? "text-emerald-700 font-bold after:w-full"
                              : "text-white font-bold after:w-full"
                            : scrolled
                            ? "text-slate-600 hover:text-emerald-700 after:w-0 hover:after:w-full"
                            : "text-white/80 hover:text-white after:w-0 hover:after:w-full"
                        }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>

              <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800" />

              {/* Theme Toggle & CTA */}
              <div className="flex items-center gap-4">
                {user ? (
                  <div className="flex items-center gap-3">
                    <Link
                      href={user.role === "admin" || user.role === "counselor" ? "/admin" : "/dashboard"}
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg border flex items-center gap-1.5 transition-colors ${
                        scrolled
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
                          : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                      }`}
                    >
                      <User className="h-3.5 w-3.5" />
                      {user.role === "admin" ? "Admin Portal" : user.role === "counselor" ? "Agent Portal" : "Dashboard"}
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="p-2 text-muted-foreground hover:text-red-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Log Out"
                    >
                      <LogOut className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className={`text-sm font-semibold transition-colors px-3 py-2 rounded-lg hover:bg-white/10 ${scrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"}`}
                  >
                    Login
                  </Link>
                )}

                <Link
                  href="/search"
                  className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-bold shadow-md hover:bg-opacity-90 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  Apply Now
                </Link>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center gap-3 md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none transition-colors"
                aria-label="Open main menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <div className="md:hidden glass border-b border-slate-200 dark:border-slate-800 animate-in slide-in-from-top-4 duration-300">
            <div className="px-4 pt-3 pb-4 space-y-2 flex flex-col">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-foreground"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="border-t border-slate-200 dark:border-slate-800 my-2 pt-2" />
              {user ? (
                <>
                  <div className="flex justify-between items-center px-3 py-2 text-base font-semibold text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <User className="h-4 w-4" />
                      Hi, {user.name.split(" ")[0]}
                    </span>
                    <span className="text-xs px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded uppercase font-bold text-foreground">
                      {user.role}
                    </span>
                  </div>
                  <Link
                    href={user.role === "admin" || user.role === "counselor" ? "/admin" : "/dashboard"}
                    onClick={() => setIsOpen(false)}
                    className="block text-center py-2.5 text-base font-semibold text-emerald-700 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors"
                  >
                    Go to {user.role === "admin" ? "Admin Portal" : user.role === "counselor" ? "Agent Portal" : "Student Dashboard"}
                  </Link>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      handleLogout();
                    }}
                    className="w-full text-center py-2.5 text-base font-semibold text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="block text-center py-2.5 text-base font-semibold text-muted-foreground hover:text-foreground transition-colors"
                >
                  Login
                </Link>
              )}
              <Link
                href="/signup?type=agent"
                onClick={() => setIsOpen(false)}
                className="block text-center py-2.5 text-base font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                Become an Agent
              </Link>
              <Link
                href="/search"
                onClick={() => setIsOpen(false)}
                className="block text-center bg-primary text-primary-foreground py-3 rounded-full text-base font-bold shadow-md hover:bg-opacity-90 transition-colors"
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
