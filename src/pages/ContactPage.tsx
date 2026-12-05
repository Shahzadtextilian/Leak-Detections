import React from 'react';
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Navigation,
  CheckCircle2,
  AlertTriangle,
  Droplets,
  Flame,
  Facebook,
  ArrowRight,
  ClipboardCheck
} from 'lucide-react';
import { Page } from '../types';
import { BUSINESS_INFO } from '../data/content';
import { LocationMap } from '../components/LocationMap';
import { APP_IMAGES } from '../data/images';

interface ContactPageProps {
  onNavigate: (page: Page) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-sky-50 via-blue-50/50 to-white border-b border-slate-200 text-slate-900 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span className="text-slate-900 font-medium">Contact Us</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full border border-blue-200 inline-block">
              Serving All of San Diego, CA
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              Contact &amp; 24/7 San Diego Emergency Dispatch
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Have an urgent water, slab, or gas leak anywhere in San Diego? From our central hub at 3431 43rd St, our qualified contractor network dispatches certified technicians across Downtown, La Jolla, Clairemont, Mira Mesa, Rancho Bernardo, College Area, and South Bay.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact & Hotline */}
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Business &amp; Dispatch Desk Details
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">Physical Address:</h3>
                    <p className="text-sm text-slate-700 font-semibold">{BUSINESS_INFO.fullAddress}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Located in City Heights, between University Ave &amp; Wightman St (San Diego, CA 92105)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-1">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">24/7 Telephone Hotline:</h3>
                    <a
                      href={BUSINESS_INFO.telLink}
                      className="text-lg font-extrabold text-blue-600 hover:text-blue-700 block"
                    >
                      {BUSINESS_INFO.phoneFormatted}
                    </a>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Direct 24/7 emergency dispatch line for water &amp; gas leaks
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-1">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">Hours of Dispatch:</h3>
                    <p className="text-sm text-slate-700 font-medium">Open 24 Hours / 7 Days a Week</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Round-the-clock weekend, holiday, and overnight contractor routing
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-1">
                    <Facebook className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">Official Facebook Page:</h3>
                    <a
                      href={BUSINESS_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline inline-flex items-center gap-1.5"
                    >
                      <span>Follow Leak Detection, San Diego on Facebook</span>
                    </a>
                    <p className="text-xs text-slate-500 mt-0.5">
                      San Diego leak prevention tips &amp; community updates
                    </p>
                  </div>
                </div>
              </div>

              {/* Call Action Box */}
              <div className="p-4 bg-sky-50 border border-sky-200 text-slate-900 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>Technicians Active Across San Diego</span>
                </div>
                <a
                  href={BUSINESS_INFO.telLink}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 active:scale-98 text-white font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call 24/7 Dispatch: {BUSINESS_INFO.phoneFormatted}</span>
                </a>
              </div>
            </div>

            {/* Professional Dispatch & Inspection Photo Card */}
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-50">
              <div className="relative h-44 overflow-hidden">
                <img
                  src={APP_IMAGES.plumberInspection}
                  alt="Licensed plumbing technician on site for leak inspection in City Heights"
                  width={400}
                  height={180}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-2 left-2 bg-white/95 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 shadow-xs">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>CSLB Licensed Specialists</span>
                </span>
              </div>
              <div className="p-4 text-xs text-slate-600 space-y-1">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  Fast San Diego Diagnostic Dispatch
                </div>
                <p className="leading-relaxed">
                  Our San Diego coordination desk routes incoming calls directly to certified local leak locators equipped with acoustic microphones, thermal FLIR cameras, and combustible gas sensors.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Map & Area Details */}
          <div className="lg:col-span-6 space-y-8">
            {/* Embedded Live Google Map Card */}
            <LocationMap height="h-96 sm:h-[420px]" />

            {/* Local Navigation Details Card */}
            <div className="bg-white text-slate-900 rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-base text-slate-900">
                  <Navigation className="w-5 h-5 text-blue-600" />
                  <span>San Diego Citywide Dispatch Coverage</span>
                </div>
                <span className="text-[11px] bg-blue-50 text-blue-700 font-semibold px-2.5 py-1 rounded-md border border-blue-200">
                  All San Diego ZIPs
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs space-y-3">
                <p className="text-slate-600 leading-relaxed">
                  Our central San Diego coordination center is based at <strong className="text-slate-900">3431 43rd St, San Diego, CA 92105</strong>, directly linked to the Interstate 15, Interstate 805, and I-8 freeway corridors. This central position enables partner plumbing contractors to reach Downtown, La Jolla, Coastal Beaches, Mission Valley, North City, and South Bay within minutes.
                </p>
                <div className="pt-2 border-t border-slate-200 grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                  <div>• Downtown &amp; Uptown (5–10 mins)</div>
                  <div>• Mission Valley &amp; I-8 (6 mins)</div>
                  <div>• La Jolla &amp; Coastal (15–20 mins)</div>
                  <div>• North City &amp; I-15 (15–25 mins)</div>
                </div>
              </div>
            </div>

            {/* Emergency Protocols Guide Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span>Emergency Action Protocol</span>
              </h3>
              <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-950">
                  <strong>Suspected Gas Leak:</strong> Evacuate occupants immediately. Do not touch electrical switches or appliances. Call SDG&amp;E at 1-800-411-7343 or dial 911 from a safe distance outside.
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-950">
                  <strong>Active Slab Water Leak:</strong> Locate your home's main water shutoff valve (usually at the front hose bib or curb box) and turn clockwise to stop flow until technician arrival.
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
                <a
                  href="/water-leak/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('water-leak');
                  }}
                  className="text-blue-600 hover:underline font-semibold"
                >
                  &rarr; Water Leak Diagnostics
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href="/gas-leak/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('gas-leak');
                  }}
                  className="text-amber-700 hover:underline font-semibold"
                >
                  &rarr; Gas Line Testing
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href="/underground-slab-leak-detection/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('underground-slab-leak-detection');
                  }}
                  className="text-blue-700 hover:underline font-semibold"
                >
                  &rarr; Slab Leak Guide
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href="/hidden-water-leak-signs-city-heights/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('hidden-water-leak-signs-city-heights');
                  }}
                  className="text-cyan-700 hover:underline font-semibold"
                >
                  &rarr; 10-Minute Meter Check
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Call Leak Dispatch Checklist */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full border border-blue-200">
                <ClipboardCheck className="w-3.5 h-3.5" /> Faster Phone Routing
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Pre-Call Leak Dispatch Checklist
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Have these four details ready when calling <strong>{BUSINESS_INFO.phoneFormatted}</strong> so our San Diego coordinator can match your property with a contractor carrying the right acoustic, thermal, or gas testing equipment on the first trip.
              </p>
            </div>
            <a
              href={BUSINESS_INFO.telLink}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs shrink-0 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Dispatch Now</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 shadow-xs">
              <div className="text-xs font-extrabold text-blue-700 uppercase tracking-wider">1. ZIP &amp; Home Type</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Share your San Diego neighborhood or ZIP code and whether your home sits on a concrete slab, raised crawlspace foundation, or multi-unit lot.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 shadow-xs">
              <div className="text-xs font-extrabold text-blue-700 uppercase tracking-wider">2. Curb Meter Status</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                With all faucets off, note whether the curb water meter dial is still spinning. See our{' '}
                <a
                  href="/hidden-water-leak-signs-city-heights/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('hidden-water-leak-signs-city-heights');
                  }}
                  className="text-blue-700 font-semibold hover:underline"
                >
                  10-minute meter check guide
                </a>.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 shadow-xs">
              <div className="text-xs font-extrabold text-blue-700 uppercase tracking-wider">3. Suspected Leak Zone</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mention warm floor tiles, ceiling dampness, wet yard grass, high water bills, or sulfur odors / SDG&amp;E Red Tag notices so the right specialist is assigned.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 shadow-xs">
              <div className="text-xs font-extrabold text-blue-700 uppercase tracking-wider">4. Valve &amp; Utility Access</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Note if you have already closed the main water valve, whether your curb box or crawlspace is accessible, and whether utility shutoffs are active.
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <a
              href="/water-leak/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('water-leak');
              }}
              className="inline-flex items-center gap-1 font-bold text-blue-700 hover:underline"
            >
              <span>Explore Water &amp; Slab Leak Detection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/gas-leak/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('gas-leak');
              }}
              className="inline-flex items-center gap-1 font-bold text-amber-700 hover:underline"
            >
              <span>Review Gas Leak &amp; SDG&amp;E Red-Tag Protocols</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/disclaimer/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('disclaimer');
              }}
              className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:underline"
            >
              <span>Read Referral Network Disclaimer</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
