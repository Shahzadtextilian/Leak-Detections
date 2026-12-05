import React from 'react';
import { ShieldCheck, Lock, Eye, FileText, Phone, MapPin } from 'lucide-react';
import { Page } from '../types';
import { BUSINESS_INFO } from '../data/content';

interface PrivacyPolicyPageProps {
  onNavigate: (page: Page) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-12 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-sky-50 via-slate-50 to-white border-b border-slate-200 text-slate-900 py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="hover:underline hover:text-blue-700"
            >
              Home
            </a>
            <span>/</span>
            <span className="text-slate-900 font-medium">Privacy Policy</span>
          </div>

          <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full border border-blue-200 inline-block">
            California Consumer Privacy Notice (CCPA/CPRA Compliant)
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Last Updated: September 2026 &bull; Leak Detection, San Diego &bull; 3431 43rd St, San Diego, CA 92105
          </p>
        </div>
      </section>

      {/* Main Legal Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 text-sm text-slate-700 leading-relaxed">
          {/* Section 1: Introduction */}
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">1. Introduction & Overview</h2>
            <p>
              This Privacy Policy describes how <strong>Leak Detection, San Diego</strong> ("we", "us", or "our"), located at <strong>3431 43rd St, San Diego, CA 92105</strong>, collects, uses, processes, and shares personal information when you visit our website or call our dispatch telephone number (<strong>(619) 910-9411</strong>) to request water and gas leak detection plumbing services through our qualified contractors network across San Diego, California.
            </p>
          </div>

          {/* Section 2: Lead Generation Role */}
          <div className="bg-amber-50/80 border border-amber-300 p-4 rounded-xl text-xs text-amber-950">
            <h3 className="font-bold text-sm text-amber-900 mb-1">
              2. Explicit Contractor Network & Service Coordination Disclosure
            </h3>
            <p className="leading-relaxed">
              Leak Detection, San Diego operates as a service coordination platform. When you share your name, telephone number, address, zip code, or leak details over the phone or via direct dispatch request, you expressly authorize us to transmit this information to independent third-party licensed plumbing and leak detection contractors in San Diego County to evaluate, quote, and fulfill your service inquiry.
            </p>
          </div>

          {/* Section 3: Information Collected */}
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">3. Information We Collect</h2>
            <p className="mb-3">We collect information directly from you when you interact with our platform:</p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-600">
              <li><strong>Contact Identifiers:</strong> Name, phone number, email address, physical address, and zip code.</li>
              <li><strong>Service Requests:</strong> The nature of the leak (water, gas, slab leak, inspection), urgency level, and submitted notes.</li>
              <li><strong>Technical Data:</strong> IP address, device browser type, referring URL, and session analytics collected via standard web server logs to improve local SEO and site responsiveness.</li>
            </ul>
          </div>

          {/* Section 4: How We Use Information */}
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">4. How We Use Your Information</h2>
            <p className="mb-2">We utilize your personal information strictly for the following purposes:</p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-600">
              <li>To match and dispatch independent licensed contractors capable of servicing your San Diego property.</li>
              <li>To facilitate immediate telephone calls or SMS confirmations regarding your diagnostic request.</li>
              <li>To monitor quality of service, contractor responsiveness, and user satisfaction.</li>
              <li>To comply with California State legal, consumer protection, and regulatory requirements.</li>
            </ul>
          </div>

          {/* Section 5: Telephone & SMS Communications Consent */}
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">5. Telephone & SMS Communication Consent</h2>
            <p>
              By providing your telephone number on this website or calling <strong>(619) 910-9411</strong>, you grant express consent to receive telephone calls, automated dispatch notifications, and SMS/text messages from Leak Detection, San Diego and our matched independent plumbing partners regarding your service inquiry, even if your phone number is registered on any state or federal Do-Not-Call registry. Consent is not a condition of purchase; message and data rates may apply.
            </p>
          </div>

          {/* Section 6: California Consumer Rights (CCPA / CPRA) */}
          <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-2">
            <h2 className="text-base font-bold text-slate-900">6. Notice for California Residents (CCPA / CPRA)</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Under the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA), California residents have specific rights regarding their personal information:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
              <li><strong>Right to Know:</strong> You may request the categories and specific pieces of personal data collected about you over the preceding 12 months.</li>
              <li><strong>Right to Delete:</strong> You may request the deletion of your personal information collected by us, subject to statutory exceptions.</li>
              <li><strong>Right to Opt-Out:</strong> You may opt-out of the sharing or sale of personal data used for lead matching.</li>
              <li><strong>Non-Discrimination:</strong> We will not discriminate against you for exercising any of your CCPA rights.</li>
            </ul>
            <p className="text-xs text-slate-600 pt-2">
              To exercise these rights, please contact our compliance desk at <strong>(619) 910-9411</strong> or via mail at <strong>3431 43rd St, San Diego, CA 92105</strong>.
            </p>
          </div>

          {/* Section 7: Contact Us */}
          <div className="pt-4 border-t border-slate-200 text-xs text-slate-500 space-y-1">
            <p><strong>Privacy Office:</strong> Leak Detection, San Diego</p>
            <p><strong>Address:</strong> 3431 43rd St, San Diego, CA 92105</p>
            <p><strong>Phone:</strong> (619) 910-9411</p>
            <p><strong>Service Territory:</strong> City of San Diego &amp; San Diego County, California</p>
          </div>
        </div>
      </section>
    </div>
  );
};
