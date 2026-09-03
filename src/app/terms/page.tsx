import React from "react";
import Link from "next/link";
import { FileText, CheckCircle2, AlertCircle, HelpCircle, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Service | Global Peak Consultancy Ltd",
  description: "Terms and conditions governing the use of Global Peak Consultancy education and admission services.",
};

export default function TermsPage() {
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
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Terms of Service
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Effective date: September 2026 · Global Peak Consultancy Ltd
              </p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none text-sm text-slate-600 space-y-6 leading-relaxed">
            <p>
              Welcome to <strong>Global Peak Consultancy Ltd</strong>. By accessing our website, portal, or engaging our educational advisory services, you agree to comply with and be bound by the following terms and conditions.
            </p>

            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 pt-4">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" /> Scope of Services
            </h2>
            <p>
              Global Peak Consultancy provides educational counseling, university admissions processing, scholarship guidance, document evaluation, and student visa application support. Admission offers and visa approvals are subject to final determination by partner institutions and diplomatic missions.
            </p>

            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 pt-4">
              <AlertCircle className="h-5 w-5 text-emerald-600" /> Student Responsibilities
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Provide accurate, truthful, and authentic academic records and personal documentation.</li>
              <li>Comply with university submission deadlines, interview appointments, and fee schedules.</li>
              <li>Maintain valid passports and fulfill financial eligibility requirements specified by embassy immigration authorities.</li>
            </ul>

            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 pt-4">
              <HelpCircle className="h-5 w-5 text-emerald-600" /> Code of Ethics & Transparency
            </h2>
            <p>
              We operate strictly under ethical education consultancy standards. We do not guarantee admission or visa issuance where candidate documentation fails institutional or legal requirements, but we commit to transparent, dedicated support throughout the application lifecycle.
            </p>

            <h2 className="text-lg font-bold text-slate-900 pt-4">Questions & Service Inquiries</h2>
            <p>
              For inquiries regarding these Terms of Service, please reach out to our legal and support team at{" "}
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
