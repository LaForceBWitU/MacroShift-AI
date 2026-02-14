import React, { useState, useEffect, useRef, useMemo } from 'react';

// ── Easing helpers ──────────────────────────────────────────────
function easeOutCubic(t) {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
}
function easeOutQuart(t) {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);
}
function easeInOutCubic(t) {
  const c = Math.min(1, Math.max(0, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}
function lerp(a, b, t) {
  return a + (b - a) * Math.min(1, Math.max(0, t));
}
function clamp01(t) {
  return Math.min(1, Math.max(0, t));
}

// ── Constants ───────────────────────────────────────────────────
const LOOP_MS = 12000;
const GREEN = '#22c55e';
const YELLOW = '#eab308';
const RED = '#ef4444';
const BG = '#0a0a0a';
const CARD_BG = '#141414';
const SUBTLE = '#1e1e1e';
const DIM = '#666666';
const BRIGHT = '#ffffff';

const CATEGORIES = [
  { label: 'Hook Strength', score: 78, color: GREEN },
  { label: 'Pacing', score: 85, color: GREEN },
  { label: 'Content Density', score: 72, color: GREEN },
  { label: 'Text / Caption', score: 90, color: GREEN },
  { label: 'Visual Quality', score: 82, color: GREEN },
  { label: 'Ending', score: 88, color: GREEN },
];

const FEEDBACK_LINES = [
  '0.0–1.8s: Hook lacks identity targeting — add a niche callout',
  '12.4–15.0s: Pacing stall detected — cut 2 seconds here',
  '34.2s: Strong payoff — loop trigger is working',
];

const TREND_POINTS = [
  { x: 0, y: 52 },
  { x: 1, y: 58 },
  { x: 2, y: 55 },
  { x: 3, y: 67 },
  { x: 4, y: 74 },
  { x: 5, y: 84 },
];

// ── CSS keyframes (injected once) ───────────────────────────────
const KEYFRAMES = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

@keyframes rmx-pulse {
  0%, 100% { box-shadow: 0 0 15px rgba(34,197,94,0.15), inset 0 0 15px rgba(34,197,94,0.05); }
  50%      { box-shadow: 0 0 30px rgba(34,197,94,0.35), inset 0 0 30px rgba(34,197,94,0.10); }
}
@keyframes rmx-scan-glow {
  0%, 100% { opacity: 0.7; }
  50%      { opacity: 1; }
}
@keyframes rmx-dot-blink {
  0%, 20%  { opacity: 0; }
  40%, 100% { opacity: 1; }
}
@keyframes rmx-last-dot {
  0%, 100% { transform: scale(1); opacity: 1; }
  50%      { transform: scale(1.8); opacity: 0.6; }
}
`;

// ═══════════════════════════════════════════════════════════════
// Main Component
// ═══════════════════════════════════════════════════════════════
export default function RetentionMaxAIDemo() {
  const [elapsed, setElapsed] = useState(0);
  const rafRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    const tick = (now) => {
      if (!startRef.current) startRef.current = now;
      setElapsed((now - startRef.current) % LOOP_MS);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const t = elapsed;

  // Scene opacity helper — smooth fade in/out per scene
  const vis = (start, end, fadeIn = 350, fadeOut = 350) => {
    if (t < start) return 0;
    if (t < start + fadeIn) return (t - start) / fadeIn;
    if (t <= end - fadeOut) return 1;
    if (t <= end) return (end - t) / fadeOut;
    return 0;
  };

  // Global fade‐out at the very end of the loop
  const globalAlpha = t > 11000 ? clamp01((LOOP_MS - t) / 1000) : 1;

  // ── Shared inline style shortcuts ──
  const abs = (extra = {}) => ({
    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', ...extra,
  });
  const center = { display: 'flex', alignItems: 'center', justifyContent: 'center' };
  const font = (size, weight = 400, color = BRIGHT) => ({
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: size,
    fontWeight: weight,
    color,
    lineHeight: 1.4,
    margin: 0,
  });

  // ════════════════════════════════════════════════════════════
  // Scene 1 — Upload (0 → 2 000 ms)
  // ════════════════════════════════════════════════════════════
  const renderUpload = () => {
    const o = vis(0, 2200, 300, 300);
    if (o === 0) return null;

    // Card slides from off‐screen left → center of drop zone
    const slideProgress = easeOutQuart(clamp01(t / 1200));
    const cardX = lerp(-160, 0, slideProgress);

    // At 1.4 s the card "snaps" — small bounce
    const snapT = clamp01((t - 1200) / 400);
    const snapScale = snapT > 0 ? 1 + 0.06 * Math.sin(snapT * Math.PI) : 1;

    // Drop zone pulse
    const dropZoneActive = t > 800;

    return (
      <div style={{ ...abs(), opacity: o, ...center, flexDirection: 'column', gap: 16 }}>
        {/* Title */}
        <p style={{ ...font(11, 500, DIM), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4 }}>
          Upload Your Video
        </p>

        {/* Drop zone */}
        <div style={{
          width: 200,
          height: 260,
          border: `2px dashed ${dropZoneActive ? GREEN : '#333'}`,
          borderRadius: 14,
          ...center,
          flexDirection: 'column',
          position: 'relative',
          transition: 'border-color 0.4s ease',
          animation: dropZoneActive ? 'rmx-pulse 2s ease-in-out infinite' : 'none',
        }}>
          {/* Video card */}
          <div style={{
            width: 120,
            height: 213,
            background: 'linear-gradient(165deg, #1c1c2e 0%, #12121f 50%, #0d0d18 100%)',
            borderRadius: 10,
            transform: `translateX(${cardX}px) scale(${snapScale})`,
            boxShadow: snapT > 0 ? '0 8px 32px rgba(34,197,94,0.15)' : '0 4px 20px rgba(0,0,0,0.5)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            transition: 'box-shadow 0.3s ease',
            overflow: 'hidden',
            position: 'relative',
          }}>
            {/* Fake play icon */}
            <div style={{
              width: 0,
              height: 0,
              borderLeft: '14px solid rgba(255,255,255,0.7)',
              borderTop: '9px solid transparent',
              borderBottom: '9px solid transparent',
              marginLeft: 4,
            }} />
            {/* Duration badge */}
            <span style={{ ...font(9, 600, 'rgba(255,255,255,0.5)'), letterSpacing: 1 }}>0:42</span>
            {/* Fake thumbnail lines */}
            <div style={{ position: 'absolute', bottom: 12, left: 12, right: 12 }}>
              <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2, marginBottom: 4 }} />
              <div style={{ height: 3, width: '60%', background: 'rgba(255,255,255,0.06)', borderRadius: 2 }} />
            </div>
          </div>

          {/* Drop label under the card */}
          {t < 1000 && (
            <p style={{
              ...font(9, 400, '#555'),
              position: 'absolute',
              bottom: 10,
              opacity: clamp01(1 - t / 1000),
            }}>
              drag & drop
            </p>
          )}
        </div>

        {/* Snap confirmation */}
        {snapT > 0 && (
          <p style={{
            ...font(11, 600, GREEN),
            opacity: easeOutCubic(snapT),
            transform: `translateY(${lerp(6, 0, snapT)}px)`,
          }}>
            Video received
          </p>
        )}
      </div>
    );
  };

  // ════════════════════════════════════════════════════════════
  // Scene 2 — Analyzing (2 000 → 4 200 ms)
  // ════════════════════════════════════════════════════════════
  const renderAnalyzing = () => {
    const o = vis(1900, 4200, 400, 350);
    if (o === 0) return null;

    const sceneT = clamp01((t - 2000) / 2000); // 0 → 1 over 2 s
    const scanY = easeInOutCubic(sceneT) * 190;   // scan line travels 190 px

    // Thumbnails reveal (staggered)
    const thumbCount = 5;

    return (
      <div style={{ ...abs(), opacity: o, ...center, flexDirection: 'column', gap: 14 }}>
        <p style={{ ...font(11, 500, DIM), letterSpacing: 2, textTransform: 'uppercase' }}>
          Analyzing
        </p>

        {/* Video card with scan line */}
        <div style={{
          width: 120,
          height: 213,
          background: 'linear-gradient(165deg, #1c1c2e 0%, #12121f 50%, #0d0d18 100%)',
          borderRadius: 10,
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 0 30px rgba(34,197,94,0.1)',
        }}>
          {/* Scan line */}
          <div style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: scanY,
            height: 3,
            background: `linear-gradient(90deg, transparent 0%, ${GREEN} 30%, ${GREEN} 70%, transparent 100%)`,
            boxShadow: `0 0 16px ${GREEN}, 0 0 40px rgba(34,197,94,0.3)`,
            animation: 'rmx-scan-glow 0.8s ease-in-out infinite',
            zIndex: 2,
          }} />
          {/* Scanned area overlay */}
          <div style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: scanY,
            background: 'rgba(34,197,94,0.04)',
            zIndex: 1,
          }} />
        </div>

        {/* Timeline thumbnails */}
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {Array.from({ length: thumbCount }).map((_, i) => {
            const thumbT = clamp01((sceneT - i * 0.15) / 0.2);
            return (
              <div key={i} style={{
                width: 32,
                height: 20,
                borderRadius: 3,
                background: thumbT > 0
                  ? `linear-gradient(135deg, #1a1a2e ${i * 10}%, #16162a 100%)`
                  : '#1a1a1a',
                border: `1px solid ${thumbT > 0 ? 'rgba(34,197,94,0.3)' : '#222'}`,
                opacity: 0.3 + thumbT * 0.7,
                transform: `scale(${lerp(0.8, 1, thumbT)})`,
                transition: 'opacity 0.2s, transform 0.2s',
              }} />
            );
          })}
        </div>

        {/* Analyzing text */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <p style={{ ...font(11, 500, '#aaa') }}>
            RetentionMaxAI is analyzing your retention
          </p>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{
              ...font(11, 500, '#aaa'),
              animation: 'rmx-dot-blink 1.2s ease-in-out infinite',
              animationDelay: `${i * 0.3}s`,
            }}>.</span>
          ))}
        </div>
      </div>
    );
  };

  // ════════════════════════════════════════════════════════════
  // Scene 3 — Score Reveal (4 000 → 7 200 ms)
  // ════════════════════════════════════════════════════════════
  const renderScore = () => {
    const o = vis(3900, 7300, 400, 400);
    if (o === 0) return null;

    const sceneT = clamp01((t - 4000) / 3000); // 0→1 over 3 s

    // Card flip: 0→0.15 (0→0.45 s) is the flip
    const flipT = clamp01(sceneT / 0.15);
    const flipDeg = easeOutCubic(flipT) * 180;
    const showBack = flipDeg > 90;

    // Score count-up: starts at 0.15, ends at 0.5
    const scoreT = easeOutCubic(clamp01((sceneT - 0.15) / 0.35));
    const scoreVal = Math.round(scoreT * 84);

    // SVG ring
    const circumference = 2 * Math.PI * 38;
    const scoreOffset = circumference * (1 - (scoreVal / 100));

    // Verdict fade
    const verdictT = clamp01((sceneT - 0.45) / 0.12);

    // Bar stagger: 6 bars from sceneT 0.50 → 0.95
    const barStart = 0.50;
    const barSpan = 0.075;

    return (
      <div style={{ ...abs(), opacity: o, display: 'flex', padding: '30px 32px', gap: 28 }}>
        {/* Left: flipping card → score ring */}
        <div style={{
          width: 180,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: 600,
          flexShrink: 0,
        }}>
          <div style={{
            width: 140,
            height: 200,
            position: 'relative',
            transformStyle: 'preserve-3d',
            transform: `rotateY(${flipDeg}deg)`,
          }}>
            {/* Front — video card */}
            <div style={{
              ...abs(),
              backfaceVisibility: 'hidden',
              background: 'linear-gradient(165deg, #1c1c2e 0%, #12121f 50%, #0d0d18 100%)',
              borderRadius: 10,
              display: showBack ? 'none' : 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <div style={{
                width: 0,
                height: 0,
                borderLeft: '14px solid rgba(255,255,255,0.6)',
                borderTop: '9px solid transparent',
                borderBottom: '9px solid transparent',
                marginLeft: 4,
              }} />
            </div>

            {/* Back — score card */}
            <div style={{
              ...abs(),
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background: CARD_BG,
              borderRadius: 10,
              border: '1px solid #222',
              display: showBack ? 'flex' : 'none',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: 16,
            }}>
              {/* Score ring */}
              <svg width={90} height={90} viewBox="0 0 90 90">
                <circle cx={45} cy={45} r={38} fill="none" stroke="#1a1a1a" strokeWidth={5} />
                <circle
                  cx={45} cy={45} r={38}
                  fill="none"
                  stroke={GREEN}
                  strokeWidth={5}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={scoreOffset}
                  transform="rotate(-90 45 45)"
                  style={{ filter: `drop-shadow(0 0 6px ${GREEN})` }}
                />
                <text x={45} y={49} textAnchor="middle" style={{
                  fill: BRIGHT,
                  fontSize: 24,
                  fontWeight: 700,
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {scoreVal}
                </text>
              </svg>

              {/* Verdict */}
              <p style={{
                ...font(13, 700, GREEN),
                opacity: verdictT,
                transform: `translateY(${lerp(8, 0, verdictT)}px)`,
                textAlign: 'center',
                whiteSpace: 'nowrap',
              }}>
                Certified Heater 🔥
              </p>

              <p style={{
                ...font(8, 400, DIM),
                opacity: verdictT * 0.7,
                textTransform: 'uppercase',
                letterSpacing: 1.5,
              }}>
                Retention Score
              </p>
            </div>
          </div>
        </div>

        {/* Right: category bars */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 10,
          minWidth: 0,
        }}>
          <p style={{
            ...font(10, 600, DIM),
            textTransform: 'uppercase',
            letterSpacing: 2,
            marginBottom: 4,
            opacity: clamp01((sceneT - 0.45) / 0.1),
          }}>
            Category Breakdown
          </p>

          {CATEGORIES.map((cat, i) => {
            const barT = easeOutCubic(clamp01((sceneT - (barStart + i * barSpan)) / 0.15));
            const barWidth = barT * cat.score;
            const barColor = cat.score >= 80 ? GREEN : cat.score >= 60 ? YELLOW : RED;

            return (
              <div key={cat.label} style={{
                opacity: barT > 0 ? 0.2 + barT * 0.8 : 0,
                transform: `translateX(${lerp(-12, 0, barT)}px)`,
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 3,
                }}>
                  <span style={{ ...font(9, 500, '#bbb') }}>{cat.label}</span>
                  <span style={{ ...font(9, 700, barColor) }}>{Math.round(barWidth)}</span>
                </div>
                <div style={{
                  height: 6,
                  background: '#1a1a1a',
                  borderRadius: 3,
                  overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%',
                    width: `${barWidth}%`,
                    background: `linear-gradient(90deg, ${barColor}cc, ${barColor})`,
                    borderRadius: 3,
                    boxShadow: barT > 0.5 ? `0 0 8px ${barColor}44` : 'none',
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // ════════════════════════════════════════════════════════════
  // Scene 4 — Feedback (7 000 → 9 200 ms)
  // ════════════════════════════════════════════════════════════
  const renderFeedback = () => {
    const o = vis(6900, 9300, 400, 400);
    if (o === 0) return null;

    const sceneT = clamp01((t - 7000) / 2000);

    return (
      <div style={{ ...abs(), opacity: o, display: 'flex', flexDirection: 'column', padding: '36px 40px', justifyContent: 'center' }}>
        <p style={{
          ...font(10, 600, DIM),
          textTransform: 'uppercase',
          letterSpacing: 2,
          marginBottom: 16,
          opacity: clamp01(sceneT / 0.08),
        }}>
          Actionable Feedback
        </p>

        {FEEDBACK_LINES.map((line, i) => {
          const lineStart = 0.08 + i * 0.28;
          const lineT = clamp01((sceneT - lineStart) / 0.25);
          // Typewriter: reveal characters based on lineT
          const charsToShow = Math.floor(lineT * line.length);
          const displayText = line.slice(0, charsToShow);

          // Color the timestamp portion
          const colonIdx = line.indexOf(':');
          const timestamp = line.slice(0, colonIdx + 1);
          const rest = line.slice(colonIdx + 1);

          const isPositive = line.includes('Strong payoff');
          const bulletColor = isPositive ? GREEN : YELLOW;

          return (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
              marginBottom: 14,
              opacity: lineT > 0 ? 1 : 0,
            }}>
              {/* Bullet dot */}
              <div style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: bulletColor,
                marginTop: 6,
                flexShrink: 0,
                boxShadow: `0 0 6px ${bulletColor}66`,
              }} />

              {/* Text with typewriter */}
              <p style={{ ...font(12, 400, '#ccc'), margin: 0 }}>
                {charsToShow <= colonIdx + 1 ? (
                  <span style={{ color: bulletColor, fontWeight: 600, fontFamily: "'Inter', monospace" }}>
                    {displayText}
                  </span>
                ) : (
                  <>
                    <span style={{ color: bulletColor, fontWeight: 600, fontFamily: "'Inter', monospace" }}>
                      {timestamp}
                    </span>
                    <span>{displayText.slice(colonIdx + 1)}</span>
                  </>
                )}
                {/* Blinking cursor */}
                {lineT > 0 && lineT < 1 && (
                  <span style={{
                    display: 'inline-block',
                    width: 1.5,
                    height: 14,
                    background: bulletColor,
                    marginLeft: 1,
                    verticalAlign: 'text-bottom',
                    animation: 'rmx-dot-blink 0.8s step-end infinite',
                  }} />
                )}
              </p>
            </div>
          );
        })}
      </div>
    );
  };

  // ════════════════════════════════════════════════════════════
  // Scene 5 — Trend Chart (9 000 → 11 200 ms)
  // ════════════════════════════════════════════════════════════
  const renderTrend = () => {
    const o = vis(8800, 11500, 500, 500);
    if (o === 0) return null;

    const sceneT = clamp01((t - 9000) / 2000);

    // Chart dimensions within the 600×400 container
    const chartLeft = 60;
    const chartTop = 60;
    const chartW = 480;
    const chartH = 240;

    // Map data points to SVG coords
    const minY = 40;
    const maxY = 90;
    const points = TREND_POINTS.map((p, i) => ({
      x: chartLeft + (i / (TREND_POINTS.length - 1)) * chartW,
      y: chartTop + chartH - ((p.y - minY) / (maxY - minY)) * chartH,
    }));

    // Build SVG path
    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

    // Area fill path (closed to bottom)
    const areaD = pathD
      + ` L ${points[points.length - 1].x} ${chartTop + chartH}`
      + ` L ${points[0].x} ${chartTop + chartH} Z`;

    // Line draw progress
    const drawT = easeOutCubic(sceneT);

    // Total path length (approximate)
    let totalLen = 0;
    for (let i = 1; i < points.length; i++) {
      const dx = points[i].x - points[i - 1].x;
      const dy = points[i].y - points[i - 1].y;
      totalLen += Math.sqrt(dx * dx + dy * dy);
    }
    const dashOffset = totalLen * (1 - drawT);

    // Y axis labels
    const yLabels = [40, 50, 60, 70, 80, 90];

    return (
      <div style={{ ...abs(), opacity: o }}>
        <svg width={600} height={400} style={{ position: 'absolute', top: 0, left: 0 }}>
          <defs>
            <linearGradient id="rmx-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={GREEN} stopOpacity={0.25} />
              <stop offset="100%" stopColor={GREEN} stopOpacity={0.02} />
            </linearGradient>
            <clipPath id="rmx-area-clip">
              <rect x={chartLeft} y={chartTop} width={chartW * drawT} height={chartH + 2} />
            </clipPath>
            <clipPath id="rmx-line-clip">
              <rect x={chartLeft} y={0} width={chartW * drawT} height={400} />
            </clipPath>
          </defs>

          {/* Title */}
          <text x={chartLeft} y={38} style={{
            fill: '#999',
            fontSize: 11,
            fontWeight: 600,
            fontFamily: "'Inter', sans-serif",
            letterSpacing: '2px',
            textTransform: 'uppercase',
          }}>
            Your Retention Trend
          </text>

          {/* Grid lines */}
          {yLabels.map((val) => {
            const yPos = chartTop + chartH - ((val - minY) / (maxY - minY)) * chartH;
            return (
              <g key={val}>
                <line
                  x1={chartLeft} y1={yPos} x2={chartLeft + chartW} y2={yPos}
                  stroke="#1a1a1a" strokeWidth={1}
                />
                <text x={chartLeft - 8} y={yPos + 4} textAnchor="end" style={{
                  fill: '#444',
                  fontSize: 9,
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {val}
                </text>
              </g>
            );
          })}

          {/* X axis labels */}
          {TREND_POINTS.map((p, i) => (
            <text
              key={i}
              x={chartLeft + (i / (TREND_POINTS.length - 1)) * chartW}
              y={chartTop + chartH + 20}
              textAnchor="middle"
              style={{
                fill: '#444',
                fontSize: 9,
                fontFamily: "'Inter', sans-serif",
                opacity: clamp01((drawT - i / TREND_POINTS.length) * 3),
              }}
            >
              Video {i + 1}
            </text>
          ))}

          {/* Area fill */}
          <path d={areaD} fill="url(#rmx-area-grad)" clipPath="url(#rmx-area-clip)" />

          {/* Line */}
          <path
            d={pathD}
            fill="none"
            stroke={GREEN}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={totalLen}
            strokeDashoffset={dashOffset}
            style={{ filter: `drop-shadow(0 0 4px ${GREEN}66)` }}
          />

          {/* Data dots */}
          {points.map((p, i) => {
            const dotT = clamp01((drawT - i / (points.length - 1)) * (points.length));
            const isLast = i === points.length - 1;
            if (dotT <= 0) return null;
            return (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r={4} fill={BG} stroke={GREEN} strokeWidth={2}
                  style={{
                    opacity: dotT,
                    filter: isLast && dotT >= 1 ? `drop-shadow(0 0 8px ${GREEN})` : 'none',
                  }}
                />
                {isLast && dotT >= 1 && (
                  <>
                    <circle cx={p.x} cy={p.y} r={4} fill="none" stroke={GREEN} strokeWidth={2}
                      style={{ animation: 'rmx-last-dot 1.5s ease-in-out infinite', transformOrigin: `${p.x}px ${p.y}px` }}
                    />
                    {/* Score label on last dot */}
                    <text x={p.x} y={p.y - 14} textAnchor="middle" style={{
                      fill: GREEN,
                      fontSize: 11,
                      fontWeight: 700,
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      {TREND_POINTS[i].y}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  // ════════════════════════════════════════════════════════════
  // Render
  // ════════════════════════════════════════════════════════════
  return (
    <div style={{
      width: 600,
      height: 400,
      backgroundColor: BG,
      borderRadius: 12,
      overflow: 'hidden',
      position: 'relative',
      opacity: globalAlpha,
      boxShadow: '0 4px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)',
    }}>
      <style>{KEYFRAMES}</style>

      {/* Subtle background noise / grid */}
      <div style={{
        ...abs(),
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* Watermark / brand */}
      <div style={{
        position: 'absolute',
        top: 12,
        right: 16,
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        gap: 6,
      }}>
        <div style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: GREEN,
          boxShadow: `0 0 8px ${GREEN}88`,
        }} />
        <span style={{ ...font(10, 700, '#555'), letterSpacing: 1.5 }}>
          RetentionMaxAI
        </span>
      </div>

      {/* Scenes */}
      {renderUpload()}
      {renderAnalyzing()}
      {renderScore()}
      {renderFeedback()}
      {renderTrend()}
    </div>
  );
}
