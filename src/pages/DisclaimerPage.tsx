import React from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2, Phone, MapPin, ArrowRight } from 'lucide-react';
import { Page } from '../types';
import { BUSINESS_INFO, LEGAL_DISCLAIMER } from '../data/content';

interface DisclaimerPageProps {
  onNavigate: (page: Page) => void;
}

export const DisclaimerPage: React.FC<DisclaimerPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-12 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-amber-50/70 via-slate-50 to-white border-b border-slate-200 text-slate-900 py-12 lg:py-16">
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
            <span className="text-slate-900 font-medium">Legal Disclaimers</span>
          </div>

          <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full border border-amber-200 inline-block">
            Consumer Legal Disclosure
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3">
            Lead Generation &amp; Service Provider Disclaimer
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Important Information Regarding Our Qualified Independent Contractor Network
          </p>
        </div>
      </section>

      {/* Main Disclaimer Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 text-sm text-slate-700 leading-relaxed">
          {/* Highlight Callout */}
          <div className="bg-amber-50 border-2 border-amber-400/80 rounded-xl p-5 text-amber-950 flex items-start gap-4">
            <ShieldAlert className="w-8 h-8 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-base font-bold text-amber-900">
                Summary of Business Operations:
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed">
                <strong>Leak Detection, San Diego delivers plumbing and leak detection services through a qualified network of licensed contractors.</strong> Field plumbing, acoustic diagnostics, and physical repairs are performed by independent third-party licensed contractors across the City of San Diego, CA.
              </p>
            </div>
          </div>

          {/* Section 1: Service Coordination Nature */}
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-2">
              1. Qualified Contractor Network &amp; Services
            </h3>
            <p>
              The purpose of Leak Detection, San Diego (accessible via our website and telephone hotline (619) 910-9411) is to assist property owners across San Diego, CA by connecting them with our network of independent, third-party contractors who perform water leak detection, slab leak testing, gas leak locating, and pipe repairs. When you request service, you are requesting prompt dispatch of an independent qualified contractor.
            </p>
          </div>

          {/* Section 2: Independent Contractor Relationship */}
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-2">
              2. Independent Contractor Relationship
            </h3>
            <p>
              All service providers in our qualified contractor network are independent business entities and are not employees, partners, agents, or joint venturers of Leak Detection, San Diego. We do not supervise, direct, or control the manner, means, or details of the work performed by matched contractors.
            </p>
          </div>

          {/* Section 3: Licensing & Verification */}
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-2">
              3. Verification of Licenses & Insurance
            </h3>
            <p>
              While we require all partner contractors to represent that they hold active California State License Board (CSLB) credentials and commercial general liability insurance, property owners are strongly encouraged to independently verify licensing, bonding, insurance coverage, and warranty terms directly with the contractor before authorizing any work or issuing payments.
            </p>
          </div>

          {/* Section 4: Limitation of Liability */}
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-2">
              4. Limitation of Liability & No Warranty
            </h3>
            <p>
              Leak Detection, San Diego makes no representations, warranties, or guarantees regarding the quotes, quality of workmanship, safety, timeliness, pricing, or results of any services provided by matched contractors. In no event shall Leak Detection, San Diego, its affiliates, officers, or representatives be liable for any direct, indirect, incidental, consequential, or punitive damages arising from contracts, negotiations, property damage, or disputes between you and any third-party service provider.
            </p>
          </div>

          {/* Section 5: Emergency Protocols */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-xs text-red-950 space-y-1">
            <h3 className="font-bold text-red-900 text-sm flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              5. Life-Safety & Gas Emergency Protocols
            </h3>
            <p className="leading-relaxed">
              If you detect strong sulfur / rotten egg odor, hear high-pressure hissing from gas lines, or suspect a life-threatening natural gas leak, you must <strong>immediately evacuate the premises</strong> and contact your local utility provider (SDG&E at 1-800-411-7343) or call 911. Do not use this website or delay evacuation for any non-emergency communication during an active life-safety emergency.
            </p>
          </div>

          {/* Business Sign-off */}
          <div className="pt-6 border-t border-slate-200 text-xs text-slate-500 space-y-1">
            <p><strong>Entity:</strong> Leak Detection, San Diego (Qualified Contractor Network)</p>
            <p><strong>Physical Address:</strong> 3431 43rd St, San Diego, CA 92105</p>
            <p><strong>Dispatch Hotline:</strong> (619) 910-9411</p>
            <p><strong>Service Location:</strong> City of San Diego &amp; San Diego County, California</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="px-5 py-3 bg-slate-100 text-slate-800 border border-slate-200 font-bold rounded-xl text-xs hover:bg-slate-200 transition-colors inline-flex items-center justify-center"
            >
              &larr; Return to Home Page
            </a>
            <a
              href={BUSINESS_INFO.telLink}
              className="px-5 py-3 bg-red-600 text-white font-bold rounded-xl text-xs hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Dispatch Desk: {BUSINESS_INFO.phoneFormatted}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
