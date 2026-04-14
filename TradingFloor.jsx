import React from 'react';

// ─── CSS injected into a <style> tag ─────────────────────────────────────────
// CSS variables are scoped to .tf-section so they don't pollute global scope.
// Override them from outside by targeting .tf-section { --accent: ...; }
const STYLES = `
  .tf-section {
    --bg-dark:  #0D1521;
    --navy:     #1B2A4A;
    --accent:   #2E75B6;
    --silver:   #C0C0C0;
    --text:     #F5F5F7;
    --green:    #4ADE80;
    --red:      #F87171;

    position: relative;
    width: 100%;
    height: 75vh;
    min-height: 520px;
    overflow: hidden;
    background: var(--bg-dark);
    background-image:
      linear-gradient(rgba(46, 117, 182, 0.065) 1px, transparent 1px),
      linear-gradient(90deg, rgba(46, 117, 182, 0.065) 1px, transparent 1px);
    background-size: 40px 40px;
    font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
  }

  /* ── Slab floating animations (7 unique paths) ─────────────────────────── */
  @keyframes tf-float-1 {
    0%, 100% { transform: translateY(  0px) rotate(-1.2deg); }
    50%       { transform: translateY(-22px) rotate( 0.9deg); }
  }
  @keyframes tf-float-2 {
    0%, 100% { transform: translateY(  0px) rotate( 1.5deg); }
    50%       { transform: translateY(-15px) rotate(-0.7deg); }
  }
  @keyframes tf-float-3 {
    0%, 100% { transform: translateY(  0px) rotate(-0.7deg); }
    50%       { transform: translateY(-24px) rotate( 2.0deg); }
  }
  @keyframes tf-float-4 {
    0%, 100% { transform: translateY(  0px) rotate( 1.8deg); }
    50%       { transform: translateY(-18px) rotate(-1.3deg); }
  }
  @keyframes tf-float-5 {
    0%, 100% { transform: translateY(  0px) rotate(-1.6deg); }
    50%       { transform: translateY(-21px) rotate( 0.6deg); }
  }
  @keyframes tf-float-6 {
    0%, 100% { transform: translateY(  0px) rotate( 0.4deg); }
    50%       { transform: translateY(-13px) rotate(-2.1deg); }
  }
  @keyframes tf-float-7 {
    0%, 100% { transform: translateY(  0px) rotate(-2.3deg); }
    50%       { transform: translateY(-17px) rotate( 1.5deg); }
  }

  /* ── Live indicator dot pulse ──────────────────────────────────────────── */
  @keyframes tf-pulse-dot {
    0%, 100% { opacity: 1;    box-shadow: 0 0 6px var(--green, #4ADE80); }
    50%       { opacity: 0.2; box-shadow: none; }
  }

  /* ── Background chart line animations ─────────────────────────────────── */
  /* Phase 1: draw from left to right (one-shot, fill: forwards)            */
  /* Phase 2: slow opacity pulse (starts after draw completes)              */
  @keyframes tf-draw-chart {
    from { stroke-dashoffset: 2200; }
    to   { stroke-dashoffset: 0; }
  }
  @keyframes tf-chart-pulse-1 {
    0%, 100% { opacity: 0.09; }
    50%       { opacity: 0.17; }
  }
  @keyframes tf-chart-pulse-2 {
    0%, 100% { opacity: 0.07; }
    50%       { opacity: 0.13; }
  }
  @keyframes tf-chart-pulse-3 {
    0%, 100% { opacity: 0.06; }
    50%       { opacity: 0.11; }
  }

  .tf-chart-path-1 {
    animation:
      tf-draw-chart    5s ease-out  0.3s forwards,
      tf-chart-pulse-1 9s ease-in-out 5.8s infinite;
  }
  .tf-chart-path-2 {
    animation:
      tf-draw-chart    6s ease-out  1.8s forwards,
      tf-chart-pulse-2 12s ease-in-out 8.3s infinite;
  }
  .tf-chart-path-3 {
    animation:
      tf-draw-chart    7s ease-out  3.5s forwards,
      tf-chart-pulse-3 10s ease-in-out 11s infinite;
  }

  /* ── Mobile: hide 3 of the 7 slabs, reduce section height ─────────────── */
  .tf-slab-desktop-only { display: block; }

  @media (max-width: 768px) {
    .tf-section {
      height: 60vh;
      min-height: 380px;
      background-size: 28px 28px;
    }
    .tf-slab-desktop-only {
      display: none;
    }
  }
`;

