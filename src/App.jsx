import React, { useState, useEffect, useRef, useCallback } from 'react';

// ╔═══════════════════════════════════════════════════════════════════════════════════╗
// ║  QWORKS — OPERATIONS CENTER v6.0                                                   ║
// ║  "You won't know we were here. You'll just notice the week got quieter."          ║
// ║  Balanced: Atmosphere + Clarity                                                    ║
// ╚═══════════════════════════════════════════════════════════════════════════════════╝

// ═══════════════════════════════════════════════════════════════
// HOOKS
// ═══════════════════════════════════════════════════════════════

const useInView = (options = {}) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        if (options.once !== false) observer.unobserve(entry.target);
      }
    }, { threshold: options.threshold || 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, isInView];
};

const useGlitch = () => {
  const [glitching, setGlitching] = useState(false);
  const trigger = useCallback(() => {
    setGlitching(true);
    setTimeout(() => setGlitching(false), 300);
  }, []);
  return [glitching, trigger];
};

const useTimer = (initialTime) => {
  const [time, setTime] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning && time > 0) {
      interval = setInterval(() => setTime(t => t - 1), 1000);
    } else if (time === 0 && isRunning) {
      setIsRunning(false);
      setIsComplete(true);
    }
    return () => clearInterval(interval);
  }, [isRunning, time]);

  return { time, isRunning, isComplete, start: () => setIsRunning(true), pause: () => setIsRunning(false), reset: () => { setTime(initialTime); setIsRunning(false); setIsComplete(false); } };
};

