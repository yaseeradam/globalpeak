import React from "react";
import Link from "next/link";
import { Shield, Lock, Eye, FileText, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Global Peak Consultancy Ltd",
  description: "Read how Global Peak Consultancy protects your personal information and student application data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800 mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-8 sm:p-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-emerald-100/60 text-emerald-700 rounded-xl">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Privacy Policy
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Last updated: September 2026 · Global Peak Consultancy Ltd
              </p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none text-sm text-slate-600 space-y-6 leading-relaxed">
            <p>
              At <strong>Global Peak Consultancy Ltd</strong>, we are committed to protecting your privacy and ensuring the security of your personal and academic information. This Privacy Policy explains how we collect, use, and safeguard your information when you access our portal and consultancy services.
            </p>

            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 pt-4">
              <Eye className="h-5 w-5 text-emerald-600" /> Information We Collect
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Personal Identity Data:</strong> Full name, email address, phone number, and passport details provided during application assessment.</li>
              <li><strong>Academic Credentials:</strong> Educational transcripts, certificates, SOPs, and resume documents submitted for university admissions.</li>
              <li><strong>Technical Logs:</strong> IP address, browser information, and session data collected strictly for account security and service operation.</li>
            </ul>

            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 pt-4">
              <Lock className="h-5 w-5 text-emerald-600" /> How We Use Your Data
            </h2>
            <p>
              Your personal data is used solely to facilitate your university admissions, process scholarship applications, provide visa guidance, and communicate status updates regarding your enrollment process. We do not sell or monetize your personal data to third parties.
            </p>

            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 pt-4">
              <FileText className="h-5 w-5 text-emerald-600" /> Data Sharing & Third Parties
            </h2>
            <p>
              We share application documents only with partner universities, international admission boards, and relevant embassy officials as strictly required to complete your admission and student visa processing.
            </p>

            <h2 className="text-lg font-bold text-slate-900 pt-4">Contact Our Privacy Team</h2>
            <p>
              If you have any questions or requests regarding your personal data rights, please contact us at{" "}
              <a href="mailto:support.globalpeak@gmail.com" className="text-emerald-700 font-semibold underline">
                support.globalpeak@gmail.com
              </a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
