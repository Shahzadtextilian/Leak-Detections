import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, '../dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html does not exist. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexPath, 'utf-8');

const routes = [
  {
    path: 'water-leak',
    title: 'Slab & Water Leak Detection in San Diego | No Digging',
    desc: 'Suspect a leak under your slab or walls in San Diego? Acoustic & thermal imaging pinpoints it without tearing up floors. Free quote: (619) 910-9411.',
    h1: 'Non-Invasive Water Leak Detection &amp; Slab Leak Locating Across San Diego, CA',
    h2: 'Precision Acoustic Ground Sensors, FLIR Thermal Imaging &amp; Pressure Testing Citywide',
    breadcrumbName: 'Water & Slab Leak Detection',
    serviceSchema: {
      "@type": "Service",
      "@id": "https://www.cityheightsleakdetectionpro.com/water-leak/#service",
      "name": "Water & Slab Leak Detection San Diego",
      "serviceType": "Water and Slab Leak Locating",
      "provider": {
        "@id": "https://www.cityheightsleakdetectionpro.com/#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "San Diego, CA"
      },
      "description": "Suspect a leak under your slab or walls in San Diego? Acoustic & thermal imaging pinpoints it without tearing up floors. Free quote: (619) 910-9411."
    },
    bodySnippet: `
      <p style="margin-bottom: 12px;">
        Unexplained spikes on your City of San Diego Public Utilities water bill? Damp drywall, hissing sounds when fixtures are off, or warm spots on your floor? <strong>Leak Detection, San Diego</strong> dispatches from our central hub (3431 43rd St, San Diego, CA 92105) to connect homeowners and property managers across every San Diego neighborhood with CSLB-licensed, insured plumbing contractors equipped with electro-acoustic ground microphones, FLIR thermal imaging cameras, and helium tracer gas kits.
      </p>
      <p style="margin-bottom: 12px;">
        Residences from La Jolla, Pacific Beach, and Point Loma to Downtown, North Park, University Heights, City Heights, Clairemont, Mira Mesa, and Rancho Bernardo face slab pinhole leaks, corroded galvanized supply pipes, and underground main breaks. Precision acoustic and thermal locating pinpoints the breach without unnecessary floor demolition.
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">How Our Non-Invasive Water &amp; Slab Leak Workflow Operates</h3>
      <ul style="margin: 0 0 16px 20px; line-height: 1.75;">
        <li><strong>1. Curb Meter Isolation:</strong> Confirms active water loss and separates City of San Diego utility supply from private residential or irrigation piping.</li>
        <li><strong>2. Pressure Decay &amp; Zone Testing:</strong> Isolates hot-water, cold-water, and outdoor supply branches to narrow the faulty run before acoustic scanning.</li>
        <li><strong>3. Electro-Acoustic &amp; FLIR Thermal Mapping:</strong> Pinpoints pressurized sub-slab copper pinhole leaks and concealed wall moisture plumes without jackhammering.</li>
        <li><strong>4. Tracer Gas &amp; Pipe Locating:</strong> Uses inert helium/nitrogen gas and electronic transmitters to trace deep yard mains and pool feed lines.</li>
      </ul>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">San Diego Housing Eras &amp; Repair Pathways</h3>
      <p style="margin-bottom: 12px;">
        Mid-century slab homes in Clairemont, Serra Mesa, Allied Gardens, and University Heights often develop hot-water copper pinhole leaks, while older 1920s&ndash;1950s cottages in Uptown, North Park, and City Heights frequently show corrosion along buried galvanized service laterals. Depending on pipe condition, matched contractors outline targeted surgical slab spot repairs, overhead Type-A PEX reroutes through attic framing, or full repipes—along with itemized diagnostic documentation formatted for City of San Diego Public Utilities 120-day concealed leak bill adjustment requests and homeowners insurance claims.
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">Frequently Asked Questions</h3>
      <ul style="margin: 0 0 16px 20px; line-height: 1.75;">
        <li><strong>How can I confirm a hidden leak before calling?</strong> Shut off all faucets and appliances, then inspect your curb meter dial for 10 minutes. See our <a href="/hidden-water-leak-signs-city-heights/" style="color: #1d4ed8; text-decoration: underline;">10-Minute Water Meter Test Guide</a>.</li>
        <li><strong>Will my floors have to be torn up just to locate the leak?</strong> No. Electronic acoustic ground sensors and FLIR thermal cameras pinpoint leak locations non-invasively before any targeted access point is opened.</li>
        <li><strong>What determines detection and repair cost?</strong> Access depth (finished concrete slab vs. crawlspace or wall), pipe material, number of pressurized zones, and whether a single spot repair or PEX bypass is appropriate.</li>
      </ul>
      <p style="margin-bottom: 16px;">
        Read our <a href="/underground-slab-leak-detection/" style="color: #1d4ed8; text-decoration: underline;">Underground &amp; Slab Leak Deep Dive</a>, review surgical repair comparisons in our <a href="/leak-detection-and-repair-guide/" style="color: #1d4ed8; text-decoration: underline;">Repair Guide</a>, or check our <a href="/contact/" style="color: #1d4ed8; text-decoration: underline;">Pre-Call Dispatch Checklist</a>.
      </p>
      <div style="margin-top: 16px;">
        <a href="tel:+16199109411" style="background: #2563eb; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">
          📞 Call (619) 910-9411 for Citywide Water Leak Dispatch
        </a>
      </div>
    `
  },
  {
    path: 'gas-leak',
    title: 'Gas Leak Detection San Diego, CA | 24/7 Emergency',
    desc: 'Smell gas in San Diego? Evacuate and call 911 or SDG&E first, then call our 24/7 dispatch for licensed gas leak testing & clearance: (619) 910-9411.',
    h1: 'Emergency Gas Leak Detection &amp; Line Safety Across San Diego, CA',
    h2: '24/7 Combustible Gas Sniffing, Manometer Decay Testing &amp; SDG&amp;E Red-Tag Clearance',
    breadcrumbName: 'Emergency Gas Leak Detection',
    serviceSchema: {
      "@type": "Service",
      "@id": "https://www.cityheightsleakdetectionpro.com/gas-leak/#service",
      "name": "Emergency Gas Leak Detection San Diego",
      "serviceType": "Emergency Combustible Gas Leak Locating",
      "provider": {
        "@id": "https://www.cityheightsleakdetectionpro.com/#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "San Diego, CA"
      },
      "description": "Smell gas in San Diego? Evacuate and call 911 or SDG&E first, then call our 24/7 dispatch for licensed gas leak testing & clearance: (619) 910-9411."
    },
    bodySnippet: `
      <p style="margin-bottom: 12px;">
        Smelling rotten eggs (mercaptan sulfur odor), hearing hissing near gas pipes, or dealing with an SDG&amp;E meter lock-out anywhere in the City of San Diego? Natural gas leaks are immediate life-safety hazards. <strong>If you smell strong gas indoors, evacuate everyone immediately, avoid light switches, and call SDG&amp;E (1-800-411-7343) or 911 from outside.</strong>
      </p>
      <p style="margin-bottom: 12px;">
        Once emergency responders secure the structure, <strong>Leak Detection, San Diego</strong> (central hub: 3431 43rd St, San Diego CA 92105) dispatches CSLB-licensed gas plumbing contractors throughout Downtown, Uptown, Coastal San Diego, Mission Valley, North City, and South Bay for certified pressure testing and permanent repairs.
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">How SDG&amp;E Red Tag Clearance &amp; Meter Restoration Works</h3>
      <ul style="margin: 0 0 16px 20px; line-height: 1.75;">
        <li><strong>1. Utility Lockout Safety:</strong> Leave any SDG&amp;E Red Tag seal intact; only the utility or authorized inspection workflow restores meter service.</li>
        <li><strong>2. Segment Isolation &amp; Pinpointing:</strong> Electronic PPM gas sniffers and acoustic probes locate tiny threaded union, appliance valve, or buried yard-line leaks.</li>
        <li><strong>3. Code-Compliant Pipe Repair:</strong> Replacement of corroded black iron joints, outdated brass appliance valves, cracked flex lines, or faulty earthquake shutoff valves.</li>
        <li><strong>4. Calibrated Manometer Pressure Test:</strong> Holds certified air test pressure across house piping and provides contractor verification documentation for City permit inspection (when required) and SDG&amp;E relight.</li>
      </ul>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">Gas Testing &amp; Repair Capabilities</h3>
      <ul style="margin: 0 0 16px 20px; line-height: 1.75;">
        <li><strong>Electronic PPM Gas Sniffers:</strong> Detects trace methane and propane vapors behind walls, water heaters, furnaces, ranges, and yard trenches.</li>
        <li><strong>Digital Manometer Pressure Decay Tests:</strong> Confirms zero-drop gas line integrity per California Plumbing Code requirements.</li>
        <li><strong>Underground Yard, ADU &amp; BBQ Gas Lines:</strong> Tracer gas and isolation testing for buried gas piping feeding detached ADUs, pool heaters, and fire pits.</li>
      </ul>
      <p style="margin-bottom: 16px;">
        Also dealing with moisture or high water bills? See our <a href="/water-leak/" style="color: #1d4ed8; text-decoration: underline;">Water &amp; Slab Leak Detection</a> page, review our <a href="/leak-detection-city-heights-san-diego/" style="color: #1d4ed8; text-decoration: underline;">Mid-City &amp; City Heights Homeowner Guide</a>, or check our <a href="/contact/" style="color: #1d4ed8; text-decoration: underline;">24/7 Dispatch Checklist</a>.
      </p>
      <div style="margin-top: 16px;">
        <a href="tel:+16199109411" style="background: #dc2626; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">
          📞 24/7 Emergency Gas Dispatch: (619) 910-9411
        </a>
      </div>
    `
  },
  {
    path: 'about',
    title: 'About Leak Detection, San Diego | Plumber Network',
    desc: 'We connect San Diego homeowners with pre-screened, CSLB-licensed plumbers for non-invasive leak detection citywide. See how it works: (619) 910-9411.',
    h1: 'About Leak Detection, San Diego — Serving All of San Diego, CA',
    h2: 'Connecting San Diego Property Owners with Pre-Screened Leak Specialists',
    breadcrumbName: 'About Us',
    bodySnippet: `
      <p style="margin-bottom: 12px;">
        Coordinating from our central dispatch hub at <strong>3431 43rd St, San Diego CA 92105</strong>, Leak Detection, San Diego serves the entire City of San Diego by maintaining a vetted contractor network of California State License Board (CSLB) licensed plumbing and leak detection specialists.
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">How Our Citywide Contractor Network Works</h3>
      <ul style="margin: 0 0 16px 20px; line-height: 1.75;">
        <li><strong>Rigorous Contractor Vetting:</strong> Inquiries are routed to independent plumbing contractors holding active CSLB licensing, commercial general liability coverage, and non-invasive acoustic, FLIR thermal, and electronic gas testing tools.</li>
        <li><strong>Full San Diego Foundation Experience:</strong> Matched pros know coastal salt-air corrosion in La Jolla and Point Loma, post-war slab copper in Clairemont and Mira Mesa, and century-old cottages in Uptown, North Park, and City Heights.</li>
        <li><strong>24/7 Emergency Dispatch Coordination:</strong> One phone call at (619) 910-9411 connects you directly with available local specialists nights, weekends, and holidays.</li>
      </ul>
      <p style="margin-bottom: 12px;">
        <strong>Transparency Notice:</strong> Leak Detection, San Diego operates as a service referral and dispatch coordinator and does not perform plumbing or gas-line repairs directly. Review full terms on our <a href="/disclaimer/" style="color: #1d4ed8; text-decoration: underline;">Legal Disclaimers &amp; Licensing</a> page.
      </p>
      <p style="margin-bottom: 16px;">
        Explore our <a href="/water-leak/" style="color: #1d4ed8; text-decoration: underline;">Water Leak Services</a>, <a href="/gas-leak/" style="color: #b45309; text-decoration: underline;">Gas Leak Testing</a>, <a href="/contact/" style="color: #1d4ed8; text-decoration: underline;">24/7 Dispatch Office</a>, or <a href="/blog/" style="color: #1d4ed8; text-decoration: underline;">San Diego Leak Detection Blog &amp; Guides</a>.
      </p>
    `
  },
  {
    path: 'contact',
    title: 'Contact Leak Detection, San Diego | 24/7 Dispatch',
    desc: 'Request a leak detection estimate anywhere in San Diego. Call (619) 910-9411 anytime or reach our central dispatch at 3431 43rd St, San Diego, CA.',
    h1: 'Contact &amp; 24/7 Citywide Dispatch — San Diego, CA',
    h2: 'Direct Emergency Hotline, San Diego Coverage &amp; Pre-Call Dispatch Checklist',
    breadcrumbName: 'Contact & Dispatch',
    bodySnippet: `
      <p style="margin-bottom: 12px;">
        <strong>Central Dispatch Hub:</strong> 3431 43rd St, San Diego, CA 92105 (City Heights, between University Ave &amp; Wightman St)<br/>
        <strong>Service Territory:</strong> Full City of San Diego (ZIPs 92037, 92101&ndash;92131, 92139, 92154, 92173)<br/>
        <strong>Emergency Phone:</strong> <a href="tel:+16199109411" style="color: #1d4ed8; font-weight: 700;">(619) 910-9411</a><br/>
        <strong>Operating Hours:</strong> 24 Hours a Day, 7 Days a Week, 365 Days a Year
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">Pre-Call Leak Dispatch Checklist</h3>
      <ul style="margin: 0 0 16px 20px; line-height: 1.75;">
        <li><strong>1. ZIP &amp; Foundation Type:</strong> Share your San Diego neighborhood/ZIP and whether your home sits on a concrete slab or raised crawlspace.</li>
        <li><strong>2. Curb Meter Status:</strong> With all fixtures off, check if your municipal water meter dial is moving (<a href="/hidden-water-leak-signs-city-heights/" style="color: #1d4ed8; text-decoration: underline;">10-Minute Meter Check Guide</a>).</li>
        <li><strong>3. Leak Zone &amp; Symptoms:</strong> Note warm floor tiles, ceiling moisture, high water bills, wet lawn spots, or sulfur odors / SDG&amp;E Red Tag notices.</li>
        <li><strong>4. Main Valve &amp; Access:</strong> Confirm whether you have shut off the main water valve and whether the curb box or crawlspace is accessible.</li>
      </ul>
      <p style="margin-bottom: 14px;">
        <strong>Emergency Safety Reminder:</strong> For active indoor gas odors, evacuate immediately and call SDG&amp;E (1-800-411-7343) or 911 from outside before calling for licensed line testing.
      </p>
      <p style="margin-bottom: 16px;">
        Helpful pages: <a href="/water-leak/" style="color: #1d4ed8; text-decoration: underline;">Water &amp; Slab Leak Diagnostics</a> &bull; <a href="/gas-leak/" style="color: #b45309; text-decoration: underline;">Gas Line Testing</a> &bull; <a href="/underground-slab-leak-detection/" style="color: #1d4ed8; text-decoration: underline;">Underground &amp; Slab Guide</a> &bull; <a href="/disclaimer/" style="color: #475569; text-decoration: underline;">Referral Disclosure</a>
      </p>
    `
  },
  {
    path: 'blog',
    title: 'San Diego Leak Detection Blog & Homeowner Guides',
    desc: 'Explore San Diego leak detection guides covering hidden water leak signs, slab leak locating, acoustic testing, and targeted pipe repair methods.',
    h1: 'San Diego Leak Detection Blog &amp; Homeowner Field Guides',
    h2: 'Featured Leak Detection &amp; Plumbing Diagnostic Articles',
    breadcrumbName: 'Blog & Knowledge Center',
    blogSchema: {
      "@type": "CollectionPage",
      "@id": "https://www.cityheightsleakdetectionpro.com/blog/#collection",
      "name": "San Diego Leak Detection Blog & Homeowner Field Guides",
      "description": "Explore San Diego leak detection guides covering hidden water leak signs, slab leak locating, acoustic testing, and targeted pipe repair methods.",
      "url": "https://www.cityheightsleakdetectionpro.com/blog/"
    },
    bodySnippet: `
      <p style="margin-bottom: 14px;">
        Welcome to the <strong>Leak Detection, San Diego</strong> Knowledge Center. Read practical local guides written for San Diego homeowners covering early leak warning signs, ten-minute meter checks, non-invasive slab leak locating, and targeted repair methods.
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">Published San Diego Leak Detection Guides</h3>
      <ul style="margin: 0 0 16px 20px; line-height: 1.8;">
        <li><a href="/leak-detection-and-repair-guide/" style="color: #1d4ed8; text-decoration: underline;"><strong>Complete Guide to Leak Detection &amp; Leak Repair in San Diego, CA</strong></a> &mdash; Surgical slab spot repairs and overhead PEX reroutes.</li>
        <li><a href="/underground-slab-leak-detection/" style="color: #1d4ed8; text-decoration: underline;"><strong>Underground Water &amp; Slab Leak Detection Deep Dive</strong></a> &mdash; Acoustic ground microphones, FLIR thermography, and helium tracer testing.</li>
        <li><a href="/leak-detection-city-heights-san-diego/" style="color: #1d4ed8; text-decoration: underline;"><strong>Leak Detection in City Heights, San Diego: A Friendly Homeowner’s Guide</strong></a> &mdash; Signs of water and gas leaks, non-invasive locating, and hiring licensed local pros.</li>
        <li><a href="/hidden-water-leak-signs-city-heights/" style="color: #1d4ed8; text-decoration: underline;"><strong>How to Spot a Hidden Water Leak in City Heights Homes</strong></a> &mdash; Water bill checks, warning signs, and the ten-minute meter test.</li>
      </ul>
      <div style="margin-top: 16px;">
        <a href="tel:+16199109411" style="background: #2563eb; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">
          📞 Speak With a San Diego Leak Specialist: (619) 910-9411
        </a>
      </div>
    `
  },
  {
    path: 'leak-detection-city-heights-san-diego',
    isArticle: true,
    title: 'Leak Detection in City Heights & Mid-City San Diego | Guide',
    desc: 'Spotting hidden water, slab & gas leaks in City Heights, University Heights & Mid-City San Diego homes. Non-invasive help: (619) 910-9411.',
    h1: 'Leak Detection in City Heights, San Diego: A Friendly Homeowner’s Guide',
    h2: 'Warning Signs, Non-Invasive Locating &amp; What Affects Leak Detection Cost',
    breadcrumbName: 'City Heights Homeowner Guide',
    blogSchema: {
      "@type": "BlogPosting",
      "@id": "https://www.cityheightsleakdetectionpro.com/leak-detection-city-heights-san-diego/#article",
      "headline": "Leak Detection in City Heights, San Diego: A Friendly Homeowner’s Guide",
      "description": "Spotting hidden water, slab & gas leaks in City Heights, University Heights & Mid-City San Diego homes. Non-invasive help: (619) 910-9411.",
      "image": "https://www.cityheightsleakdetectionpro.com/og-image.webp",
      "datePublished": "2026-11-05T08:00:00-08:00",
      "dateModified": "2026-12-05T08:00:00-08:00",
      "author": {
        "@type": "Organization",
        "name": "Leak Detection, San Diego Editorial Desk"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Leak Detection, San Diego",
        "url": "https://www.cityheightsleakdetectionpro.com/"
      },
      "mainEntityOfPage": "https://www.cityheightsleakdetectionpro.com/leak-detection-city-heights-san-diego/"
    },
    bodySnippet: `
      <p style="margin-bottom: 12px;">
        A tiny drip behind a wall can quietly waste thousands of gallons of water, pad your bills, and invite mold long before a stain appears. Across City Heights, University Heights, Normal Heights, and Mid-City San Diego&mdash;from 1920s craftsman bungalows off University Ave and Adams Ave to mid-century slab homes and courtyard apartments near Fairmount Ave, 43rd St, and El Cajon Blvd&mdash;aging galvanized supply lines, sub-slab copper pinholes, and expansive canyon clay soils make early non-invasive leak locating essential.
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">Common Signs of a Hidden Water or Gas Leak</h3>
      <ul style="margin: 0 0 16px 20px; line-height: 1.75;">
        <li><strong>Water &amp; Slab Leaks:</strong> Unexplained City of San Diego Public Utilities bill climbs, damp baseboards or drywall, musty closet odors, sound of running water when fixtures are off, or warm patches on tile and hardwood floors.</li>
        <li><strong>Gas Leaks:</strong> Rotten-egg odor near appliances, hissing sounds near pipes, or dead grass patches above buried lines. <em>If you smell gas indoors, evacuate immediately and call 911 or SDG&amp;E (1-800-411-7343).</em></li>
      </ul>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">How Licensed Specialists Locate Leaks Non-Invasively</h3>
      <p style="margin-bottom: 12px;">
        Rather than tearing open plaster walls or jackhammering floors blindly, vetted CSLB-licensed contractors start with a municipal curb-box meter isolation check, then use electro-acoustic ground microphones, FLIR infrared thermal cameras, moisture probes, inert tracer gas, and calibrated digital gas sniffers to pinpoint slab, wall, and yard leaks within inches.
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">What Affects Leak Detection &amp; Repair Scope?</h3>
      <p style="margin-bottom: 14px;">
        Diagnostic scope depends on property access (open crawlspace vs. finished tile/hardwood concrete slab), pipe depth and material, number of pressurized supply zones requiring isolation, and whether repair calls for a surgical slab spot fix or an overhead Type-A PEX reroute. Reputable contractors also provide itemized test documentation you can use for insurance claims or City of San Diego Public Utilities 120-day concealed leak bill adjustment requests.
      </p>
      <p style="margin-bottom: 16px;">
        Next reads: <a href="/hidden-water-leak-signs-city-heights/" style="color: #1d4ed8; text-decoration: underline;">How to Spot a Hidden Water Leak (10-Minute Meter Check)</a> &bull; <a href="/underground-slab-leak-detection/" style="color: #1d4ed8; text-decoration: underline;">Underground &amp; Slab Leak Deep Dive</a> &bull; <a href="/water-leak/" style="color: #1d4ed8; text-decoration: underline;">Water Leak Services</a> &bull; <a href="/gas-leak/" style="color: #b45309; text-decoration: underline;">Gas Leak Testing</a>
      </p>
      <div style="margin-top: 16px;">
        <a href="tel:+16199109411" style="background: #2563eb; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">
          📞 Call (619) 910-9411 for Fast Local Help
        </a>
      </div>
    `
  },
  {
    path: 'underground-slab-leak-detection',
    isArticle: true,
    title: 'Underground Water & Slab Leak Detection | San Diego CA',
    desc: 'How underground water & slab leak detection pinpoints hidden pipe leaks in San Diego without jackhammers. Non-invasive help: (619) 910-9411.',
    h1: 'Underground Water &amp; Slab Leak Detection: How Plumbers Pinpoint Hidden Pipe Leaks Without Jackhammers',
    h2: 'Acoustic Ground Microphones, FLIR Thermography &amp; Helium Tracer Testing',
    breadcrumbName: 'Underground & Slab Deep Dive',
    blogSchema: {
      "@type": "BlogPosting",
      "@id": "https://www.cityheightsleakdetectionpro.com/underground-slab-leak-detection/#article",
      "headline": "Underground Water & Slab Leak Detection: How Plumbers Pinpoint Hidden Pipe Leaks Without Jackhammers",
      "description": "How underground water & slab leak detection pinpoints hidden pipe leaks in San Diego without jackhammers. Non-invasive help: (619) 910-9411.",
      "image": "https://www.cityheightsleakdetectionpro.com/og-image.webp",
      "datePublished": "2026-10-12T08:00:00-07:00",
      "dateModified": "2026-12-05T08:00:00-08:00",
      "author": {
        "@type": "Organization",
        "name": "Leak Detection, San Diego Editorial Desk"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Leak Detection, San Diego",
        "url": "https://www.cityheightsleakdetectionpro.com/"
      },
      "mainEntityOfPage": "https://www.cityheightsleakdetectionpro.com/underground-slab-leak-detection/"
    },
    bodySnippet: `
      <p style="margin-bottom: 12px;">
        When pressurized copper or PEX lines fracture beneath a concrete slab foundation or four feet underground along a yard supply main anywhere in San Diego, water tracks along gravel beds before surfacing feet away. Modern <strong>underground water leak detection</strong> eliminates exploratory trenching and jackhammering across Clairemont, University Heights, Mira Mesa, La Jolla, and City Heights homes.
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">4 Non-Invasive Subsurface Technologies</h3>
      <ul style="margin: 0 0 16px 20px; line-height: 1.75;">
        <li><strong>Piezo-Acoustic Ground Listening:</strong> Amplifies the high-frequency sound signature of pressurized water escaping a sub-slab pinhole.</li>
        <li><strong>FLIR Infrared Thermal Imaging:</strong> Reveals hot water slab runs and damp subfloor plumes through concrete and tile.</li>
        <li><strong>Inert Tracer Gas (Nitrogen/Helium):</strong> Escapes microscopic cracks in deep yard lines and is traced from above ground.</li>
        <li><strong>Static Line Pressure &amp; Pipe Tracing:</strong> Maps exact copper conduit paths prior to targeted spot repair or overhead PEX rerouting.</li>
      </ul>
      <p style="margin-bottom: 16px;">
        Explore our <a href="/water-leak/" style="color: #1d4ed8; text-decoration: underline;">San Diego Water &amp; Slab Leak Detection</a> service page, compare <a href="/leak-detection-and-repair-guide/" style="color: #1d4ed8; text-decoration: underline;">Spot Repair vs. PEX Rerouting</a>, or start with the <a href="/hidden-water-leak-signs-city-heights/" style="color: #1d4ed8; text-decoration: underline;">10-Minute Meter Check</a>.
      </p>
      <div style="margin-top: 16px;">
        <a href="tel:+16199109411" style="background: #2563eb; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">
          📞 Book Non-Invasive Slab Detection: (619) 910-9411
        </a>
      </div>
    `
  },
  {
    path: 'leak-detection-and-repair-guide',
    isArticle: true,
    title: 'Leak Detection & Repair Guide | San Diego, CA',
    desc: 'Complete leak detection & repair guide for San Diego homeowners. Learn how acoustic sensors, thermal imaging & slab repairs work. Call (619) 910-9411.',
    h1: 'The Complete Guide to Leak Detection and Leak Repair in San Diego, CA',
    h2: 'From Acoustic Pinpointing to Surgical Slab Spot Repairs &amp; PEX Reroutes',
    breadcrumbName: 'Leak Detection & Repair Guide',
    blogSchema: {
      "@type": "BlogPosting",
      "@id": "https://www.cityheightsleakdetectionpro.com/leak-detection-and-repair-guide/#article",
      "headline": "The Complete Guide to Leak Detection and Leak Repair in San Diego, CA",
      "description": "Complete leak detection & repair guide for San Diego homeowners. Learn how acoustic sensors, thermal imaging & slab repairs work. Call (619) 910-9411.",
      "image": "https://www.cityheightsleakdetectionpro.com/og-image.webp",
      "datePublished": "2026-10-01T08:00:00-07:00",
      "dateModified": "2026-12-05T08:00:00-08:00",
      "author": {
        "@type": "Organization",
        "name": "Leak Detection, San Diego Editorial Desk"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Leak Detection, San Diego",
        "url": "https://www.cityheightsleakdetectionpro.com/"
      },
      "mainEntityOfPage": "https://www.cityheightsleakdetectionpro.com/leak-detection-and-repair-guide/"
    },
    bodySnippet: `
      <p style="margin-bottom: 12px;">
        Whether facing a silent slab leak beneath living room flooring or an aging main water supply pipe anywhere in the City of San Diego, combining pinpoint non-invasive diagnostics with lasting plumbing repair protects your foundation and lowers utility bills.
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">Diagnostic &amp; Repair Options</h3>
      <ul style="margin: 0 0 16px 20px; line-height: 1.75;">
        <li><strong>Surgical Spot Repair:</strong> Opens only a small targeted access point directly above the located pipe break.</li>
        <li><strong>Overhead PEX Reroute:</strong> Bypasses corroded under-slab copper completely by routing Type-A PEX cleanly through attics and walls.</li>
        <li><strong>Gas Safety &amp; Pressure Certification:</strong> Digital manometer leak testing and SDG&amp;E utility clearance for older San Diego gas lines.</li>
      </ul>
      <p style="margin-bottom: 16px;">
        Related resources: <a href="/water-leak/" style="color: #1d4ed8; text-decoration: underline;">Water Leak Services</a> &bull; <a href="/gas-leak/" style="color: #b45309; text-decoration: underline;">Gas Line Testing</a> &bull; <a href="/underground-slab-leak-detection/" style="color: #1d4ed8; text-decoration: underline;">Subsurface &amp; Slab Technology Deep Dive</a>
      </p>
      <div style="margin-top: 16px;">
        <a href="tel:+16199109411" style="background: #2563eb; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">
          📞 Dispatch San Diego Specialist: (619) 910-9411
        </a>
      </div>
    `
  },
  {
    path: 'hidden-water-leak-signs-city-heights',
    isArticle: true,
    title: 'How to Spot a Hidden Water Leak in City Heights Homes',
    desc: 'Higher water bill, damp smell, or a sound in the walls? Learn how San Diego homeowners can spot a hidden leak early. Call (619) 910-9411.',
    h1: 'Is Your City Heights Home Hiding a Water Leak?',
    h2: 'Early Warning Signs, 10-Minute Meter Check &amp; What to Do Next',
    breadcrumbName: 'Hidden Water Leak Signs',
    blogSchema: {
      "@type": "BlogPosting",
      "@id": "https://www.cityheightsleakdetectionpro.com/hidden-water-leak-signs-city-heights/#article",
      "headline": "Is Your City Heights Home Hiding a Water Leak?",
      "description": "Higher water bill, damp smell, or a sound in the walls? Learn how San Diego homeowners can spot a hidden leak early. Call (619) 910-9411.",
      "image": "https://www.cityheightsleakdetectionpro.com/og-image.webp",
      "datePublished": "2026-11-18T08:00:00-08:00",
      "dateModified": "2026-12-05T08:00:00-08:00",
      "author": {
        "@type": "Organization",
        "name": "Leak Detection, San Diego Editorial Desk"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Leak Detection, San Diego",
        "url": "https://www.cityheightsleakdetectionpro.com/"
      },
      "mainEntityOfPage": "https://www.cityheightsleakdetectionpro.com/hidden-water-leak-signs-city-heights/"
    },
    bodySnippet: `
      <p style="margin-bottom: 12px;">
        Most leaks don’t announce themselves. There’s no flood and no dramatic burst pipe, just a small change somewhere that’s easy to shrug off. For City Heights and San Diego homeowners, learning to notice those small changes is one of the cheapest ways to protect a house.
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">Start With Your Water Bill</h3>
      <p style="margin-bottom: 12px;">
        The bill is often the first clue. If usage creeps up month after month and nothing in the household has changed, water may be escaping somewhere. Pull out the last few statements and compare them. A steady upward trend deserves a closer look.
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">Signs Your House Is Trying to Tell You Something</h3>
      <ul style="margin: 0 0 14px 20px; line-height: 1.75;">
        <li>Musty smells in a closet, cabinet, or corner room</li>
        <li>Paint that bubbles, peels, or looks stained</li>
        <li>Floors that feel warm, soft, or slightly raised</li>
        <li>The faint sound of water running when nothing is on</li>
        <li>Weak water pressure that can’t be explained</li>
      </ul>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">Try a Ten-Minute Meter Check</h3>
      <p style="margin-bottom: 12px;">
        Turn off every faucet and appliance that uses water, note your water meter reading or small dial, wait ten minutes without using any water, and check again. If the numbers or dial moved, water is flowing somewhere it shouldn’t.
      </p>
      <h3 style="font-size: 17px; color: #0f172a; margin: 16px 0 8px; font-weight: 700;">When to Call a Professional &amp; What to Do While You Wait</h3>
      <p style="margin-bottom: 14px;">
        If the meter keeps moving or older City Heights pipes show signs of corrosion, specialists use listening equipment, thermal imaging, and moisture readings to keep repairs small and targeted. Shut off the main water valve if needed, photograph damp stains, avoid opening walls yourself, and keep notes for your insurance claim or City of San Diego PUD leak adjustment request.
      </p>
      <p style="margin-bottom: 16px;">
        Continue reading: <a href="/water-leak/" style="color: #1d4ed8; text-decoration: underline;">Water &amp; Slab Leak Detection Services</a> &bull; <a href="/leak-detection-city-heights-san-diego/" style="color: #1d4ed8; text-decoration: underline;">City Heights Homeowner’s Guide</a> &bull; <a href="/underground-slab-leak-detection/" style="color: #1d4ed8; text-decoration: underline;">Slab Leak Deep Dive</a>
      </p>
      <div style="margin-top: 16px;">
        <a href="tel:+16199109411" style="background: #2563eb; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">
          📞 Suspect a Leak? Call (619) 910-9411
        </a>
      </div>
    `
  },
  {
    path: 'privacy',
    title: 'Privacy Policy | Leak Detection, San Diego',
    desc: 'How Leak Detection, San Diego collects, uses and protects your personal information across San Diego, including your rights under California CCPA/CPRA.',
    h1: 'Privacy Policy &amp; Consumer Protection',
    h2: 'CCPA &amp; California Consumer Privacy Compliance',
    breadcrumbName: 'Privacy Policy',
    bodySnippet: `
      <p style="margin-bottom: 12px;">
        Leak Detection, San Diego respects your privacy. This policy explains how we collect, use, and protect your information when you call (619) 910-9411 or request leak detection contractor services across San Diego, CA through our central hub at 3431 43rd St, San Diego CA 92105.
      </p>
    `
  },
  {
    path: 'disclaimer',
    title: 'Legal Disclaimer & Licensing | Leak Detection, San Diego',
    desc: 'Leak Detection, San Diego connects San Diego property owners with independent CSLB-licensed plumbers. Read our qualified contractor network licensing terms.',
    h1: 'Licensing &amp; Service Network Disclaimers',
    h2: 'Independent Contractor Network Notice',
    breadcrumbName: 'Legal Disclaimers',
    bodySnippet: `
      <p style="margin-bottom: 12px;">
        Leak Detection, San Diego connects consumers across the City of San Diego with independent California State License Board (CSLB) licensed plumbing contractors.
      </p>
    `
  },
  {
    path: 'sitemap',
    title: 'Sitemap | Leak Detection, San Diego',
    desc: 'Browse every Leak Detection, San Diego page: water & slab leak detection, gas leak testing, homeowner guides, and 24/7 citywide dispatch details.',
    h1: 'Website Sitemap &amp; Verified URL Index',
    h2: 'Sitemaps.org Compliant XML &amp; Navigation Links',
    breadcrumbName: 'Sitemap',
    bodySnippet: `
      <p style="margin-bottom: 12px;">
        Browse the complete directory of services, diagnostic guides, and emergency dispatch links for Leak Detection, San Diego across San Diego, CA.
      </p>
      <ul style="margin: 12px 0 16px 20px; line-height: 1.8;">
        <li><a href="/" style="color: #1d4ed8;">Home (City of San Diego, CA)</a></li>
        <li><a href="/water-leak/" style="color: #1d4ed8;">Water &amp; Slab Leak Locating</a></li>
        <li><a href="/gas-leak/" style="color: #1d4ed8;">Emergency Gas Leak Testing</a></li>
        <li><a href="/blog/" style="color: #1d4ed8;">San Diego Leak Detection Blog &amp; Guides</a></li>
        <li><a href="/leak-detection-city-heights-san-diego/" style="color: #1d4ed8;">City Heights Homeowner’s Guide</a></li>
        <li><a href="/hidden-water-leak-signs-city-heights/" style="color: #1d4ed8;">How to Spot a Hidden Water Leak</a></li>
        <li><a href="/underground-slab-leak-detection/" style="color: #1d4ed8;">Underground &amp; Slab Leak Deep Dive</a></li>
        <li><a href="/leak-detection-and-repair-guide/" style="color: #1d4ed8;">San Diego Leak Detection &amp; Repair Guide</a></li>
        <li><a href="/about/" style="color: #1d4ed8;">About Our Contractor Network</a></li>
        <li><a href="/contact/" style="color: #1d4ed8;">Contact &amp; 24/7 Dispatch</a></li>
        <li><a href="/privacy/" style="color: #1d4ed8;">Privacy Policy</a></li>
        <li><a href="/disclaimer/" style="color: #1d4ed8;">Legal Disclaimers</a></li>
      </ul>
      <div style="margin-top: 16px;">
        <a href="/sitemap.xml" target="_blank" style="background: #2563eb; color: white; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">
          Open Raw XML Sitemap &rarr;
        </a>
      </div>
    `
  }
];

