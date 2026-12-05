import React, { useState } from 'react';
import {
  Droplets,
  Phone,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity,
  Waves,
  Maximize2,
  Clock,
  HelpCircle,
  ChevronDown,
  ShieldAlert,
  MapPin
} from 'lucide-react';
import { Page } from '../types';
import { BUSINESS_INFO } from '../data/content';
import { APP_IMAGES } from '../data/images';

interface WaterLeakPageProps {
  onNavigate: (page: Page) => void;
}

export const WaterLeakPage: React.FC<WaterLeakPageProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const waterFaqs = [
    {
      q: 'What are the main causes of water slab leaks in San Diego?',
      a: 'Many San Diego residences—from coastal cottages in La Jolla and Point Loma to post-war homes in Clairemont, Mira Mesa, University Heights, City Heights, and Allied Gardens—feature copper plumbing laid directly beneath concrete slabs. Soil movement, high municipal water pressure, and thermal expansion cause copper pinhole pitting and foundation water leaks.'
    },
    {
      q: 'How do technicians pinpoint a water leak without breaking my tile or hardwood?',
      a: 'Contractors matched through our network deploy electro-acoustic ground microphones that amplify the distinct sound frequency of pressurized water escaping pipes, paired with FLIR thermal imaging cameras and inert tracer gas to trace temperature differentials and pinpoint leaks within inches.'
    },
    {
      q: 'How can I tell if my leak is under the slab vs. a running toilet or irrigation valve?',
      a: 'First shut off all indoor faucets and irrigation zones, then check your City of San Diego curb water meter for 10 to 15 minutes. If the flow dial still moves, shut off the house main shutoff valve to separate an exterior yard/irrigation leak from an interior or sub-slab leak, and perform a toilet tank food-coloring test.'
    },
    {
      q: 'What repair options will the matched contractor offer for a slab leak?',
      a: 'Depending on pipe age and accessibility, licensed contractors typically present three options: 1) Direct spot repair through a small localized concrete opening, 2) Overhead PEX rerouting through walls or attic spaces to bypass the slab line permanently, or 3) Epoxy pipe lining where structurally appropriate.'
    },
    {
      q: 'Can I qualify for a City of San Diego water bill adjustment after a concealed leak?',
      a: 'The City of San Diego Public Utilities Department accepts Leak Adjustment Requests for concealed non-irrigation pipe leaks within 120 days of the first high bill. Irrigation, pool, and toilet leaks do not qualify, and a licensed plumber’s repair invoice or documented receipt is required.'
    },
    {
      q: 'What affects the cost of water and slab leak detection in San Diego?',
      a: 'Diagnostic fees depend on whether the line is exposed or buried under concrete, pavers, or landscaping, how many supply zones must be pressure-isolated, and whether tracer gas is needed alongside acoustic and thermal scanning. Your matched contractor provides an upfront scope before testing.'
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-sky-50 via-blue-50/70 to-white border-b border-sky-200/80 text-slate-900 py-12 lg:py-16">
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
            <span className="text-slate-700 font-medium">Services</span>
            <span>/</span>
            <span className="text-blue-700 font-semibold">Water Leak Detection</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/80 border border-blue-200 text-xs font-semibold text-blue-800">
                <Droplets className="w-3.5 h-3.5 text-blue-600" />
                <span>San Diego Specialist Contractor Network</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Non-Invasive <span className="text-blue-700">Water Leak Detection</span> &amp; Slab Leak Locating in San Diego, CA
              </h1>

              <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
                Pinpoint pressurized water leaks hidden deep under concrete foundation slabs, behind finished drywall, or along underground yard supply lines. Serving residential properties, coastal homes, and commercial buildings across the entire City of San Diego.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.telLink}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 shadow-md"
                  id="water-call-top"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call 24/7 Water Dispatch: {BUSINESS_INFO.phoneFormatted}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white border border-slate-200 shadow-sm rounded-2xl p-5 text-xs space-y-3 overflow-hidden">
              <div className="relative rounded-xl overflow-hidden mb-3 border border-slate-200">
                <img
                  src={APP_IMAGES.heroWaterLeak}
                  alt="Acoustic ground sensor detecting slab water leak"
                  width={400}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-40 object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-2 left-2 bg-white/95 text-blue-700 border border-blue-200 text-[10px] font-semibold px-2 py-0.5 rounded shadow-xs">
                  Acoustic Slab Leak Testing
                </span>
              </div>
              <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Fast Diagnostic Match Promise</span>
              </div>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  <span>Pinpoint accuracy within inches</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  <span>Ultrasonic acoustic sound amplification</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  <span>FLIR infrared thermal mapping</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  <span>Prevents unnecessary demolition costs</span>
                </li>
              </ul>
              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                Central San Diego Hub: 3431 43rd St, San Diego, CA 92105
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Types of Water Leaks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-12">
            {/* Overview */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
                Types of Water Leaks Located Across San Diego Properties
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Hidden water leaks waste thousands of gallons per month and inflict catastrophic structural damage before water ever surfaces. The independent contractors in our qualified network specialize in diagnosing residential and commercial plumbing systems across all City of San Diego neighborhoods—from La Jolla, Pacific Beach, and Downtown to Clairemont, Mira Mesa, Rancho Bernardo, and City Heights.
              </p>
              <p className="text-xs text-slate-500 leading-relaxed mb-6 bg-blue-50/60 p-3.5 rounded-xl border border-blue-100">
                <strong>Helpful homeowner guides:</strong> Run a quick{' '}
                <a
                  href="/hidden-water-leak-signs-city-heights/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('hidden-water-leak-signs-city-heights');
                  }}
                  className="text-blue-700 font-bold underline hover:text-blue-900"
                >
                  10-minute curb meter leak check
                </a>
                , read our{' '}
                <a
                  href="/underground-slab-leak-detection/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('underground-slab-leak-detection');
                  }}
                  className="text-blue-700 font-bold underline hover:text-blue-900"
                >
                  Sub-Slab &amp; Underground Leak Detection Deep Dive
                </a>
                , or visit{' '}
                <a
                  href="/gas-leak/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('gas-leak');
                  }}
                  className="text-amber-700 font-bold underline hover:text-amber-900"
                >
                  Emergency Gas Leak Detection Services
                </a>{' '}
                if you smell odor or suspect a gas line hazard.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-3">
                    <Waves className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mb-1">Concrete Slab Leaks</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Hot or cold water supply copper pipes encased underneath concrete footings. Pinhole leaks cause warm floor tiles, buckled floorboards, and foundation cracking.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-3">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mb-1">Underground Yard Main Line</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Main water supply lines extending from the City of San Diego street meter to your home shut-off valve. Contractors locate leaks under driveways and lawns.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-3">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mb-1">Interior Wall Cavity Leaks</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Pressurized pipe fittings behind shower valves, toilet supply lines, and kitchen sinks causing silent drywall mold growth and structural timber rot.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-3">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mb-1">Irrigation & Backflow Leaks</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Solenoid valve failures, cracked PVC sprinkler manifolds, and underground lateral pipe breaks causing low sprinkler pressure and swampy soil.
                  </p>
                </div>
              </div>
            </div>

            {/* Diagnostic Technology */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-600" />
                Cutting-Edge Detection Technology Deployed
              </h3>

              {/* Equipment Visual Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                  <img
                    src={APP_IMAGES.heroWaterLeak}
                    alt="Technician operating acoustic leak locator on concrete floor"
                    width={350}
                    height={150}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3">
                    <div className="font-bold text-xs text-slate-900">Acoustic Listening Probes</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Captures underground pressurized hiss</div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                  <img
                    src={APP_IMAGES.thermalImaging}
                    alt="FLIR thermal camera detecting cold and hot water spread in wall"
                    width={350}
                    height={150}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3">
                    <div className="font-bold text-xs text-slate-900">FLIR Infrared Scanners</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Visualizes sub-surface moisture gradients</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="p-1 rounded-md bg-blue-100 text-blue-700 font-bold shrink-0 mt-0.5">01</div>
                  <div>
                    <strong className="text-slate-900">Zone Isolation &amp; Static Pressure Decay:</strong> Contractors isolate cold domestic, hot water heater, and yard irrigation valves to pinpoint which branch is losing pressure before any scanning starts.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-1 rounded-md bg-blue-100 text-blue-700 font-bold shrink-0 mt-0.5">02</div>
                  <div>
                    <strong className="text-slate-900">Electro-Acoustic Ground Microphones:</strong> Amplifies the precise high-frequency sound of pressurized water escaping micro-fissures under concrete slabs, tile, and compacted soil.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-1 rounded-md bg-blue-100 text-blue-700 font-bold shrink-0 mt-0.5">03</div>
                  <div>
                    <strong className="text-slate-900">High-Definition Thermal Imaging (FLIR):</strong> Maps surface temperature gradients across slabs and behind drywall to trace hot-water paths and moisture plumes without exploratory holes.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-1 rounded-md bg-blue-100 text-blue-700 font-bold shrink-0 mt-0.5">04</div>
                  <div>
                    <strong className="text-slate-900">Helium / Nitrogen Tracer Gas Locating:</strong> For deep yard main lines or quiet low-pressure seepage, non-toxic tracer gas rises through soil or concrete directly above the breach for exact marking.
                  </div>
                </div>
              </div>
            </div>

            {/* San Diego Repair Options & Utility Documentation */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  From Pinpoint Locating to Targeted Repair &amp; Utility Documentation
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  San Diego housing eras require tailored solutions—from 1920s–1950s raised-foundation galvanized piping in City Heights, University Heights, North Park, and Mission Hills to post-war copper-in-slab tracts in Clairemont, Kearny Mesa, Sorrento Valley, Mission Valley, Pacific Beach, and National City. Once the leak is marked, matched CSLB C-36 contractors review the cleanest repair route:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="font-bold text-slate-900 text-sm">1. Targeted Spot Repair</div>
                  <p className="text-slate-600 leading-relaxed">
                    Opens a small surgical floor section directly over the marked pinhole to replace the damaged copper segment—best when surrounding piping is still sound.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="font-bold text-slate-900 text-sm">2. Overhead PEX Reroute</div>
                  <p className="text-slate-600 leading-relaxed">
                    Bypasses failing under-slab copper by routing flexible Type-A PEX cleanly through walls or attic spaces, preventing future slab leaks along that line.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="font-bold text-slate-900 text-sm">3. PUD Bill Adjustment Support</div>
                  <p className="text-slate-600 leading-relaxed">
                    Request an itemized invoice from your licensed plumber—City of San Diego Public Utilities reviews concealed-leak credit claims filed within 120 days of the first high bill.
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-600">
                Comparing repair options? Read our{' '}
                <a
                  href="/leak-detection-and-repair-guide/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('leak-detection-and-repair-guide');
                  }}
                  className="text-blue-700 font-bold underline hover:text-blue-900"
                >
                  Complete San Diego Leak Detection &amp; Repair Guide
                </a>{' '}
                for full details on spot repairs, PEX bypasses, and property protection.
              </p>
            </div>

            {/* FAQs */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">
                Water Leak Detection Questions
              </h3>
              <div className="space-y-3">
                {waterFaqs.map((item, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-sm text-slate-900 hover:bg-slate-50"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {openFaq === idx && (
                      <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 bg-slate-50/50 border-t border-slate-100 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Emergency Dispatch */}
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-28 space-y-6">
              <div className="bg-gradient-to-br from-sky-50 to-white text-slate-900 rounded-2xl p-6 border border-sky-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-blue-700">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>24/7 Water Leak Priority Dispatch</span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Need Immediate Water Leak Help?
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Connect directly with on-call licensed leak detection specialists serving all San Diego ZIP codes equipped with acoustic listening probes and thermal imaging cameras.
                </p>
                <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Average Response:</span>
                    <strong className="text-emerald-700">45-90 Minutes</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Dispatch Hub:</span>
                    <strong className="text-slate-900">3431 43rd St, San Diego</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Diagnostic Tools:</span>
                    <strong className="text-blue-700">FLIR &amp; Acoustic</strong>
                  </div>
                </div>
                <a
                  href={BUSINESS_INFO.telLink}
                  className="block w-full py-3.5 bg-red-600 hover:bg-red-700 active:scale-98 text-white font-extrabold text-center rounded-xl shadow-md transition-all"
                  id="water-sidebar-call"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4 animate-pulse" />
                    <span>Call: {BUSINESS_INFO.phoneFormatted}</span>
                  </div>
                </a>

                <a
                  href="/contact/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="block w-full py-2.5 px-4 bg-white hover:bg-slate-50 text-blue-700 border border-blue-200 font-semibold text-center rounded-xl text-xs transition-colors"
                  id="water-sidebar-contact"
                >
                  24/7 Dispatch Desk &amp; Pre-Call Checklist &rarr;
                </a>
              </div>

              {/* Related Local Links Card */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
                <h3 className="font-bold text-sm text-slate-900">
                  Related Services &amp; Resources
                </h3>
                <ul className="space-y-2 text-xs text-slate-600">
                  <li>
                    <a
                      href="/gas-leak/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('gas-leak');
                      }}
                      className="text-blue-600 hover:underline flex items-center gap-1.5"
                    >
                      <ArrowRight className="w-3 h-3 text-amber-500" />
                      Emergency Gas Leak Detection
                    </a>
                  </li>
                  <li>
                    <a
                      href="/underground-slab-leak-detection/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('underground-slab-leak-detection');
                      }}
                      className="text-blue-600 hover:underline flex items-center gap-1.5"
                    >
                      <ArrowRight className="w-3 h-3 text-cyan-500" />
                      Sub-Slab &amp; Underground Leak Guide
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hidden-water-leak-signs-city-heights/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('hidden-water-leak-signs-city-heights');
                      }}
                      className="text-blue-600 hover:underline flex items-center gap-1.5"
                    >
                      <ArrowRight className="w-3 h-3 text-sky-500" />
                      10-Minute Water Meter Leak Check
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('about');
                      }}
                      className="text-blue-600 hover:underline flex items-center gap-1.5"
                    >
                      <ArrowRight className="w-3 h-3 text-blue-500" />
                      About Our Contractor Network
                    </a>
                  </li>
                  <li>
                    <a
                      href="/contact/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('contact');
                      }}
                      className="text-blue-600 hover:underline flex items-center gap-1.5"
                    >
                      <ArrowRight className="w-3 h-3 text-emerald-500" />
                      San Diego Dispatch Office
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
