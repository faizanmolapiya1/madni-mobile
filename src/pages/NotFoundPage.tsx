import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Smartphone } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Footer } from '../components/Footer';
import { WhatsAppFloatingButton } from '../components/WhatsAppFloatingButton';

const GLASS_BUBBLES = [
  { top: '6%', left: '5%', size: 'w-16 h-16 sm:w-24 sm:h-24', anim: 'animate-circle-a', delay: '0s', ring: false },
  { top: '10%', left: '22%', size: 'w-10 h-10 sm:w-14 sm:h-14', anim: 'animate-circle-b', delay: '0.8s', ring: true },
  { top: '5%', right: '20%', size: 'w-14 h-14 sm:w-20 sm:h-20', anim: 'animate-circle-a', delay: '1.4s', ring: false },
  { top: '12%', right: '5%', size: 'w-20 h-20 sm:w-28 sm:h-28', anim: 'animate-circle-b', delay: '0.4s', ring: true },
  { top: '26%', left: '3%', size: 'w-12 h-12 sm:w-18 sm:h-18', anim: 'animate-circle-ring', delay: '1.1s', ring: true },
  { top: '30%', left: '15%', size: 'w-8 h-8 sm:w-12 sm:h-12', anim: 'animate-circle-a', delay: '2.1s', ring: false },
  { top: '28%', right: '13%', size: 'w-12 h-12 sm:w-16 sm:h-16', anim: 'animate-circle-b', delay: '1.7s', ring: false },
  { top: '36%', right: '3%', size: 'w-16 h-16 sm:w-24 sm:h-24', anim: 'animate-circle-ring', delay: '0.5s', ring: true },
  { top: '48%', left: '7%', size: 'w-20 h-20 sm:w-32 sm:h-32', anim: 'animate-circle-b', delay: '1.9s', ring: false },
  { top: '52%', right: '8%', size: 'w-14 h-14 sm:w-22 sm:h-22', anim: 'animate-circle-a', delay: '0.9s', ring: true },
  { top: '62%', left: '16%', size: 'w-10 h-10 sm:w-14 sm:h-14', anim: 'animate-circle-ring', delay: '2.4s', ring: true },
  { top: '66%', left: '3%', size: 'w-14 h-14 sm:w-20 sm:h-20', anim: 'animate-circle-a', delay: '1.2s', ring: false },
  { top: '68%', right: '16%', size: 'w-10 h-10 sm:w-16 sm:h-16', anim: 'animate-circle-b', delay: '0.3s', ring: false },
  { top: '74%', right: '4%', size: 'w-20 h-20 sm:w-28 sm:h-28', anim: 'animate-circle-a', delay: '1.6s', ring: true },
  { bottom: '12%', left: '10%', size: 'w-16 h-16 sm:w-24 sm:h-24', anim: 'animate-circle-b', delay: '0.7s', ring: true },
  { bottom: '16%', left: '28%', size: 'w-9 h-9 sm:w-12 sm:h-12', anim: 'animate-circle-a', delay: '2.6s', ring: false },
  { bottom: '14%', right: '26%', size: 'w-11 h-11 sm:w-16 sm:h-16', anim: 'animate-circle-ring', delay: '1.5s', ring: true },
  { bottom: '8%', right: '11%', size: 'w-16 h-16 sm:w-24 sm:h-24', anim: 'animate-circle-b', delay: '0.2s', ring: false },
];

const GLOW_ORBS = [
  { top: '-6%', left: '-6%', size: 'w-64 h-64 sm:w-96 sm:h-96', color: 'bg-fuchsia-400/30', delay: '0s' },
  { top: '12%', left: '28%', size: 'w-48 h-48 sm:w-72 sm:h-72', color: 'bg-violet-300/25', delay: '1.5s' },
  { top: '18%', right: '-8%', size: 'w-64 h-64 sm:w-96 sm:h-96', color: 'bg-sky-400/30', delay: '2.2s' },
  { top: '42%', left: '12%', size: 'w-48 h-48 sm:w-64 sm:h-64', color: 'bg-amber-300/20', delay: '3.1s' },
  { top: '46%', right: '18%', size: 'w-52 h-52 sm:w-72 sm:h-72', color: 'bg-pink-400/25', delay: '0.9s' },
  { bottom: '18%', left: '34%', size: 'w-56 h-56 sm:w-80 sm:h-80', color: 'bg-cyan-400/20', delay: '4s' },
  { bottom: '4%', left: '-5%', size: 'w-60 h-60 sm:w-80 sm:h-80', color: 'bg-indigo-400/30', delay: '2.7s' },
  { bottom: '6%', right: '-5%', size: 'w-60 h-60 sm:w-80 sm:h-80', color: 'bg-orange-400/20', delay: '1.2s' },
];