routes.forEach((route) => {
  const routeDir = path.join(distDir, route.path);
  if (!fs.existsSync(routeDir)) {
    fs.mkdirSync(routeDir, { recursive: true });
  }

  const pageCanonical = `https://www.cityheightsleakdetectionpro.com/${route.path}/`;

  let pageHtml = baseHtml;

  // Replace Title
  pageHtml = pageHtml.replace(
    /<title>.*?<\/title>/i,
    `<title>${route.title}</title>`
  );

  // Replace Meta Description
  pageHtml = pageHtml.replace(
    /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
    `<meta name="description" content="${route.desc}" />`
  );

  // Replace Canonical Link (strictly with trailing slash)
  pageHtml = pageHtml.replace(
    /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
    `<link rel="canonical" href="${pageCanonical}" />`
  );

  // Replace hreflang links so they strictly match pageCanonical (fixes self-referential hreflang conflict!)
  pageHtml = pageHtml.replace(
    /<link\s+rel="alternate"\s+hreflang="en-US"\s+href=".*?"\s*\/?>/i,
    `<link rel="alternate" hreflang="en-US" href="${pageCanonical}" />`
  );
  pageHtml = pageHtml.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href=".*?"\s*\/?>/i,
    `<link rel="alternate" hreflang="x-default" href="${pageCanonical}" />`
  );

  // Replace Open Graph Type, URL, Title & Desc
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:type"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:type" content="${route.isArticle ? 'article' : 'website'}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:url" content="${pageCanonical}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:title" content="${route.title}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:description" content="${route.desc}" />`
  );

  // Replace Twitter Title & Desc
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${route.title}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${route.desc}" />`
  );

  // Generate specialized BreadcrumbList, Service, or BlogPosting Schema for this subpage
  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    "@id": `${pageCanonical}#breadcrumbs`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.cityheightsleakdetectionpro.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": route.breadcrumbName,
        "item": pageCanonical
      }
    ]
  };

  // Parse and cleanly rebuild Schema.org JSON-LD graph with valid JSON
  const schemaRegex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i;
  const schemaMatch = baseHtml.match(schemaRegex);
  if (schemaMatch) {
    try {
      const baseJson = JSON.parse(schemaMatch[1]);
      const baseGraph = baseJson['@graph'] || [];
      const orgSchema = baseGraph.find((item) => {
        const t = item['@type'];
        return Array.isArray(t) ? t.includes('LocalBusiness') : t === 'LocalBusiness';
      });
      const siteSchema = baseGraph.find((item) => item['@type'] === 'WebSite');

      const pageGraph = [];
      if (siteSchema) {
        pageGraph.push(siteSchema);
      }
      if (orgSchema) {
        pageGraph.push(orgSchema);
      }
      pageGraph.push(breadcrumbSchema);

      if (route.serviceSchema) {
        pageGraph.push(route.serviceSchema);
      }

      if (route.blogSchema) {
        pageGraph.push(route.blogSchema);
      }

      const newSchemaJson = {
        '@context': 'https://schema.org',
        '@graph': pageGraph
      };

      pageHtml = pageHtml.replace(
        schemaRegex,
        `<script type="application/ld+json">\n${JSON.stringify(newSchemaJson, null, 2)}\n    </script>`
      );
    } catch (e) {
      console.error('Error generating structured data for route ' + route.path + ':', e.message);
    }
  }

  // Inject Pre-rendered semantic SEO fallback inside #root with full semantic navigation
  const semanticContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; min-height: 100vh; background: #f8fafc; color: #0f172a;">
      <header style="padding: 20px 24px; background: #ffffff; border-bottom: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: space-between; max-width: 1200px; margin: 0 auto; flex-wrap: wrap; gap: 16px;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <a href="/" style="text-decoration: none; display: flex; align-items: center; gap: 12px; color: inherit;">
            <div style="width: 40px; height: 40px; border-radius: 12px; background: linear-gradient(135deg, #2563eb, #4f46e5); color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 20px;">
              💧
            </div>
            <div>
              <div style="font-size: 20px; font-weight: 800; letter-spacing: -0.5px; color: #0f172a;">
                Leak Detection, <span style="color: #2563eb;">San Diego</span>
              </div>
              <div style="font-size: 12px; color: #475569;">City of San Diego, CA &bull; 24/7 Dispatch</div>
            </div>
          </a>
        </div>
        <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
          <nav style="display: flex; gap: 14px; font-size: 14px; flex-wrap: wrap;">
            <a href="/" style="color: #334155; text-decoration: none;">Home</a>
            <a href="/water-leak/" style="color: #334155; text-decoration: none;">Water Leaks</a>
            <a href="/gas-leak/" style="color: #334155; text-decoration: none;">Gas Leaks</a>
            <a href="/blog/" style="color: #334155; text-decoration: none;">Blog</a>
            <a href="/about/" style="color: #334155; text-decoration: none;">About</a>
            <a href="/contact/" style="color: #334155; text-decoration: none;">Contact</a>
          </nav>
          <a href="tel:+16199109411" style="background: #dc2626; color: white; padding: 10px 18px; border-radius: 10px; font-weight: bold; text-decoration: none; font-size: 14px; display: inline-flex; align-items: center; gap: 8px;">
            📞 (619) 910-9411
          </a>
        </div>
      </header>

      <main style="max-width: 900px; margin: 40px auto; padding: 0 24px;">
        <nav aria-label="Breadcrumb" style="font-size: 13px; color: #64748b; margin-bottom: 20px;">
          <a href="/" style="color: #1d4ed8; font-weight: 600; text-decoration: none;">Home</a> &rsaquo; <span style="color: #0f172a;">${route.breadcrumbName}</span>
        </nav>
        <h1 style="font-size: 32px; font-weight: 800; margin-bottom: 16px; line-height: 1.25; color: #0f172a;">
          ${route.h1}
        </h1>
        <p style="font-size: 18px; color: #475569; line-height: 1.6; margin-bottom: 24px;">
          ${route.desc}
        </p>
        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 28px; line-height: 1.7; color: #334155; font-size: 15px;">
          <h2 style="font-size: 20px; color: #0f172a; margin-bottom: 12px; font-weight: 700;">
            ${route.h2}
          </h2>
          ${route.bodySnippet}
        </div>
      </main>

      <footer style="margin-top: 60px; padding: 32px 24px; background: #f1f5f9; border-top: 1px solid #e2e8f0; max-width: 1200px; margin-left: auto; margin-right: auto; font-size: 13px; color: #475569;">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; margin-bottom: 16px;">
          <div>
            <strong style="color: #0f172a;">Leak Detection, San Diego</strong> &bull; Central Dispatch: 3431 43rd St, San Diego, CA 92105 &bull; <a href="tel:+16199109411" style="color: #1d4ed8; font-weight: 700; text-decoration: none;">(619) 910-9411</a> &bull; <a href="https://www.facebook.com/profile.php?id=61595322680001" target="_blank" rel="noopener noreferrer" style="color: #1d4ed8; font-weight: 600; text-decoration: none;">Facebook</a>
          </div>
          <nav style="display: flex; gap: 16px; flex-wrap: wrap;">
            <a href="/" style="color: #475569; text-decoration: none;">Home</a>
            <a href="/water-leak/" style="color: #475569; text-decoration: none;">Water Leaks</a>
            <a href="/gas-leak/" style="color: #475569; text-decoration: none;">Gas Leaks</a>
            <a href="/blog/" style="color: #475569; text-decoration: none;">Blog</a>
            <a href="/leak-detection-city-heights-san-diego/" style="color: #475569; text-decoration: none;">Local Guide</a>
            <a href="/hidden-water-leak-signs-city-heights/" style="color: #475569; text-decoration: none;">Leak Signs</a>
            <a href="/underground-slab-leak-detection/" style="color: #475569; text-decoration: none;">Slab Guide</a>
            <a href="/leak-detection-and-repair-guide/" style="color: #475569; text-decoration: none;">Repair Guide</a>
            <a href="/about/" style="color: #475569; text-decoration: none;">About</a>
            <a href="/contact/" style="color: #475569; text-decoration: none;">Contact</a>
            <a href="/privacy/" style="color: #475569; text-decoration: none;">Privacy</a>
            <a href="/disclaimer/" style="color: #475569; text-decoration: none;">Disclaimer</a>
            <a href="/sitemap/" style="color: #475569; text-decoration: none;">Sitemap</a>
          </nav>
        </div>
        <p style="font-size: 12px; color: #475569; margin: 0 0 8px; padding-bottom: 8px; border-bottom: 1px solid #e2e8f0;">
          <strong style="color: #0f172a;">Referral Disclosure:</strong> Leak Detection, San Diego connects property owners with independent CSLB-licensed plumbing and leak detection contractors and does not perform plumbing work directly. <a href="/disclaimer/" style="color: #1d4ed8; font-weight: 600; text-decoration: underline;">Full Legal Disclaimer</a>.
        </p>
        <p style="font-size: 11px; color: #64748b; margin: 0;">
          &copy; 2026 Leak Detection, San Diego. Non-invasive water &amp; gas leak detection qualified contractor network serving the entire City of San Diego, CA.
        </p>
      </footer>
    </div>
  `;

  // Ensure all script tags explicitly have the defer attribute
  pageHtml = pageHtml.replace(
    /<script\s+type="module"(\s+crossorigin)?\s+src=/gi,
    '<script type="module"$1 defer src='
  );

  // Replace content of <div id="root">...</div> cleanly before </body> or <script>
  pageHtml = pageHtml.replace(
    /<div id="root">[\s\S]*?<\/div>\s*(?=<\/body>|<script)/i,
    `<div id="root">\n${semanticContent}\n    </div>\n    `
  );

  const targetFile = path.join(routeDir, 'index.html');
  fs.writeFileSync(targetFile, pageHtml, 'utf-8');
  console.log(`Generated route: ${route.path} -> ${targetFile}`);
});

// Also ensure base dist/index.html script tags explicitly include defer
let updatedIndexHtml = fs.readFileSync(indexPath, 'utf-8');
updatedIndexHtml = updatedIndexHtml.replace(
  /<script\s+type="module"(\s+crossorigin)?\s+src=/gi,
  '<script type="module"$1 defer src='
);
fs.writeFileSync(indexPath, updatedIndexHtml, 'utf-8');

console.log('All static routes generated successfully.');
