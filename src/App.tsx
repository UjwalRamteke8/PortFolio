import "./App.css";
import HeroSection from "./components/HeroSection/HeroSection";
import HangingID from "./components/Hanging_ID/HangingID";
import TechStackSection from "./components/TechStackSection/TechStack";

function FilmGrain() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 h-full w-full opacity-[0.06] mix-blend-overlay"
    >
      <filter id="cinematic-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves="2"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#cinematic-grain)" />
    </svg>
  );
}

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-black text-white">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[12%] top-[-6rem] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.16),transparent_68%)]" />
        <div className="absolute right-[-4rem] top-[18%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.1),transparent_70%)]" />
      </div>
      <FilmGrain />
      <main className="relative">
        <HeroSection />
        <HangingID />
        <TechStackSection />
      </main>
    </div>
  );
}

export default App;