// ═══════════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════════

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');

  :root {
    --bg-void: #030304;
    --bg-primary: #070709;
    --bg-secondary: #0c0c0f;
    --bg-tertiary: #111114;
    --bg-card: #131316;
    --bg-elevated: #1a1a1e;

    --accent-amber: #f59e0b;
    --accent-amber-dim: #b45309;
    --accent-amber-glow: rgba(245, 158, 11, 0.15);
    --accent-amber-bright: #fcd34d;

    --accent-red: #ef4444;
    --accent-red-dim: #b91c1c;
    --accent-red-glow: rgba(239, 68, 68, 0.15);

    --accent-green: #22c55e;
    --accent-green-dim: #15803d;
    --accent-green-glow: rgba(34, 197, 94, 0.15);
    --terminal-green: #4ade80;

    --accent-blue: #3b82f6;
    --accent-cyan: #22d3ee;

    --text-primary: #e4e4e7;
    --text-secondary: #a1a1aa;
    --text-muted: #71717a;
    --text-dim: #52525b;
    --text-ghost: #3f3f46;

    --border-color: #27272a;
    --border-dim: #1f1f23;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }

  body {
    font-family: 'Inter', -apple-system, sans-serif;
    background: var(--bg-void);
    color: var(--text-primary);
    line-height: 1.6;
    overflow-x: hidden;
  }

  /* ═══════════════ ATMOSPHERE ═══════════════ */

  .ops-container { position: relative; min-height: 100vh; }

  .scanlines {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9999;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0, 0, 0, 0.08) 2px,
      rgba(0, 0, 0, 0.08) 4px
    );
    opacity: 0.4;
  }

  .vignette {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9997;
    background: radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(0,0,0,0.4) 100%);
  }

  .grid-overlay {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    opacity: 0.3;
    background-image:
      linear-gradient(rgba(59, 130, 246, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(59, 130, 246, 0.03) 1px, transparent 1px);
    background-size: 60px 60px;
  }

  .glow-amber {
    position: fixed;
    width: 500px;
    height: 500px;
    background: var(--accent-amber);
    border-radius: 50%;
    filter: blur(150px);
    opacity: 0.06;
    top: -10%;
    left: -5%;
    pointer-events: none;
    z-index: 0;
    animation: pulse-slow 8s ease-in-out infinite;
  }

  .glow-green {
    position: fixed;
    width: 400px;
    height: 400px;
    background: var(--terminal-green);
    border-radius: 50%;
    filter: blur(150px);
    opacity: 0.04;
    bottom: 10%;
    right: -5%;
    pointer-events: none;
    z-index: 0;
    animation: pulse-slow 10s ease-in-out infinite reverse;
  }

  @keyframes pulse-slow {
    0%, 100% { opacity: 0.04; transform: scale(1); }
    50% { opacity: 0.08; transform: scale(1.1); }
  }

  /* ═══════════════ NAVIGATION ═══════════════ */

  .nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    background: rgba(3, 3, 4, 0.92);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border-dim);
  }

  .nav::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--accent-amber), transparent);
    opacity: 0.5;
  }

  .nav-inner {
    max-width: 1300px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 76px;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 14px;
    cursor: pointer;
    transition: all 0.3s;
  }

  .logo:hover { filter: brightness(1.1); }

  .logo-mark {
    width: 48px;
    height: 48px;
    background: linear-gradient(135deg, var(--accent-amber), var(--accent-amber-dim));
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 700;
    font-size: 26px;
    color: var(--bg-void);
    position: relative;
    box-shadow: 0 0 30px var(--accent-amber-glow);
  }

  .logo-mark::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 6px;
    right: 6px;
    height: 2px;
    background: var(--bg-void);
    opacity: 0.15;
    transform: translateY(-50%);
  }

  .logo-text-group { display: flex; flex-direction: column; }

  .logo-text {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 600;
    font-size: 20px;
    letter-spacing: -0.5px;
  }

  .logo-subtitle {
    font-family: 'JetBrains Mono', monospace;
    font-size: 9px;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: var(--text-dim);
    margin-top: 2px;
  }

  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    background: var(--accent-green-glow);
    border: 1px solid var(--accent-green-dim);
    border-radius: 20px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--accent-green);
    margin-left: 16px;
  }

  .status-badge::before {
    content: '';
    width: 6px;
    height: 6px;
    background: var(--accent-green);
    border-radius: 50%;
    animation: blink 2s ease-in-out infinite;
  }

  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }

  .nav-links {
    display: flex;
    gap: 4px;
    background: var(--bg-secondary);
    padding: 6px;
    border-radius: 12px;
    border: 1px solid var(--border-dim);
  }

  .nav-link {
    padding: 10px 18px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-muted);
    background: none;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
    font-family: inherit;
  }

  .nav-link:hover { color: var(--text-primary); background: var(--bg-tertiary); }
  .nav-link.active { color: var(--accent-amber); background: var(--accent-amber-glow); }

  .mobile-toggle {
    display: none;
    width: 44px;
    height: 44px;
    background: var(--bg-tertiary);
    border: 1px solid var(--border-color);
    border-radius: 10px;
    cursor: pointer;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
  }

  .mobile-toggle span {
    width: 20px;
    height: 2px;
    background: var(--text-primary);
    transition: all 0.3s;
  }

  .mobile-toggle.open span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
  .mobile-toggle.open span:nth-child(2) { opacity: 0; }
  .mobile-toggle.open span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

  .mobile-menu {
    display: none;
    position: fixed;
    top: 76px;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(3, 3, 4, 0.98);
    backdrop-filter: blur(20px);
    padding: 24px;
    flex-direction: column;
    gap: 8px;
    z-index: 999;
  }

  .mobile-menu.open { display: flex; }

  .mobile-menu .nav-link {
    padding: 18px;
    font-size: 16px;
    border: 1px solid var(--border-color);
    border-radius: 10px;
    text-align: left;
  }

  @media (max-width: 900px) {
    .nav-links { display: none; }
    .mobile-toggle { display: flex; }
    .status-badge { display: none; }
  }

  /* ═══════════════ LAYOUT ═══════════════ */

  .main { padding-top: 76px; min-height: 100vh; position: relative; z-index: 2; }
  .section { padding: 100px 24px; max-width: 1200px; margin: 0 auto; }

  /* ═══════════════ TYPOGRAPHY ═══════════════ */

  .section-label {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: var(--accent-amber);
    margin-bottom: 20px;
    padding: 10px 16px;
    background: var(--accent-amber-glow);
    border: 1px solid rgba(245, 158, 11, 0.2);
    border-radius: 8px;
  }

  .section-label::before { content: '◈'; opacity: 0.6; }

  .section-title {
    font-size: clamp(28px, 4vw, 48px);
    font-weight: 700;
    line-height: 1.15;
    margin-bottom: 20px;
    letter-spacing: -1px;
  }

  .section-subtitle {
    font-size: 17px;
    color: var(--text-secondary);
    max-width: 600px;
    line-height: 1.7;
  }

  /* ═══════════════ CLASSIFIED ELEMENTS ═══════════════ */

  .classified-stamp {
    display: inline-block;
    padding: 12px 28px;
    border: 2px solid var(--accent-amber);
    color: var(--accent-amber);
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 3px;
    text-transform: uppercase;
    transform: rotate(-1deg);
    box-shadow: 0 0 20px var(--accent-amber-glow);
  }

  .top-secret-bar {
    background: repeating-linear-gradient(
      -45deg,
      var(--accent-amber-dim),
      var(--accent-amber-dim) 10px,
      var(--accent-amber) 10px,
      var(--accent-amber) 20px
    );
    color: var(--bg-void);
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 10px 20px;
    text-align: center;
  }

  /* ═══════════════ REVEAL ═══════════════ */

  .reveal {
    opacity: 0;
    transform: translateY(24px);
    transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* ═══════════════ CARDS ═══════════════ */

  .card {
    background: var(--bg-card);
    border: 1px solid var(--border-dim);
    border-radius: 16px;
    padding: 32px;
    transition: all 0.3s;
  }

  .card:hover {
    border-color: var(--border-color);
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
  }

  .card-glow:hover {
    box-shadow: 0 0 40px var(--accent-amber-glow), 0 12px 40px rgba(0, 0, 0, 0.4);
    border-color: rgba(245, 158, 11, 0.3);
  }

  /* ═══════════════ BUTTONS ═══════════════ */

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 14px 28px;
    font-size: 14px;
    font-weight: 600;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s;
    font-family: inherit;
    border: none;
  }

  .btn-primary {
    background: linear-gradient(135deg, var(--accent-amber), var(--accent-amber-dim));
    color: var(--bg-void);
    box-shadow: 0 4px 20px var(--accent-amber-glow);
  }

  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px var(--accent-amber-glow);
  }

  .btn-ghost {
    background: transparent;
    border: 1px solid var(--border-color);
    color: var(--text-secondary);
  }

  .btn-ghost:hover {
    border-color: var(--accent-amber);
    color: var(--accent-amber);
    background: var(--accent-amber-glow);
  }

  .btn-classified {
    background: var(--bg-tertiary);
    border: 1px solid var(--accent-amber-dim);
    color: var(--accent-amber);
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 1px;
  }

  .btn-classified:hover {
    background: var(--accent-amber-glow);
    border-color: var(--accent-amber);
  }

  /* ═══════════════ FORMS ═══════════════ */

  .form-field { margin-bottom: 20px; }

  .form-label {
    display: block;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-secondary);
    margin-bottom: 8px;
  }

  .form-input,
  .form-textarea {
    width: 100%;
    padding: 14px 18px;
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: 10px;
    color: var(--text-primary);
    font-size: 15px;
    font-family: inherit;
    transition: all 0.2s;
  }

  .form-input:focus,
  .form-textarea:focus {
    outline: none;
    border-color: var(--accent-amber);
    box-shadow: 0 0 0 3px var(--accent-amber-glow);
  }

  .form-input.error {
    border-color: var(--accent-red);
    box-shadow: 0 0 0 3px var(--accent-red-glow);
    animation: shake 0.4s ease-in-out;
  }

  .form-textarea { min-height: 120px; resize: vertical; }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-6px); }
    40%, 80% { transform: translateX(6px); }
  }

  /* ═══════════════ CHECKBOX ═══════════════ */

  .checkbox-item {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 16px 20px;
    background: var(--bg-secondary);
    border: 1px solid var(--border-dim);
    border-radius: 10px;
    margin-bottom: 10px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .checkbox-item:hover { border-color: var(--border-color); background: var(--bg-tertiary); }
  .checkbox-item.checked { border-color: var(--accent-green); background: var(--accent-green-glow); }

  .checkbox-box {
    width: 24px;
    height: 24px;
    border: 2px solid var(--border-color);
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 14px;
    transition: all 0.2s;
  }

  .checkbox-item.checked .checkbox-box {
    background: var(--accent-green);
    border-color: var(--accent-green);
    color: var(--bg-void);
  }

  /* ═══════════════ LOOP CARDS ═══════════════ */

  .loop-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
    margin-top: 48px;
  }

  .loop-card {
    background: var(--bg-card);
    border: 1px solid var(--border-dim);
    border-radius: 16px;
    padding: 32px;
    position: relative;
    transition: all 0.3s;
  }

  .loop-card:hover {
    border-color: var(--border-color);
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
  }

  .loop-number {
    position: absolute;
    top: -12px;
    left: 28px;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 700;
    color: var(--bg-void);
  }

  .loop-letter {
    font-family: 'JetBrains Mono', monospace;
    font-size: 48px;
    font-weight: 700;
    margin-bottom: 12px;
  }

  /* ═══════════════ FOOTER ═══════════════ */

  .footer {
    background: var(--bg-primary);
    border-top: 1px solid var(--border-dim);
    padding: 60px 24px;
    position: relative;
  }

  .footer::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--accent-amber-dim), transparent);
    opacity: 0.4;
  }

  .footer-inner {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 48px;
  }

  .footer-text {
    color: var(--text-muted);
    font-size: 14px;
    line-height: 1.7;
    margin-top: 16px;
  }

  .footer-heading {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: var(--text-dim);
    margin-bottom: 16px;
  }

  .footer-link {
    display: block;
    color: var(--text-muted);
    font-size: 14px;
    cursor: pointer;
    transition: color 0.2s;
    background: none;
    border: none;
    font-family: inherit;
    padding: 6px 0;
    text-align: left;
  }

  .footer-link:hover { color: var(--accent-amber); }

  .footer-copy {
    grid-column: 1 / -1;
    padding-top: 32px;
    margin-top: 32px;
    border-top: 1px solid var(--border-dim);
    text-align: center;
    color: var(--text-ghost);
    font-size: 12px;
  }

  @media (max-width: 700px) {
    .footer-inner { grid-template-columns: 1fr; gap: 32px; }
  }

  /* ═══════════════ SECRET PAGES ═══════════════ */

  .secret-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 24px;
  }

  .secret-container { max-width: 600px; width: 100%; }

  .back-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--text-muted);
    font-size: 14px;
    cursor: pointer;
    transition: color 0.2s;
    margin-bottom: 32px;
    background: none;
    border: none;
    font-family: inherit;
  }

  .back-link:hover { color: var(--accent-amber); }

  .glitch { animation: glitch 0.3s ease-in-out; }

  @keyframes glitch {
    0%, 100% { transform: translate(0); filter: none; }
    20% { transform: translate(-3px, 2px); filter: hue-rotate(90deg); }
    40% { transform: translate(3px, -2px); filter: hue-rotate(-90deg); }
    60% { transform: translate(-2px, -1px); }
    80% { transform: translate(2px, 1px); filter: hue-rotate(45deg); }
  }

  /* ═══════════════ TIMER ═══════════════ */

  .timer-display {
    font-family: 'JetBrains Mono', monospace;
    font-size: 72px;
    font-weight: 300;
    letter-spacing: 6px;
  }

  .timer-progress {
    height: 4px;
    background: linear-gradient(90deg, var(--accent-amber), var(--accent-amber-bright));
    border-radius: 2px;
    transition: width 1s linear;
  }

  @media (max-width: 600px) {
    .section { padding: 60px 20px; }
    .timer-display { font-size: 48px; }
  }