// ─── Slab data ────────────────────────────────────────────────────────────────
// x/y: percentage positions within the section
// size: scale multiplier applied to BASE_W × BASE_H (120 × 170px)
// blur: applied only to the slab card, not the data chip
// mobile: false → hidden on screens ≤ 768px (shows 4 slabs on mobile)
const BASE_W = 120;
const BASE_H = 170;

const SLABS = [
  {
    id: 1, grade: 'PSA 10', grader: 'PSA',
    name: 'Shadowless Zard',  price: '$45,000', change: '▲ 12.4%', positive: true,
    x: 5,  y: 10, size: 1.35, blur: 1.0,
    anim: 'tf-float-1', duration: '11s', delay: '0s',
    mobile: true,
  },
  {
    id: 2, grade: 'BGS 9.5', grader: 'BGS',
    name: 'Gold Star Espeon', price: '$24,800', change: '▲ 4.2%',  positive: true,
    x: 21, y: 57, size: 0.75, blur: 0,
    anim: 'tf-float-2', duration: '9s',  delay: '1.5s',
    mobile: false,
  },
  {
    id: 3, grade: 'CGC 10',  grader: 'CGC',
    name: 'Alt Art Charizard', price: '$6,300', change: '▲ 2.1%', positive: true,
    x: 37, y: 6,  size: 1.1,  blur: 0.5,
    anim: 'tf-float-3', duration: '13s', delay: '3s',
    mobile: true,
  },
  {
    id: 4, grade: 'PSA 9',   grader: 'PSA',
    name: 'JP Trophy Card',  price: '$3,200',  change: '▼ 0.8%',  positive: false,
    x: 54, y: 52, size: 0.82, blur: 0,
    anim: 'tf-float-4', duration: '10s', delay: '0.8s',
    mobile: false,
  },
  {
    id: 5, grade: 'BGS 10',  grader: 'BGS',
    name: 'Trophy Card',     price: '$12,450', change: '▲ 8.7%',  positive: true,
    x: 67, y: 10, size: 1.4,  blur: 1.5,
    anim: 'tf-float-5', duration: '12s', delay: '2s',
    mobile: true,
  },
  {
    id: 6, grade: 'CGC 9.5', grader: 'CGC',
    name: 'Eeveelution Set', price: '$1,575',  change: '▲ 1.3%',  positive: true,
    x: 82, y: 54, size: 0.78, blur: 0,
    anim: 'tf-float-6', duration: '8s',  delay: '4s',
    mobile: false,
  },
  {
    id: 7, grade: 'PSA 10',  grader: 'PSA',
    name: 'Base Set Holo',   price: '$890',    change: '▼ 0.3%',  positive: false,
    x: 30, y: 35, size: 1.0,  blur: 0,
    anim: 'tf-float-7', duration: '14s', delay: '1s',
    mobile: true,
  },
];

