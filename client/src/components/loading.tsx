import { useState, useEffect } from "react";

const fraktur  = { fontFamily: "'UnifrakturMaguntia', cursive" };
const garamond = { fontFamily: "'EB Garamond', Georgia, serif" };

const HEADLINES = [
  "Gathering the latest dispatches…",
  "Typesetting the morning edition…",
  "Pressing the front page…",
  "Delivering your stories…",
];

export default function LoadingPage() {
  const [progress, setProgress]   = useState(0);
  const [lineIdx, setLineIdx]     = useState(0);
  const [dots, setDots]           = useState("");

  useEffect(() => {
    const prog = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(prog); return 100; }
        return p + Math.floor(Math.random() * 6) + 2;
      });
    }, 120);
    return () => clearInterval(prog);
  }, []);

  useEffect(() => {
    const txt = setInterval(() => {
      setLineIdx(i => (i + 1) % HEADLINES.length);
    }, 1800);
    return () => clearInterval(txt);
  }, []);

  useEffect(() => {
    const d = setInterval(() => {
      setDots(d => d.length >= 3 ? "" : d + ".");
    }, 400);
    return () => clearInterval(d);
  }, []);

  return (
    <div className="min-h-screen w-full  bg-gradient-to-b from-[#d1d1d1] via-orange-[#9D7E50] to-orange-[#B18B5A] flex flex-col items-center justify-center px-4">

      {/* Top rule */}
      <div className="fixed top-0 left-0 w-full h-1 bg-[#1c1209]" />

      {/* Masthead */}
      <div className="text-center mb-10">
        <p className="text-[0.65rem] uppercase tracking-widest text-stone-400 mb-3" style={garamond}>
          Est. 1977 · Please wait
        </p>
        <div className="border-t-2 border-double border-[#1c1209]/40 mb-4 w-64 mx-auto" />
        <h1
          className="text-[#1c1209] leading-none text-6xl sm:text-8xl md:text-9xl"
          style={fraktur}
        >
          Media47
        </h1>
        <div className="border-t-2 border-double border-[#1c1209]/40 mt-4 w-64 mx-auto" />
      </div>

      {/* Animated press block */}
      <div className="flex items-end justify-center gap-1 mb-8">
        {[0,1,2,3,4,5,6].map(i => (
          <div
            key={i}
            className="w-1.5 bg-[#1c1209] rounded-sm"
            style={{
              height: `${20 + Math.random() * 20}px`,
              animation: `press 0.9s ease-in-out ${i * 0.1}s infinite alternate`,
            }}
          />
        ))}
      </div>

      {/* Rotating headline text */}
      <p
        className="text-sm italic text-stone-500 tracking-wide mb-6 h-5 text-center"
        style={garamond}
      >
        {HEADLINES[lineIdx]}{dots}
      </p>

      {/* Progress bar */}
      <div className="w-full max-w-xs sm:max-w-sm">
        <div className="flex justify-between mb-1">
          <span className="text-[0.6rem] uppercase tracking-widest text-stone-400" style={garamond}>
            Loading
          </span>
          <span className="text-[0.6rem] uppercase tracking-widest text-stone-400" style={garamond}>
            {Math.min(progress, 100)}%
          </span>
        </div>
        <div className="w-full h-px bg-[#1c1209]/15 relative overflow-hidden">
          <div
            className="h-full bg-[#1c1209] transition-all duration-200"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      </div>

      {/* Bottom rule */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-[#1c1209]" />

      <style>{`
        @keyframes press {
          from { transform: scaleY(0.5); opacity: 0.3; }
          to   { transform: scaleY(1);   opacity: 1;   }
        }
      `}</style>
    </div>
  );
}