import React, { useState } from 'react';
import {
  Flame,
  Phone,
  AlertOctagon,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity,
  HelpCircle,
  ChevronDown,
  Volume2,
  Wind
} from 'lucide-react';
import { Page } from '../types';
import { BUSINESS_INFO } from '../data/content';
import { APP_IMAGES } from '../data/images';

interface GasLeakPageProps {
  onNavigate: (page: Page) => void;
}

export const GasLeakPage: React.FC<GasLeakPageProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const gasFaqs = [
    {
      q: 'What should I do right now if I smell a strong gas odor in my house?',
      a: '1) Do not turn light switches on or off, and do not use phones or lighters inside. 2) Evacuate all people and pets immediately. 3) Leave exterior doors open behind you if safe. 4) Call SDG&E from outside at 1-800-411-7343 or dial 911. 5) Call our 24/7 dispatch line at (619) 910-9411 to match with an independent CSLB-licensed gas repair specialist once emergency responders stabilize the scene.'
    },
    {
      q: 'SDG&E shut off my gas meter and locked it with a red tag. How do I get it restored?',
      a: 'When SDG&E detects a leak or code hazard, they shut off the main meter or individual appliance and attach a Red Tag warning. Because SDG&E does not repair customer-owned piping, California law requires a licensed C-36 plumbing or C-20 HVAC contractor to locate and fix the leak, pass a calibrated pressure test (plus any required City permit inspection), and document repairs before SDG&E returns to unlock and relight the meter.'
    },
    {
      q: 'Can I remove an SDG&E Red Tag or turn the gas valve back on myself?',
      a: 'No. Tampering with a locked SDG&E meter or removing a Red Tag is hazardous and prohibited. Only SDG&E personnel can unlock the meter after certified repairs and pressure-test verification are complete.'
    },
    {
      q: 'What causes gas line leaks in older San Diego properties?',
      a: 'Many older homes across San Diego—from Mission Hills, Point Loma, University Heights, and North Park to City Heights and Pacific Beach—contain vintage black iron pipe with threaded joints that loosen over decades from foundation settlement, coastal corrosion, or seismic tremor, alongside aging brass shutoffs and outdated appliance flex connectors.'
    },
    {
      q: 'Can technicians locate underground gas leaks to backyard BBQs, pool heaters, or ADUs?',
      a: 'Yes. Matched specialists use calibrated soil-probe combustible gas sniffers and zone pressure isolation to pinpoint underground poly or coated-steel yard gas leaks beneath pavers, driveways, or landscaping without tearing up the entire yard.'
    },
    {
      q: 'How do technicians locate invisible indoor gas leaks?',
      a: 'Technicians use electronic combustible gas sniffers capable of detecting methane and propane in parts-per-million (PPM), non-corrosive leak-detection solutions on fittings, and digital manometer pressure decay tests to prove whether the entire house piping holds pressure safely.'
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Gas Danger Notice Top Bar */}
      <div className="bg-red-700 text-white px-4 py-2.5 text-xs font-semibold text-center flex items-center justify-center gap-2">
        <AlertOctagon className="w-4 h-4 shrink-0 animate-bounce" />
        <span>
          Emergency Safety Notice: If you smell strong gas odor right now, evacuate immediately and call 911 or SDG&E at 1-800-411-7343!
        </span>
      </div>

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-amber-50 via-orange-50/60 to-white border-b border-amber-200/80 text-slate-900 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="hover:underline hover:text-amber-700"
            >
              Home
            </a>
            <span>/</span>
            <span className="text-slate-700 font-medium">Services</span>
            <span>/</span>
            <span className="text-amber-700 font-semibold">Gas Leak Detection</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/90 border border-amber-200 text-xs font-semibold text-amber-800">
                <Flame className="w-3.5 h-3.5 text-amber-600" />
                <span>San Diego Gas Safety &amp; Qualified Contractor Network</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Emergency <span className="text-amber-700">Gas Leak Detection</span> &amp; Line Safety in San Diego, CA
              </h1>

              <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
                Connect 24/7 with pre-screened, licensed gas line plumbing specialists across the City of San Diego. Fast electronic sniffing, pressure drop testing, and SDG&amp;E red-tag meter clearance repairs.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.telLink}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 shadow-md"
                  id="gas-call-top"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Emergency Gas Dispatch: {BUSINESS_INFO.phoneFormatted}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white border border-amber-200/80 shadow-sm rounded-2xl p-5 text-xs space-y-3 overflow-hidden">
              <div className="relative rounded-xl overflow-hidden mb-3 border border-slate-200">
                <img
                  src={APP_IMAGES.gasLeakTesting}
                  alt="Electronic combustible gas detector sniffer inspecting gas line valve"
                  width={400}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-40 object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-2 left-2 bg-white/95 text-amber-800 border border-amber-200 text-[10px] font-semibold px-2 py-0.5 rounded shadow-xs">
                  Digital Combustible Gas Sniffing
                </span>
              </div>
              <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                <span>Gas Diagnostic Standards</span>
              </div>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                  <span>Combustible electronic vapor sniffers</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                  <span>Digital manometer pressure decay testing</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                  <span>SDG&amp;E red tag lock removal support</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                  <span>Residential &amp; commercial meter certifications</span>
                </li>
              </ul>
              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                Central San Diego Hub: 3431 43rd St, San Diego, CA 92105
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Emergency Safety Action Protocol */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-6 sm:p-8">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-red-700 flex items-center gap-1.5">
              <AlertOctagon className="w-4 h-4" /> Immediate Life-Safety Protocol
            </span>
            <h2 className="text-2xl font-extrabold text-red-950 mt-1">
              What to Do If You Suspect a Gas Leak
            </h2>
            <p className="text-xs sm:text-sm text-red-800 mt-1">
              Natural gas is extremely flammable. Follow these 5 critical rules immediately:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="bg-white p-4 rounded-xl border border-red-200">
              <div className="w-7 h-7 rounded-full bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center mb-2">
                01
              </div>
              <h3 className="font-bold text-xs text-slate-900 mb-1">Evacuate Immediate Area</h3>
              <p className="text-[11px] text-slate-600">Get every person and pet out of the structure immediately.</p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-red-200">
              <div className="w-7 h-7 rounded-full bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center mb-2">
                02
              </div>
              <h3 className="font-bold text-xs text-slate-900 mb-1">No Light Switches</h3>
              <p className="text-[11px] text-slate-600">Do NOT touch light switches, appliances, or garage door openers.</p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-red-200">
              <div className="w-7 h-7 rounded-full bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center mb-2">
                03
              </div>
              <h3 className="font-bold text-xs text-slate-900 mb-1">No Phones Indoors</h3>
              <p className="text-[11px] text-slate-600">Cell phones can create static sparks. Only use phones outdoors.</p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-red-200">
              <div className="w-7 h-7 rounded-full bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center mb-2">
                04
              </div>
              <h3 className="font-bold text-xs text-slate-900 mb-1">Call SDG&E / 911</h3>
              <p className="text-[11px] text-slate-600">Dial 1-800-411-7343 or 911 from a safe distance outside.</p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-red-200">
              <div className="w-7 h-7 rounded-full bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center mb-2">
                05
              </div>
              <h3 className="font-bold text-xs text-slate-900 mb-1">Dispatch Repair</h3>
              <p className="text-[11px] text-slate-600">Call (619) 910-9411 for licensed contractor repair & certification.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Gas Systems Covered */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
                Complete Gas Line Detection & Inspection Capabilities
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Gas line systems require licensed technical precision. The independent contractors in our San Diego network are certified to test and locate leaks across natural gas and propane infrastructure citywide.
              </p>
              <p className="text-xs text-slate-500 leading-relaxed mb-6 bg-amber-50/60 p-3.5 rounded-xl border border-amber-200/80">
                <strong>Need non-gas leak locating?</strong> Visit our{' '}
                <a
                  href="/water-leak/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('water-leak');
                  }}
                  className="text-blue-600 font-bold underline hover:text-blue-800"
                >
                  Water &amp; Slab Leak Detection Services
                </a>{' '}
                or read our{' '}
                <a
                  href="/leak-detection-and-repair-guide/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('leak-detection-and-repair-guide');
                  }}
                  className="text-cyan-700 font-bold underline hover:text-cyan-900"
                >
                  San Diego Leak Detection &amp; Repair Guide
                </a>{' '}
                for pipe restoration options. Review our{' '}
                <a
                  href="/disclaimer/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('disclaimer');
                  }}
                  className="text-slate-700 font-bold underline hover:text-slate-900"
                >
                  Contractor Network &amp; Safety Disclaimer
                </a>.
              </p>

              {/* Equipment Photo Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                  <img
                    src={APP_IMAGES.gasLeakTesting}
                    alt="Electronic gas sniffer detecting valve leak"
                    width={350}
                    height={150}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3">
                    <div className="font-bold text-xs text-slate-900">Combustible Gas Sniffer Wand</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Detects PPM natural gas and propane levels</div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                  <img
                    src={APP_IMAGES.plumberInspection}
                    alt="Certified plumber inspecting gas line manifold"
                    width={350}
                    height={150}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3">
                    <div className="font-bold text-xs text-slate-900">Licensed Gas Contractor Testing</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Complete SDG&E clearance documentation</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold mb-3">
                    <Wind className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mb-1">Appliance Flex Connections</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Water heaters, dryers, cooking stoves, wall furnaces, and outdoor grills. Testing flexible corrugated connectors and shutoff valves for micro-leaks.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold mb-3">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mb-1">Whole-House Pressure Decay</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Pumping static air pressure into the line to watch gauge drop. Validates complete system airtightness prior to gas restoration.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold mb-3">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mb-1">Underground Yard Supply Lines</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Locating poly or iron gas lines buried under patios, driveways, or fire pits with specialized combustible gas soil probes.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold mb-3">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mb-1">SDG&amp;E Lock & Tag Clearances</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Conducting required municipal pressure test documentation so SDG&amp;E will safely unlock the gas meter and restore service.
                  </p>
                </div>
              </div>
            </div>

            {/* Step-by-Step SDG&E Red Tag Clearance Guide */}
            <div className="bg-white border border-amber-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  How SDG&amp;E Red Tag Clearance &amp; Meter Restoration Works in San Diego
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  If SDG&amp;E locked your meter or shut off an appliance with a physical Red Tag, the utility does not perform repairs on private homeowner piping. Follow this 4-step compliance workflow across the City of San Diego:
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200/80 space-y-1">
                  <div className="font-bold text-slate-900 text-sm">1. Dispatch a CSLB C-36 Gas Plumber</div>
                  <p className="text-slate-600 leading-relaxed">
                    Match with a licensed contractor carrying calibrated electronic PPM sniffers and digital air-pressure test gauges.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200/80 space-y-1">
                  <div className="font-bold text-slate-900 text-sm">2. Pinpoint &amp; Repair Code Defects</div>
                  <p className="text-slate-600 leading-relaxed">
                    Replace leaking black-iron fittings, outdated flexible brass appliance connectors, or faulty seismic/shutoff valves to code.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200/80 space-y-1">
                  <div className="font-bold text-slate-900 text-sm">3. Pressure Holding Test &amp; Permit Sign-Off</div>
                  <p className="text-slate-600 leading-relaxed">
                    The piping system is pressurized and monitored for zero pressure drop; when required by the repair scope, a City inspection sign-off is obtained.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200/80 space-y-1">
                  <div className="font-bold text-slate-900 text-sm">4. Schedule SDG&amp;E Reconnection</div>
                  <p className="text-slate-600 leading-relaxed">
                    With documented proof of repair, contact SDG&amp;E to inspect the tag, unlock the gas meter safely, and relight standing pilots.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">
                Gas Leak Detection Frequently Asked Questions
              </h3>
              <div className="space-y-3">
                {gasFaqs.map((item, idx) => (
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

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-28 space-y-6">
              <div className="bg-gradient-to-br from-amber-50 to-white text-slate-900 rounded-2xl p-6 border border-amber-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-amber-700">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                  </span>
                  <span>Urgent Gas Safety &amp; Dispatch</span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Smell Rotten Eggs or Gas?
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Evacuate immediately if odor is strong. For line inspections, digital PPM sniffing, and SDG&amp;E red-tag clearance, call our direct 24/7 hotline.
                </p>
                <div className="p-3 bg-white rounded-xl border border-amber-200/80 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Dispatch Priority:</span>
                    <strong className="text-amber-700">Immediate Routing</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Safety Standard:</span>
                    <strong className="text-slate-900">CSLB Gas Licensed</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>SDG&amp;E Notice:</span>
                    <strong className="text-emerald-700">Clearance Repairs</strong>
                  </div>
                </div>
                <a
                  href={BUSINESS_INFO.telLink}
                  className="block w-full py-3.5 bg-amber-600 hover:bg-amber-700 active:scale-98 text-white font-extrabold text-center rounded-xl shadow-md transition-all"
                  id="gas-sidebar-call"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4 animate-pulse" />
                    <span>Call Gas Hotline: {BUSINESS_INFO.phoneFormatted}</span>
                  </div>
                </a>

                <a
                  href="/contact/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="block w-full py-2.5 px-4 bg-white hover:bg-amber-50 text-amber-800 border border-amber-200 font-semibold text-center rounded-xl text-xs transition-colors"
                  id="gas-sidebar-contact"
                >
                  24/7 Dispatch Desk &amp; Coverage Info &rarr;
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
                      href="/water-leak/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('water-leak');
                      }}
                      className="text-blue-600 hover:underline flex items-center gap-1.5"
                    >
                      <ArrowRight className="w-3 h-3 text-blue-500" />
                      Water &amp; Slab Leak Locating
                    </a>
                  </li>
                  <li>
                    <a
                      href="/leak-detection-city-heights-san-diego/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('leak-detection-city-heights-san-diego');
                      }}
                      className="text-blue-600 hover:underline flex items-center gap-1.5"
                    >
                      <ArrowRight className="w-3 h-3 text-cyan-500" />
                      City Heights &amp; Mid-City Leak Guide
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
                      <ArrowRight className="w-3 h-3 text-indigo-500" />
                      About Our Qualified Network Standards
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