// ─── Decorative SVG chart paths ───────────────────────────────────────────────
// viewBox: 0 0 1440 400. Three smooth curves at different vertical heights.
const CHART_PATHS = [
  // Primary — mid-section
  'M 0 200 C 80 183, 170 218, 300 198 C 430 178, 510 212, 640 197 ' +
  'C 770 182, 855 210, 980 191 C 1105 172, 1220 200, 1340 184 ' +
  'C 1400 176, 1430 188, 1440 183',

  // Secondary — lower
  'M 0 265 C 100 250, 210 278, 360 260 C 510 242, 590 272, 710 257 ' +
  'C 830 242, 950 268, 1070 252 C 1190 236, 1320 261, 1440 248',

  // Tertiary — upper
  'M 0 138 C 130 120, 250 156, 400 138 C 550 120, 630 152, 770 133 ' +
  'C 910 114, 1040 145, 1180 127 C 1300 113, 1390 136, 1440 124',
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function TradingFloor() {
  return (
    <>
      <style>{STYLES}</style>

      <section
        className="tf-section"
        aria-label="Trading floor visualization"
      >

        {/* ── Background: decorative chart lines ─────────────────────────── */}
        <svg
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
        >
          {CHART_PATHS.map((d, i) => (
            <path
              key={i}
              d={d}
              stroke="#2E75B6"
              strokeWidth={i === 0 ? 1.5 : 1}
              fill="none"
              strokeDasharray="2200"
              strokeDashoffset="2200"
              className={`tf-chart-path-${i + 1}`}
            />
          ))}
        </svg>

        {/* ── Ambient radial vignette — pulls attention toward center ─────── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 85% 80% at 50% 50%, transparent 40%, rgba(7, 13, 25, 0.65) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* ── Section heading ─────────────────────────────────────────────── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '26px',
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'rgba(245, 245, 247, 0.38)',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          The Market, Visualized
        </div>

        {/* ── Floating slabs ──────────────────────────────────────────────── */}
        {SLABS.map((slab) => {
          const w = Math.round(BASE_W * slab.size);
          const h = Math.round(BASE_H * slab.size);
          const headerH = Math.round(h * 0.27);

          // Scale text inside each slab proportionally, with readable minimums
          const gradeSize   = `${Math.max(9,  Math.round(12 * Math.min(slab.size, 1.2)))}px`;
          const graderSize  = `${Math.max(7,  Math.round( 8 * Math.min(slab.size, 1.1)))}px`;
          const chipFontSz  = slab.size < 0.9 ? '8px' : '9px';

          return (
            <div
              key={slab.id}
              className={slab.mobile ? '' : 'tf-slab-desktop-only'}
              style={{
                position: 'absolute',
                left: `${slab.x}%`,
                top: `${slab.y}%`,
                animation: `${slab.anim} ${slab.duration} ease-in-out ${slab.delay} infinite`,
                willChange: 'transform',
              }}
            >

              {/* Slab card — blur applied here only, NOT to the chip */}
              <div
                style={{
                  width: `${w}px`,
                  height: `${h}px`,
                  borderRadius: '7px',
                  border: '1px solid rgba(192, 192, 192, 0.32)',
                  boxShadow:
                    '0 14px 44px rgba(0, 0, 0, 0.6), ' +
                    '0 2px 8px rgba(0, 0, 0, 0.4)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  filter: slab.blur > 0 ? `blur(${slab.blur}px)` : 'none',
                }}
              >

                {/* Header strip — grader + grade */}
                <div
                  style={{
                    height: `${headerH}px`,
                    flexShrink: 0,
                    background:
                      'linear-gradient(180deg, rgba(7, 16, 38, 0.98) 0%, rgba(12, 24, 52, 0.96) 100%)',
                    borderBottom: '1px solid rgba(192, 192, 192, 0.22)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '1px',
                    padding: '0 6px',
                  }}
                >
                  <div
                    style={{
                      fontSize: gradeSize,
                      fontWeight: 800,
                      color: '#F5F5F7',
                      letterSpacing: '0.03em',
                      lineHeight: 1,
                    }}
                  >
                    {slab.grade}
                  </div>
                  <div
                    style={{
                      fontSize: graderSize,
                      fontWeight: 600,
                      color: 'rgba(192, 192, 192, 0.58)',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {slab.grader}
                  </div>
                </div>

                {/* Window / case area — the "card visible through the slab" zone */}
                <div
                  style={{
                    flex: 1,
                    position: 'relative',
                    background:
                      'linear-gradient(158deg, rgba(22, 40, 74, 0.42) 0%, rgba(8, 15, 30, 0.68) 100%)',
                    backdropFilter: 'blur(6px)',
                    WebkitBackdropFilter: 'blur(6px)',
                  }}
                >
                  {/* Radial glow — simulates light passing through the case */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'radial-gradient(ellipse at 50% 30%, rgba(46, 117, 182, 0.1) 0%, transparent 72%)',
                    }}
                  />
                  {/* Top-edge reflection line */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: '8%',
                      width: '84%',
                      height: '1px',
                      background:
                        'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.07), transparent)',
                    }}
                  />
                </div>

              </div>{/* end slab card */}

              {/* Data chip — positioned below the slab, intentionally NOT blurred */}
              <div
                style={{
                  marginTop: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  background: 'rgba(9, 17, 30, 0.93)',
                  border: '1px solid rgba(192, 192, 192, 0.18)',
                  borderRadius: '20px',
                  padding: '3px 9px 3px 6px',
                  width: 'max-content',
                  whiteSpace: 'nowrap',
                }}
              >
                {/* Pulsing live-data indicator */}
                <div
                  style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: '#4ADE80',
                    flexShrink: 0,
                    animation: `tf-pulse-dot ${1.7 + slab.id * 0.38}s ease-in-out infinite`,
                  }}
                />

                {/* Card name */}
                <span
                  style={{
                    fontSize: chipFontSz,
                    fontWeight: 500,
                    color: 'rgba(245, 245, 247, 0.75)',
                  }}
                >
                  {slab.name}
                </span>

                {/* Price */}
                <span
                  style={{
                    fontSize: chipFontSz,
                    fontWeight: 700,
                    color: '#F5F5F7',
                  }}
                >
                  {slab.price}
                </span>

                {/* Percentage change */}
                <span
                  style={{
                    fontSize: chipFontSz,
                    fontWeight: 600,
                    color: slab.positive ? '#4ADE80' : '#F87171',
                  }}
                >
                  {slab.change}
                </span>
              </div>

            </div>
          );
        })}

      </section>
    </>
  );
}