const MINI_DOTS = [
  { top: '8%', left: '14%', size: 'w-3 h-3', color: 'bg-amber-300/80', delay: '0s' },
  { top: '14%', left: '42%', size: 'w-2.5 h-2.5', color: 'bg-white/75', delay: '0.5s' },
  { top: '18%', right: '16%', size: 'w-3.5 h-3.5', color: 'bg-sky-300/85', delay: '1.1s' },
  { top: '24%', left: '26%', size: 'w-2 h-2', color: 'bg-pink-200/80', delay: '1.7s' },
  { top: '34%', left: '9%', size: 'w-3 h-3', color: 'bg-white/70', delay: '0.8s' },
  { top: '38%', right: '22%', size: 'w-2.5 h-2.5', color: 'bg-amber-200/85', delay: '1.9s' },
  { top: '44%', left: '33%', size: 'w-2 h-2', color: 'bg-sky-200/80', delay: '0.3s' },
  { top: '54%', right: '10%', size: 'w-3.5 h-3.5', color: 'bg-pink-300/80', delay: '1.4s' },
  { top: '58%', left: '12%', size: 'w-2.5 h-2.5', color: 'bg-cyan-200/85', delay: '2.2s' },
  { top: '64%', right: '30%', size: 'w-2 h-2', color: 'bg-white/80', delay: '0.6s' },
  { top: '72%', left: '24%', size: 'w-3 h-3', color: 'bg-amber-300/75', delay: '1.3s' },
  { top: '78%', right: '14%', size: 'w-3 h-3', color: 'bg-sky-300/80', delay: '2.5s' },
  { bottom: '12%', left: '18%', size: 'w-3.5 h-3.5', color: 'bg-sky-200/80', delay: '1.5s' },
  { bottom: '18%', left: '48%', size: 'w-2.5 h-2.5', color: 'bg-pink-200/75', delay: '0.4s' },
  { bottom: '14%', right: '20%', size: 'w-3 h-3', color: 'bg-amber-200/80', delay: '0.9s' },
  { bottom: '24%', right: '38%', size: 'w-2 h-2', color: 'bg-white/75', delay: '2.0s' },
];

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    let statusMeta = document.querySelector('meta[name="prerender-status-code"]');
    let robotsMeta = document.querySelector('meta[name="robots"]');
    const createdStatus = !statusMeta;
    const createdRobots = !robotsMeta;

    if (!statusMeta) {
      statusMeta = document.createElement('meta');
      statusMeta.setAttribute('name', 'prerender-status-code');
      document.head.appendChild(statusMeta);
    }
    statusMeta.setAttribute('content', '404');

    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow');

    return () => {
      if (createdStatus && statusMeta?.parentNode) statusMeta.parentNode.removeChild(statusMeta);
      if (createdRobots && robotsMeta?.parentNode) robotsMeta.parentNode.removeChild(robotsMeta);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#2b155b] text-white flex flex-col select-none">
      <PageHead
        title="404 — Page Not Found"
        description="Page Not Found on MADNI MOBILE. Try refining your search or return to the main store page."
      />

      {/* Rich Animated Circles, Rings, Bubbles & Glowing Bokeh Background */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,#9d74f7_0%,#6c3fd1_42%,#3c1d85_78%,#1c1045_100%)]" />

        {/* Subtle Perspective Tech Grid */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.28) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />

        {/* Large Soft Glowing Round Orbs */}
        {GLOW_ORBS.map((orb, idx) => (
          <div
            key={`orb-${idx}`}
            className={`animate-bg-orb absolute ${orb.size} rounded-full ${orb.color} blur-[95px]`}
            style={{
              top: orb.top,
              left: orb.left,
              right: orb.right,
              bottom: orb.bottom,
              animationDelay: orb.delay,
            }}
          />
        ))}

        {/* Many Translucent Glass Bubbles & Concentric Rings */}
        {GLASS_BUBBLES.map((b, idx) => (
          <div
            key={`bubble-${idx}`}
            className={`absolute ${b.size} rounded-full ${b.anim} ${
              b.ring
                ? 'border-2 border-white/25 bg-white/[0.03] shadow-[inset_0_2px_6px_rgba(255,255,255,0.28)]'
                : 'border border-white/30 bg-gradient-to-br from-white/20 via-white/[0.06] to-transparent backdrop-blur-xs shadow-[0_8px_24px_rgba(18,9,51,0.25),inset_0_1px_2px_rgba(255,255,255,0.45)]'
            }`}
            style={{
              top: b.top,
              left: b.left,
              right: b.right,
              bottom: b.bottom,
              animationDelay: b.delay,
            }}
          />
        ))}

        {/* Bottom Layered Smooth SVG Waves */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-28 sm:h-40 opacity-35"
        >
          <path
            d="M0,128 C280,210 540,40 840,120 C1120,196 1290,90 1440,132 L1440,240 L0,240 Z"
            fill="#190d42"
          />
          <path
            d="M0,168 C320,100 660,235 1020,148 C1220,100 1350,145 1440,175 L1440,240 L0,240 Z"
            fill="#120933"
          />
        </svg>

        {/* Many Twinkling Round Particles */}
        {MINI_DOTS.map((p, idx) => (
          <span
            key={`dot-${idx}`}
            className={`absolute ${p.size} ${p.color} rounded-full animate-particle`}
            style={{
              top: p.top,
              left: p.left,
              right: p.right,
              bottom: p.bottom,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Main Centered Glass Stage */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
        <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center animate-fadeInUp">
          {/* Glowing Frosted Card Container */}
          <div className="w-full rounded-3xl bg-white/[0.09] backdrop-blur-2xl border border-white/25 border-t-white/45 shadow-[0_24px_70px_rgba(18,9,51,0.55),inset_0_1px_1px_rgba(255,255,255,0.4)] px-5 py-7 sm:px-10 sm:py-9">
            {/* Centerpiece 404 Broken Robot Illustration */}
            <div className="relative w-full max-w-[430px] mx-auto">
              {/* Soft Warm Halo Behind Robot */}
              <div className="absolute inset-x-12 top-6 bottom-6 rounded-full bg-amber-300/20 blur-2xl pointer-events-none" />

              <svg
                viewBox="0 0 520 330"
                className="relative z-10 w-full h-auto drop-shadow-[0_16px_26px_rgba(18,9,51,0.38)]"
                role="img"
                aria-label="404 Broken Robot Illustration"
              >
                {/* Ground Shadow under Robot Wheels */}
                <ellipse cx="260" cy="292" rx="88" ry="14" fill="#1E1048" fillOpacity="0.45" />

                {/* Left White "4" */}
                <path
                  d="M114 236V198H38V170L106 70H148V170H168V198H148V236H114ZM69 170H114V104L69 170Z"
                  fill="#FFFFFF"
                />

                {/* Center White "0" Ring */}
                <circle
                  cx="260"
                  cy="156"
                  r="84"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="26"
                />

                {/* Right White "4" */}
                <path
                  d="M440 236V198H364V170L432 70H474V170H494V198H474V236H440ZM395 170H440V104L395 170Z"
                  fill="#FFFFFF"
                />

                {/* === ROBOT CHARACTER === */}
                <rect x="251" y="216" width="18" height="58" rx="6" fill="#F59E0B" />
                <rect x="220" y="262" width="80" height="10" rx="5" fill="#D97706" />

                {/* Left Tilted Wheel */}
                <g transform="rotate(14 222 270)">
                  <ellipse cx="222" cy="270" rx="14" ry="23" fill="#18181B" />
                  <ellipse cx="225" cy="270" rx="8" ry="15" fill="#71717A" />
                  <ellipse cx="226" cy="270" rx="3" ry="6" fill="#E4E4E7" />
                </g>

                {/* Right Tilted Wheel */}
                <g transform="rotate(-10 296 270)">
                  <ellipse cx="296" cy="270" rx="14" ry="23" fill="#18181B" />
                  <ellipse cx="293" cy="270" rx="8" ry="15" fill="#71717A" />
                  <ellipse cx="292" cy="270" rx="3" ry="6" fill="#E4E4E7" />
                </g>

                {/* Robot Lower Bowl Pelvis */}
                <path
                  d="M214 188H306C306 216 286 234 260 234C234 234 214 216 214 188Z"
                  fill="#F59E0B"
                />
                <path
                  d="M220 188H300C298 204 284 216 260 220C236 216 222 204 220 188Z"
                  fill="#FBBF24"
                />

                {/* Left Waving Arm + Claw */}
                <g className="animate-robot-wave">
                  <path
                    d="M206 136C178 132 166 110 162 82"
                    fill="none"
                    stroke="#52525B"
                    strokeWidth="15"
                    strokeLinecap="round"
                  />
                  <path
                    d="M206 136C178 132 166 110 162 82"
                    fill="none"
                    stroke="#D4D4D8"
                    strokeWidth="15"
                    strokeDasharray="5 6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M142 72L154 42L168 46L160 64L176 60L180 42L194 44L186 76C184 85 174 90 162 88C150 86 140 80 142 72Z"
                    fill="#FBBF24"
                  />
                </g>

                {/* Neck Spring + Exposed Wires + Crisp Lightning Bolt */}
                <rect x="251" y="88" width="18" height="22" rx="3" fill="#52525B" />
                <line x1="250" y1="93" x2="270" y2="93" stroke="#D4D4D8" strokeWidth="2.5" />
                <line x1="250" y1="99" x2="270" y2="99" stroke="#D4D4D8" strokeWidth="2.5" />
                <line x1="250" y1="105" x2="270" y2="105" stroke="#D4D4D8" strokeWidth="2.5" />
                <path d="M256 88C254 80 250 76 248 72" stroke="#EF4444" strokeWidth="2" fill="none" />
                <path d="M262 88C264 80 268 76 270 70" stroke="#22C55E" strokeWidth="2" fill="none" />

                {/* Crisp Zigzag Electric Bolt */}
                <g className="animate-spark">
                  <path
                    d="M265 84L282 58L276 56L299 30L288 55L295 57L271 86Z"
                    fill="#FEF08A"
                    stroke="#F59E0B"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Robot Main Torso */}
                <rect x="204" y="108" width="112" height="82" rx="14" fill="#FACC15" />
                <rect x="204" y="174" width="112" height="16" rx="4" fill="#F59E0B" />

                {/* Chest Control Panel */}
                <rect
                  x="228"
                  y="118"
                  width="64"
                  height="62"
                  rx="8"
                  fill="#F8FAFC"
                  stroke="#CBD5E1"
                  strokeWidth="3"
                />
                <path
                  d="M238 146C238 132 248 124 260 124C272 124 282 132 282 146H238Z"
                  fill="#94A3B8"
                />
                <path
                  d="M242 144C242 134 250 128 260 128C270 128 278 134 278 144"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="2"
                  strokeDasharray="2 3"
                />
                <line x1="260" y1="145" x2="273" y2="135" stroke="#F97316" strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="260" cy="145" r="3" fill="#334155" />

                {/* Three Status LEDs */}
                <circle cx="242" cy="164" r="5" fill="#22C55E" />
                <circle cx="260" cy="164" r="5" fill="#FACC15" />
                <circle cx="278" cy="164" r="5" fill="#EF4444" />

                {/* Right Arm Holding Detached Robot Head */}
                <path
                  d="M314 132C342 132 356 152 356 182"
                  fill="none"
                  stroke="#52525B"
                  strokeWidth="15"
                  strokeLinecap="round"
                />
                <path
                  d="M314 132C342 132 356 152 356 182"
                  fill="none"
                  stroke="#D4D4D8"
                  strokeWidth="15"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                />

                {/* Detached Robot Head */}
                <g transform="rotate(8 320 183)">
                  <path
                    d="M284 196C284 166 302 152 322 152C342 152 360 166 360 196L356 208H288L284 196Z"
                    fill="#FBBF24"
                  />
                  <path d="M288 204H356L352 212H292L288 204Z" fill="#F59E0B" />
                  <circle cx="308" cy="178" r="10.5" fill="#EF4444" />
                  <circle cx="336" cy="178" r="10.5" fill="#EF4444" />
                  <polyline
                    points="296,196 304,191 312,198 320,191 328,198 336,191 346,197"
                    fill="none"
                    stroke="#18181B"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Right Claw */}
                <path
                  d="M352 176L374 180L376 194L358 194L364 208L376 210L372 222L344 216C338 214 336 204 340 192C344 182 348 176 352 176Z"
                  fill="#FACC15"
                />
              </svg>
            </div>

            {/* Text Content & Navigation CTAs */}
            <div className="space-y-3 mt-1">
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-wide uppercase text-white drop-shadow">
                PAGE NOT FOUND
              </h1>
              <p className="text-sm sm:text-base text-purple-100/90 max-w-md mx-auto leading-relaxed">
                Try refining your search or use the navigation below to return to the main page
              </p>

              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/"
                  className="group inline-flex items-center justify-center gap-2 min-w-[138px] px-6 py-2.5 rounded-xl bg-white text-[#5b21b6] font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-[0_10px_25px_rgba(255,255,255,0.25)] hover:bg-purple-50 hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  <Home className="w-4 h-4" />
                  <span>HOME</span>
                </Link>
                <Link
                  to="/products?category=smartphone"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-brand-orange/90 hover:bg-brand-orange border border-orange-300/45 text-white font-bold text-xs sm:text-sm tracking-wide uppercase shadow-[0_10px_25px_rgba(255,107,0,0.35)] hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>EXPLORE MOBILES</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Store Footer & Floating WhatsApp Button at Bottom */}
      <div className="relative z-10 [&>footer]:mt-4">
        <Footer />
      </div>
      <WhatsAppFloatingButton />
    </div>
  );
};