`;

// ═══════════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════════

const Reveal = ({ children, delay = 0 }) => {
  const [ref, isInView] = useInView();
  return (
    <div ref={ref} className={`reveal ${isInView ? 'visible' : ''}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  );
};

const Navigation = ({ currentPage, setPage }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pages = ['home', 'about', 'method', 'workshop', 'contact'];

  const handleNav = (page) => { setPage(page); setMobileOpen(false); };

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div className="logo" onClick={() => handleNav('home')}>
              <div className="logo-mark">Q</div>
              <div className="logo-text-group">
                <span className="logo-text">QWorks</span>
                <span className="logo-subtitle">Operations Center</span>
              </div>
            </div>
            <div className="status-badge">Systems Nominal</div>
          </div>

          <div className="nav-links">
            {pages.map(page => (
              <button key={page} className={`nav-link ${currentPage === page ? 'active' : ''}`} onClick={() => handleNav(page)}>
                {page.charAt(0).toUpperCase() + page.slice(1)}
              </button>
            ))}
          </div>

          <button className={`mobile-toggle ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(!mobileOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {pages.map(page => (
          <button key={page} className={`nav-link ${currentPage === page ? 'active' : ''}`} onClick={() => handleNav(page)}>
            {page.charAt(0).toUpperCase() + page.slice(1)}
          </button>
        ))}
      </div>
    </>
  );
};

const Footer = ({ setPage }) => (
  <footer className="footer">
    <div className="footer-inner">
      <div>
        <div className="logo" onClick={() => setPage('home')} style={{ cursor: 'pointer' }}>
          <div className="logo-mark">Q</div>
          <div className="logo-text-group">
            <span className="logo-text">QWorks</span>
            <span className="logo-subtitle">Operations Center</span>
          </div>
        </div>
        <p className="footer-text">
          You won't know we were here. You'll just notice the week got quieter.
          We build the systems that make messy work simple.
        </p>
      </div>

      <div>
        <div className="footer-heading">Navigate</div>
        <button className="footer-link" onClick={() => setPage('about')}>About</button>
        <button className="footer-link" onClick={() => setPage('method')}>Method</button>
        <button className="footer-link" onClick={() => setPage('workshop')}>Workshop</button>
        <button className="footer-link" onClick={() => setPage('contact')}>Contact</button>
      </div>

      <div>
        <div className="footer-heading">Classified</div>
        <button className="footer-link" onClick={() => setPage('scent')}>🦨 The Scent</button>
        <button className="footer-link" onClick={() => setPage('vault')}>🔒 The Vault</button>
        <button className="footer-link" onClick={() => setPage('fables')}>📖 Fables</button>
        <button className="footer-link" onClick={() => setPage('quiet-room')}>🕐 Quiet Room</button>
      </div>

      <div className="footer-copy">
        © 2025 QWorks • Quietly. Quickly. Correctly. • The kind of operation that doesn't need a logo on the building.
      </div>
    </div>
  </footer>
);

// ═══════════════════════════════════════════════════════════════
// MAIN PAGES
// ═══════════════════════════════════════════════════════════════

const HomePage = ({ setPage }) => (
  <>
    {/* Hero */}
    <section style={{ minHeight: 'calc(100vh - 76px)', display: 'flex', alignItems: 'center', padding: '60px 24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ width: '100%' }}>
        <Reveal>
          <div className="classified-stamp" style={{ marginBottom: '40px' }}>Operational Since 2024</div>
        </Reveal>

        <Reveal delay={0.15}>
          <h1 className="section-title" style={{ fontSize: 'clamp(36px, 5vw, 64px)', maxWidth: '950px', marginBottom: '32px', lineHeight: '1.1' }}>
            We fix systems the way a locksmith fixes a door.<br />
            <span style={{ color: 'var(--accent-amber)' }}>You'll just stop jiggling the handle.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.25}>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '650px', marginBottom: '40px', lineHeight: '1.8' }}>
            QWorks builds lightweight operational systems that make messy work simple.
            We find the friction, remove it, and leave before anyone notices we were there.
          </p>
        </Reveal>

        <Reveal delay={0.35}>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => setPage('contact')}>Request a Build →</button>
            <button className="btn btn-ghost" onClick={() => setPage('method')}>See the Method</button>
          </div>
        </Reveal>
      </div>
    </section>

    {/* What We Do */}
    <section className="section" style={{ paddingTop: '40px' }}>
      <Reveal>
        <span className="section-label">What We Do</span>
        <h2 className="section-title">We build the systems nobody knew they needed.</h2>
        <p className="section-subtitle">The kind that make everyone's week a little quieter.</p>
      </Reveal>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '48px' }}>
        {[
          { icon: '🔧', title: 'Workflow Overhaul', desc: 'We audit your messy process and rebuild it as something simple, durable, and human-scale.' },
          { icon: '📦', title: 'Tool Wrapping', desc: 'Got a monster spreadsheet only one person understands? We wrap it with a clean interface.' },
          { icon: '📚', title: 'Documentation Rescue', desc: "We turn scattered knowledge into something your team can actually find and trust." },
          { icon: '✂️', title: 'Friction Removal', desc: 'We find the step everyone hates and make it disappear.' },
        ].map((item, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="card card-glow">
              <div style={{ fontSize: '32px', marginBottom: '16px' }}>{item.icon}</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '12px' }}>{item.title}</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.7' }}>{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Promise */}
    <section className="section">
      <Reveal>
        <div className="card" style={{ textAlign: 'center', padding: '60px 40px', background: 'linear-gradient(135deg, var(--bg-card), var(--bg-tertiary))', border: '1px solid var(--accent-amber-dim)' }}>
          <div className="top-secret-bar" style={{ display: 'inline-block', marginBottom: '32px' }}>The QWorks Promise</div>
          <h2 className="section-title" style={{ marginBottom: '16px' }}>A working version by Friday.</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '17px', maxWidth: '500px', margin: '0 auto 32px' }}>
            Tell us about your hardest knot. We'll untangle it before the week is out.
          </p>
          <button className="btn btn-primary" onClick={() => setPage('contact')}>Request a Build →</button>
        </div>
      </Reveal>
    </section>
  </>
);

const AboutPage = () => (
  <section className="section">
    <Reveal>
      <span className="section-label">About</span>
      <h2 className="section-title">We're the quiet ones who make things work.</h2>
    </Reveal>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', marginTop: '48px' }}>
      <Reveal delay={0.1}>
        <div className="card" style={{ height: '100%' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px', color: 'var(--accent-amber)' }}>The Philosophy</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '16px' }}>
            Most operational problems aren't solved by more software. They're solved by removing steps,
            clarifying ownership, and building systems that don't require a savior to maintain.
          </p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            We call ourselves "operational skunks" — we work fast, stay quiet, and leave behind something
            that works without us. If you need to call us back, we didn't do our job.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="card" style={{ height: '100%' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px', color: 'var(--accent-amber)' }}>How We Work</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '16px' }}>
            Every engagement starts with listening. We sit in your workflows, watch where people struggle,
            and identify the real problem — which is rarely what you think it is.
          </p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            Then we build. Not bloated enterprise software, but lightweight tools that fit your team.
            Something you can understand, maintain, and eventually outgrow.
          </p>
        </div>
      </Reveal>
    </div>

    <Reveal delay={0.3}>
      <div className="card" style={{ marginTop: '48px', textAlign: 'center', padding: '48px', borderColor: 'var(--accent-amber-dim)' }}>
        <p style={{ fontSize: '24px', fontStyle: 'italic', color: 'var(--text-primary)', lineHeight: '1.5', maxWidth: '700px', margin: '0 auto' }}>
          "You won't know we were here.<br />You'll just notice the week got quieter."
        </p>
        <p style={{ color: 'var(--accent-amber)', marginTop: '20px', fontSize: '13px', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '2px' }}>— THE QWORKS MOTTO</p>
      </div>
    </Reveal>
  </section>
);

const loopSteps = [
  { letter: 'Q', color: 'var(--accent-amber)', title: 'Query', desc: 'Ask the dumb question. Surface the real problem hiding behind the presenting symptom.' },
  { letter: 'U', color: 'var(--accent-red)', title: 'Understand', desc: 'Map the mess. Find the ghost owners and permission paradoxes.' },
  { letter: 'I', color: 'var(--accent-blue)', title: 'Isolate', desc: 'Find the minimum viable fix. What\'s the smallest change with the biggest impact?' },
  { letter: 'E', color: 'var(--accent-cyan)', title: 'Execute', desc: 'Build fast. Ship a working version by Friday.' },
  { letter: 'T', color: 'var(--terminal-green)', title: 'Test', desc: 'Run it live. Watch for edge cases and human factors.' },
  { letter: 'W', color: 'var(--accent-green)', title: 'Wisp', desc: 'Vanish complexity. Leave a simple interface anyone can maintain.' },
];

const MethodPage = ({ setPage }) => (
  <section className="section">
    <Reveal>
      <span className="section-label">The Framework</span>
      <h2 className="section-title">The Q→W Loop</h2>
      <p className="section-subtitle">Six phases from murky problem to clean solution.</p>
    </Reveal>

    <div className="loop-grid">
      {loopSteps.map((step, i) => (
        <Reveal key={i} delay={i * 0.08}>
          <div className="loop-card">
            <div className="loop-number" style={{ background: step.color, boxShadow: `0 0 15px ${step.color}50` }}>{i + 1}</div>
            <div className="loop-letter" style={{ color: step.color, textShadow: `0 0 30px ${step.color}30` }}>{step.letter}</div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '10px' }}>{step.title}</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.7' }}>{step.desc}</p>
          </div>
        </Reveal>
      ))}
    </div>

    <Reveal delay={0.5}>
      <div style={{ textAlign: 'center', marginTop: '60px' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', marginBottom: '24px' }}>Ready to see the loop in action?</p>
        <button className="btn btn-primary" onClick={() => setPage('contact')}>Request a Build →</button>
      </div>
    </Reveal>
  </section>
);

// Workshop Tools
const GhostOwnerFinder = () => {
  const [answers, setAnswers] = useState({ task: '', who: '', docs: '', happens: '' });
  const fields = [
    { key: 'task', label: 'What is the task?', placeholder: 'e.g., "Approve expense reports"' },
    { key: 'who', label: 'Who is supposed to own it?', placeholder: 'Name or role' },
    { key: 'docs', label: 'Where is this documented?', placeholder: 'Link or location' },
    { key: 'happens', label: 'What actually happens when this task needs doing?', placeholder: 'Be honest' },
  ];

  const getScore = () => {
    let score = 0;
    if (answers.who && !answers.who.toLowerCase().includes('someone') && !answers.who.toLowerCase().includes('anyone') && !answers.who.toLowerCase().includes('team')) score++;
    if (answers.docs && answers.docs.toLowerCase() !== 'nowhere' && !answers.docs.toLowerCase().includes('don\'t know') && answers.docs.length > 5) score++;
    if (answers.happens && !answers.happens.toLowerCase().includes('chaos') && !answers.happens.toLowerCase().includes('nobody') && !answers.happens.toLowerCase().includes('depends')) score++;
    return score;
  };

  const score = getScore();
  const hasAnswers = Object.values(answers).some(v => v.length > 0);

  return (
    <div className="card">
      <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>👻 Ghost Owner Finder</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '28px' }}>
        Identify tasks with unclear ownership — the source of most operational pain.
      </p>

      {fields.map(f => (
        <div key={f.key} className="form-field">
          <label className="form-label">{f.label}</label>
          <input className="form-input" placeholder={f.placeholder} value={answers[f.key]} onChange={e => setAnswers({ ...answers, [f.key]: e.target.value })} />
        </div>
      ))}

      {hasAnswers && (
        <div style={{ marginTop: '24px', padding: '24px', background: 'var(--bg-secondary)', borderRadius: '12px', border: `1px solid ${score >= 2 ? 'var(--accent-green-dim)' : score === 1 ? 'var(--accent-amber-dim)' : 'var(--accent-red-dim)'}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontSize: '40px', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace", color: score >= 2 ? 'var(--accent-green)' : score === 1 ? 'var(--accent-amber)' : 'var(--accent-red)' }}>
              {score}/3
            </div>
            <div>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>
                {score >= 2 ? '✓ Clear Ownership' : score === 1 ? '⚠ Partial Ownership' : '👻 Ghost Owner Detected'}
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                {score >= 2 ? 'This task has clear ownership. Nice work.' : score === 1 ? 'Some clarity, but could use documentation.' : 'This task needs a real owner. Time to fix it.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StampOfQ = () => {
  const [checks, setChecks] = useState({});
  const items = [
    'Can a new team member understand this in under 5 minutes?',
    'Is there exactly one owner (not "the team")?',
    'Does it work without the person who built it?',
    'Is the happy path obvious?',
    'Are edge cases handled gracefully?',
    'Can you explain it in one sentence?',
  ];

  const toggle = (i) => setChecks({ ...checks, [i]: !checks[i] });
  const score = Object.values(checks).filter(Boolean).length;

  return (
    <div className="card">
      <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>✓ Stamp of Q Checklist</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '28px' }}>
        Does your system pass muster? Check each item honestly.
      </p>

      {items.map((item, i) => (
        <div key={i} className={`checkbox-item ${checks[i] ? 'checked' : ''}`} onClick={() => toggle(i)}>
          <div className="checkbox-box">{checks[i] && '✓'}</div>
          <span style={{ fontSize: '14px', color: checks[i] ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{item}</span>
        </div>
      ))}

      <div style={{ marginTop: '24px', padding: '24px', background: 'var(--bg-secondary)', borderRadius: '12px', textAlign: 'center' }}>
        <div style={{ fontSize: '48px', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace", color: score >= 5 ? 'var(--accent-green)' : score >= 3 ? 'var(--accent-amber)' : 'var(--accent-red)' }}>
          {score}/{items.length}
        </div>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '8px' }}>
          {score === 6 ? '🏆 Stamp of Q approved!' : score >= 4 ? 'Almost there. A few tweaks needed.' : 'Needs work. Focus on clarity and ownership.'}
        </p>
      </div>
    </div>
  );
};

const WorkshopPage = () => {
  const [tool, setTool] = useState('ghost');

  return (
    <section className="section">
      <Reveal>
        <span className="section-label">Workshop</span>
        <h2 className="section-title">Diagnostic Tools</h2>
        <p className="section-subtitle" style={{ marginBottom: '40px' }}>Tools we use to find the friction. Try them yourself.</p>
      </Reveal>

      <Reveal delay={0.1}>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
          <button onClick={() => setTool('ghost')} className={tool === 'ghost' ? 'btn btn-primary' : 'btn btn-ghost'}>👻 Ghost Owner Finder</button>
          <button onClick={() => setTool('stamp')} className={tool === 'stamp' ? 'btn btn-primary' : 'btn btn-ghost'}>✓ Stamp of Q</button>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        {tool === 'ghost' && <GhostOwnerFinder />}
        {tool === 'stamp' && <StampOfQ />}
      </Reveal>
    </section>
  );
};

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  return (
    <section className="section">
      <Reveal>
        <span className="section-label">Contact</span>
        <h2 className="section-title">Request a Build</h2>
        <p className="section-subtitle" style={{ marginBottom: '48px' }}>Got a messy workflow? Tell us about it. We promise discretion.</p>
      </Reveal>

      <div style={{ maxWidth: '520px' }}>
        {!sent ? (
          <Reveal delay={0.1}>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <div className="form-field">
                <label className="form-label">Name</label>
                <input className="form-input" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="form-field">
                <label className="form-label">Email</label>
                <input type="email" className="form-input" placeholder="you@company.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div className="form-field">
                <label className="form-label">What's broken?</label>
                <textarea className="form-textarea" placeholder="Describe the mess. The more honest, the better." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Request →</button>
            </form>
          </Reveal>
        ) : (
          <Reveal>
            <div className="card" style={{ textAlign: 'center', padding: '48px', borderColor: 'var(--accent-green-dim)' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>✓</div>
              <h3 style={{ fontSize: '20px', marginBottom: '12px', color: 'var(--accent-green)' }}>Request Received</h3>
              <p style={{ color: 'var(--text-muted)' }}>We'll be in touch within 24 hours. Usually sooner.</p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════════════════
// SECRET PAGES
// ═══════════════════════════════════════════════════════════════

const ScentPage = ({ setPage }) => (
  <div className="secret-page">
    <div className="secret-container">
      <button className="back-link" onClick={() => setPage('home')}>← Back to QWorks</button>

      <Reveal>
        <div className="classified-stamp" style={{ marginBottom: '32px' }}>Origin Story</div>
        <h1 style={{ fontSize: '36px', marginBottom: '24px' }}>The Scent 🦨</h1>
      </Reveal>

      <Reveal delay={0.1}>
        <div style={{ color: 'var(--text-secondary)', lineHeight: '1.9', fontSize: '16px' }}>
          <p style={{ marginBottom: '20px' }}>
            There's a myth about skunks in operations work. The story goes: a skunk wandered into a factory
            floor in the 1940s. Everyone panicked and left. When they came back, they realized the factory
            ran fine without most of the meetings they'd been having.
          </p>
          <p style={{ marginBottom: '20px' }}>
            The skunk became a symbol. <span style={{ color: 'var(--accent-amber)' }}>"Following the scent"</span> meant tracing back to the real problem — the
            thing everyone was too polite to mention. The friction everyone worked around instead of fixing.
          </p>
          <p style={{ marginBottom: '20px' }}>
            At QWorks, we follow the scent. We ask the uncomfortable questions. We find the step everyone
            hates but nobody talks about. Then we remove it.
          </p>
          <p style={{ color: 'var(--accent-amber)', fontSize: '18px', fontStyle: 'italic' }}>
            You won't know we were here. But you'll notice the smell is gone.
          </p>
        </div>
      </Reveal>
    </div>
  </div>
);

const VaultPage = ({ setPage }) => {
  const [code, setCode] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [glitch, triggerGlitch] = useGlitch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.toUpperCase().trim() === 'QUIETLY') {
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setAttempts(a => a + 1);
      triggerGlitch();
      setTimeout(() => setError(false), 600);
    }
  };

  return (
    <div className="secret-page">
      <div className={`secret-container ${glitch ? 'glitch' : ''}`} style={{ textAlign: 'center' }}>
        <button className="back-link" onClick={() => setPage('home')}>← Back to QWorks</button>

        {!unlocked ? (
          <>
            <Reveal>
              <div style={{ fontSize: '56px', marginBottom: '24px' }}>🔒</div>
              <h1 style={{ fontSize: '36px', marginBottom: '16px' }}>The Vault</h1>
              <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
                Enter the first word of the QWorks motto.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <form onSubmit={handleSubmit} style={{ maxWidth: '320px', margin: '0 auto' }}>
                <input
                  type="text"
                  className={`form-input ${error ? 'error' : ''}`}
                  placeholder="ACCESS CODE"
                  value={code}
                  onChange={e => { setCode(e.target.value); setError(false); }}
                  style={{
                    textAlign: 'center',
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: '4px',
                    fontSize: '18px',
                    textTransform: 'uppercase'
                  }}
                  autoComplete="off"
                />

                {error && (
                  <p style={{ color: 'var(--accent-red)', fontSize: '13px', marginTop: '12px', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '2px' }}>
                    ✗ ACCESS DENIED
                  </p>
                )}

                <button type="submit" className="btn btn-classified" style={{ width: '100%', marginTop: '20px' }}>
                  Verify Access
                </button>
              </form>

              <p style={{ color: 'var(--text-ghost)', fontSize: '13px', marginTop: '28px' }}>
                Hint: "___. Quickly. Correctly."
              </p>

              {attempts >= 3 && (
                <p style={{ color: 'var(--text-dim)', fontSize: '12px', marginTop: '12px' }}>
                  Check the About page for the full motto.
                </p>
              )}
            </Reveal>
          </>
        ) : (
          <>
            <Reveal>
              <div className="classified-stamp" style={{ borderColor: 'var(--accent-green)', color: 'var(--accent-green)', marginBottom: '32px' }}>
                ACCESS GRANTED
              </div>
              <div style={{ fontSize: '56px', marginBottom: '24px' }}>🗄️</div>
              <h1 style={{ fontSize: '36px', marginBottom: '32px' }}>Welcome to The Vault</h1>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card" style={{ textAlign: 'left' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '20px', color: 'var(--accent-amber)' }}>Classified Resources</h3>
                <ul style={{ color: 'var(--text-secondary)', lineHeight: '2.2', listStyle: 'none' }}>
                  <li>📋 The Q→W Loop — Full Documentation</li>
                  <li>📊 Operational Assessment Template</li>
                  <li>🦨 Complete Scent-Following Guide</li>
                  <li>⏱️ Friday Shipping Protocol</li>
                </ul>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '24px', fontStyle: 'italic', paddingTop: '20px', borderTop: '1px solid var(--border-dim)' }}>
                  Full resources unlock after your first engagement with QWorks.
                </p>
              </div>
            </Reveal>
          </>
        )}
      </div>
    </div>
  );
};

const fableTemplates = [
  { opener: 'Once upon a time, there was a team that held weekly syncs.', twist: 'Then someone asked: "What if we just... didn\'t?"', result: 'They shipped twice as fast.' },
  { opener: 'There was once a 47-tab spreadsheet that only Sarah understood.', twist: 'Sarah quit.', result: 'They finally built a proper system. It took three days.' },
  { opener: 'A company had a form with 23 required fields.', twist: 'Someone counted how many were actually used.', result: 'The answer was four.' },
  { opener: 'Every Friday, the team gathered to update the project tracker.', twist: 'The tracker was already automatically updated.', result: 'Nobody had checked in three months.' },
  { opener: 'There was an approval workflow with seven steps.', twist: 'The CEO asked why.', result: 'Nobody knew. It\'s one step now.' },
  { opener: 'A team had three different tools for the same job.', twist: 'Each was the "official" one depending on who you asked.', result: 'Now there\'s one. It took an afternoon.' },
];

const FablesPage = ({ setPage }) => {
  const [fable, setFable] = useState(fableTemplates[0]);

  const newFable = () => {
    const others = fableTemplates.filter(f => f !== fable);
    setFable(others[Math.floor(Math.random() * others.length)]);
  };

  return (
    <div className="secret-page">
      <div className="secret-container">
        <button className="back-link" onClick={() => setPage('home')}>← Back to QWorks</button>

        <Reveal>
          <div style={{ fontSize: '56px', marginBottom: '24px' }}>📖</div>
          <h1 style={{ fontSize: '36px', marginBottom: '12px' }}>Project Fables</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Cautionary tales from the field.</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card" style={{ marginBottom: '24px' }}>
            <p style={{ fontSize: '17px', lineHeight: '1.8', marginBottom: '20px', color: 'var(--text-secondary)' }}>{fable.opener}</p>
            <p style={{ fontSize: '17px', lineHeight: '1.8', color: 'var(--accent-amber)', marginBottom: '20px', fontStyle: 'italic' }}>{fable.twist}</p>
            <p style={{ fontSize: '17px', lineHeight: '1.8', color: 'var(--accent-green)', fontWeight: '500' }}>{fable.result}</p>
          </div>
          <button className="btn btn-ghost" onClick={newFable}>🎲 Another Fable</button>
        </Reveal>
      </div>
    </div>
  );
};

const QuietRoomPage = ({ setPage }) => {
  const { time, isRunning, isComplete, start, pause, reset } = useTimer(720);
  const [truth, setTruth] = useState({ problem: '', owner: '', next: '' });

  const formatTime = (s) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
  const progress = ((720 - time) / 720) * 100;

  return (
    <div className="secret-page">
      <div className="secret-container">
        <button className="back-link" onClick={() => setPage('home')}>← Back to QWorks</button>

        <Reveal>
          <div style={{ fontSize: '56px', marginBottom: '24px' }}>🕐</div>
          <h1 style={{ fontSize: '36px', marginBottom: '12px' }}>The Quiet Room</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>12 minutes. One problem. One page of truth.</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div className="timer-display" style={{ color: isComplete ? 'var(--accent-green)' : 'var(--text-primary)' }}>
              {formatTime(time)}
            </div>
            <div style={{ background: 'var(--bg-secondary)', borderRadius: '4px', height: '6px', marginTop: '20px', overflow: 'hidden' }}>
              <div className="timer-progress" style={{ width: `${progress}%` }} />
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
              {!isRunning ? (
                <button className="btn btn-primary" onClick={start}>{time === 720 ? 'Start Timer' : 'Resume'}</button>
              ) : (
                <button className="btn btn-ghost" onClick={pause}>Pause</button>
              )}
              <button className="btn btn-ghost" onClick={reset}>Reset</button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="card">
            <h3 style={{ fontSize: '18px', marginBottom: '24px' }}>One-Page Truth</h3>
            {[
              { key: 'problem', label: 'What is the actual problem?', placeholder: 'One sentence. Be specific.' },
              { key: 'owner', label: 'Who owns the solution?', placeholder: 'One name.' },
              { key: 'next', label: 'What is the next action?', placeholder: 'One step. Doable today.' },
            ].map(f => (
              <div key={f.key} className="form-field">
                <label className="form-label">{f.label}</label>
                <input className="form-input" placeholder={f.placeholder} value={truth[f.key]} onChange={e => setTruth({ ...truth, [f.key]: e.target.value })} />
              </div>
            ))}
          </div>
        </Reveal>

        {isComplete && (
          <Reveal>
            <div className="card" style={{ marginTop: '24px', textAlign: 'center', background: 'var(--accent-green-glow)', borderColor: 'var(--accent-green)' }}>
              <p style={{ color: 'var(--accent-green)', fontWeight: '600', fontSize: '16px' }}>⏰ Time's up. You have your answer.</p>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════

export default function QWorks() {
  const [page, setPage] = useState('home');

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage setPage={setPage} />;
      case 'about': return <AboutPage />;
      case 'method': return <MethodPage setPage={setPage} />;
      case 'workshop': return <WorkshopPage />;
      case 'contact': return <ContactPage />;
      case 'scent': return <ScentPage setPage={setPage} />;
      case 'vault': return <VaultPage setPage={setPage} />;
      case 'fables': return <FablesPage setPage={setPage} />;
      case 'quiet-room': return <QuietRoomPage setPage={setPage} />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  const isSecret = ['scent', 'vault', 'fables', 'quiet-room'].includes(page);

  return (
    <div className="ops-container">
      <style>{styles}</style>
      <div className="grid-overlay" />
      <div className="glow-amber" />
      <div className="glow-green" />
      <div className="vignette" />
      <div className="scanlines" />
      {!isSecret && <Navigation currentPage={page} setPage={setPage} />}
      <main className="main">{renderPage()}</main>
      {!isSecret && <Footer setPage={setPage} />}
    </div>
  );
}
