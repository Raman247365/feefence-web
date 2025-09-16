"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type RefObject } from "react";

type RotStyle = React.CSSProperties & { ["--rot"]?: string };

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const busRef = useRef<HTMLDivElement>(null);

  const setSpotlightFromPoint = (clientX: number, clientY: number) => {
    const el = pageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    setSpotlightFromPoint(e.clientX, e.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (t) setSpotlightFromPoint(t.clientX, t.clientY);
  };

  // Crime-board single-line photo items
  const howItWorksItems: Array<{
    src: string;
    alt: string;
    title: string;
    steps: string[];
  }> = [
    {
      src: "/Permissions.jpg",
      alt: "Permissions",
      title: "Grant required permissions",
      steps: [
        "Open Feefence after install.",
        "Grant Usage Access to detect app launches.",
        "Allow Overlay to show the blocking screen.",
        "Enable Accessibility Service for real-time blocking.",
      ],
    },
    {
      src: "/search-the-app.jpg",
      alt: "Search the App",
      title: "Select apps to block",
      steps: [
        "Tap ‘Select apps to block’.",
        "Search or scroll to find the target app.",
        "Toggle the switch to add it to the block list.",
      ],
    },
    {
      src: "/ResontoBlock.jpg",
      alt: "Reasons to Block",
      title: "Set your reason (optional)",
      steps: [
        "Pick a quick reason like Focus or Distraction.",
        "Or write your own motivation to stay mindful.",
      ],
    },
    {
      src: "/Locked-Screen.jpg",
      alt: "Locked Screen",
      title: "Blocking in action & OTS payment",
      steps: [
        "When you open a blocked app, Feefence shows a lock screen.",
        "Use ‘Pay Now (OTS)’ for on-the-spot unlock if enabled.",
        "Or tap Return to Home to stay focused.",
      ],
    },
  ];

  return (
    <div
      ref={pageRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      className="font-sans min-h-screen flex flex-col page-spotlight"
    >
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-[--muted-2]/70 backdrop-blur border-b border-white/10">
        <div className="section py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="Feefence logo" width={88} height={88} className="mono-img" />
            <span className="font-semibold tracking-wide">Feefence</span>
          </Link>
          <div className="flex items-center gap-3">
            <a href="#features" className="btn-secondary hidden sm:inline-flex">Features</a>
            <a href="/FeeFence.apk" className="btn-primary glow" download>
              Download
            </a>
          </div>
        </div>
      </nav>
      {/* Hero */}
      <header className="section hero-spotlight py-14 sm:py-18 md:py-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-widest text-white/60 text-xs mb-3">Digital Wellness</p>
            <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
              Feefence App Locker
            </h1>
            <p className="mt-4 text-white/80 text-base md:text-lg max-w-prose">
              Minimal, futuristic app locker. Select apps to block, manage permissions, and unlock with on-the-spot payment, deferred payment, or trusted-code.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="/FeeFence.apk" className="btn-primary glow" download>
                Download APK
              </a>
              <a href="#features" className="btn-secondary">Explore Features</a>
            </div>
          </div>
          <div className="relative">
            <div className="card border-white/15">
              <Image src="/Dashboard.jpg" alt="Dashboard" width={1200} height={800} className="rounded-xl mono-img" priority />
            </div>
          </div>
        </div>
      </header>

      {/* Features */}
      <section id="features" className="section py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">Core Features</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card">
            <h3 className="text-lg font-medium mb-2">App Selection & Blocking</h3>
            <p className="text-white/80">Select apps to block with granular control and a clean, responsive UI.</p>
          </div>
          <div className="card">
            <h3 className="text-lg font-medium mb-2">Real-time Monitoring</h3>
            <p className="text-white/80">Accessibility Service monitors launches and enforces blocking instantly.</p>
          </div>
          <div className="card">
            <h3 className="text-lg font-medium mb-2">Permission Management</h3>
            <p className="text-white/80">Guided setup for usage access, overlay, and accessibility permissions.</p>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="section py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">Security</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card"><h3 className="text-lg font-medium mb-2">Device Admin</h3><p className="text-white/80">Optional uninstall protection.</p></div>
          <div className="card"><h3 className="text-lg font-medium mb-2">Usage Stats</h3><p className="text-white/80">Track usage and blocked attempts.</p></div>
          <div className="card"><h3 className="text-lg font-medium mb-2">Local Storage</h3><p className="text-white/80">Data stored locally; no network permission needed.</p></div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">How it works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card">
            <h3 className="text-lg font-medium mb-2">On-The-Spot Payment (O.T.S)</h3>
            <p className="text-white/80">Unlock immediately after payment. Fee doubles each time to encourage discipline.</p>
          </div>
          <div className="card">
            <h3 className="text-lg font-medium mb-2">Over Thirty Days (O.T.D) <span className="badge badge-soon ml-2">Coming soon</span></h3>
            <p className="text-white/80">Fees accumulate and are settled within 30 days, with reminders.</p>
          </div>
          <div className="card">
            <h3 className="text-lg font-medium mb-2">Code Unlocking <span className="badge badge-soon ml-2">Coming soon</span></h3>
            <p className="text-white/80">Use a time-limited code from a trusted partner to unlock without payment.</p>
          </div>
        </div>
      </section>

      {/* Screenshots with guidance (crime-board single line) */}
      <section className="section py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">How Feefence works (step-by-step)</h2>
        <div ref={busRef} className="wired-section string-bus scroller-x xl:overflow-visible">
          <CrimeBoardWires containerRef={busRef} />
          <div className="flex gap-10 md:gap-14 xl:grid xl:grid-cols-4 xl:gap-x-20 xl:gap-y-24 w-max xl:w-full">
            {howItWorksItems.map((item, idx) => (
              <div
                key={item.src}
                className={`string-item min-w-[320px] max-w-[420px] xl:min-w-0 xl:max-w-none xl:col-span-2`}
                style={idx % 2 === 0 ? { transform: "translateY(-8px)" } : { transform: "translateY(8px)" }}
              >
                <div
                  className="photo-frame"
                  style={{ ["--rot"]: `${[-2, 1, -1, 2, 0][idx % 5]}deg` } as RotStyle}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={800}
                    height={600}
                    className="mono-img rounded-sm"
                    style={{ width: "100%", height: "auto" }}
                  />
                </div>
                <div className="card mt-4">
                  <h3 className="text-lg font-medium mb-2">{item.title}</h3>
                  <ol className="list-decimal list-inside text-white/80 space-y-1">
                    {item.steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Permissions / Setup */}
      <section className="section py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">Setup & Permissions</h2>
        <ol className="list-decimal list-inside text-white/85 space-y-2">
          <li>Install the APK and launch Feefence.</li>
          <li>Grant Usage Access to monitor app usage.</li>
          <li>Allow Display Over Other Apps for the blocking screen.</li>
          <li>Enable Accessibility Service for real-time detection.</li>
          <li>Optionally enable Device Admin for uninstall protection.</li>
        </ol>
        <div className="mt-6">
          <a href="/FeeFence.apk" className="btn-primary glow" download>
            Download APK
          </a>
        </div>
      </section>

      {/* Supported Languages */}
      <section className="section py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">Supported languages</h2>
        <div className="wired-section langs-bus scroller-x">
          <div className="flex gap-4 md:gap-5 w-max">
          {[
            { name: "Chinese", code: "zh" },
            { name: "Hindi", code: "hi" },
            { name: "Spanish", code: "es" },
            { name: "Arabic", code: "ar" },
            { name: "Bengali", code: "bn" },
            { name: "French", code: "fr" },
            { name: "Russian", code: "ru" },
            { name: "Portuguese", code: "pt" },
            { name: "Urdu", code: "ur" },
            { name: "Indonesian", code: "in" },
            { name: "Swahili", code: "sw" },
            { name: "German", code: "de" },
            { name: "Japanese", code: "ja" },
            { name: "Korean", code: "ko" },
            { name: "Punjabi", code: "pa" },
            { name: "Italian", code: "it" },
            { name: "Dutch", code: "nl" },
            { name: "Turkish", code: "tr" },
            { name: "Vietnamese", code: "vi" },
            { name: "Thai", code: "th" },
            { name: "Hebrew", code: "he" },
            { name: "Persian", code: "fa" },
            { name: "Polish", code: "pl" },
            { name: "Ukrainian", code: "uk" },
            { name: "Greek", code: "el" },
            { name: "English", code: "en" },
          ].map(({ name, code }) => (
            <span key={code} className="chip">
              <span className="flag">{code.toUpperCase()}</span>
              {name} <span className="code">({code})</span>
            </span>
          ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="section py-10 mt-auto border-t border-white/10 text-sm text-white/70">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Feefence. All rights reserved.</p>
          <div className="flex gap-4">
            <Link className="hover:underline" href="/download">Download</Link>
            <a className="hover:underline" href="#features">Features</a>
          </div>
        </div>
      </footer>

      {/* Sticky Download Bar (mobile) */}
      <div className="cta-sticky">
        <div className="inner">
          <a href="/FeeFence.apk" className="btn-primary glow flex-1 justify-center" download>
            Download APK
          </a>
        </div>
      </div>
    </div>
  );
}

function CrimeBoardWires({
  containerRef,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
}) {
  const [lines, setLines] = useState<
    Array<{ x1: number; y1: number; x2: number; y2: number }>
  >([]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const frames = Array.from(
        el.querySelectorAll<HTMLElement>(".photo-frame")
      );
      const rect = el.getBoundingClientRect();
      const next: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
      for (let i = 0; i < frames.length - 1; i++) {
        const a = frames[i].getBoundingClientRect();
        const b = frames[i + 1].getBoundingClientRect();
        const x1 = a.right - rect.left;
        const y1 = a.top + a.height * 0.45 - rect.top;
        const x2 = b.left - rect.left;
        const y2 = b.top + b.height * 0.45 - rect.top;
        next.push({ x1, y1, x2, y2 });
      }
      setLines(next);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      el.removeEventListener("scroll", update);
    };
  }, [containerRef]);

  return (
    <svg className="wires" width="100%" height="100%" aria-hidden>
      {lines.map((ln, i) => (
        <line
          key={i}
          x1={ln.x1}
          y1={ln.y1}
          x2={ln.x2}
          y2={ln.y2}
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}
