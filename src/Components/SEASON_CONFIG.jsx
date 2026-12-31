// src/SEASON_CONFIG.jsx
import { Snowflake, Sun, CloudRain, Flower2 } from "lucide-react";

// --- THEME CONFIGURATION ---
const COMMON = {
  cardBg: "bg-[#FFF5EA]",
  badge: "bg-[#1B1B1B]",
  bannerTone: "",
  accentText: "text-[#1B1B1B]",
};

const SEASON_CONFIG = {
  winter: {
    
    // Deep, crisp blues and violets
    gradient: "bg-[#FFF5EA]", 
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    accent: "bg-[#F4E0C7]",
    accentText: "text-[#1B1B1B]",
    border: "border-[#DCC5A8]",
    icon: Snowflake,
    bannerGradient: "bg-gradient-to-r from-[#840117] to-[#5F0010]",
    mobileHeader: "bg-gradient-to-r from-[#840117] to-[#5F0010]",
    ...COMMON,
  },

  summer: {
     
    // Warm, golden glow
    gradient: "bg-[#F4E0C7]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    accent: "bg-[#F4E0C7]",
    accentText: "text-[#1B1B1B]",
    border: "border-[#DCC5A8]",
    icon: Sun,
    bannerGradient: "bg-gradient-to-r from-[#840117] to-[#5F0010]",
    mobileHeader: "bg-gradient-to-r from-[#840117] to-[#5F0010]",
    ...COMMON,
  },

  spring: {
     
    // Fresh greens and soft pinks
    gradient: "bg-[#F4E0C7]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    accent: "bg-[#F4E0C7]",
    accentText: "text-[#1B1B1B]",
    border: "border-[#DCC5A8]",
    icon: Flower2,
    bannerGradient: "bg-gradient-to-r from-[#840117] to-[#5F0010]",
    mobileHeader: "bg-gradient-to-r from-[#840117] to-[#5F0010]",
    ...COMMON,
  },

  monsoon: {
     
    // Cool, moody teals and grays
    gradient: "bg-[#F4E0C7]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    accent: "bg-[#F4E0C7]",
    accentText: "text-[#1B1B1B]",
    border: "border-[#DCC5A8]",
    icon: CloudRain,
    bannerGradient: "bg-gradient-to-r from-[#840117] to-[#5F0010]",
    mobileHeader: "bg-gradient-to-r from-[#840117] to-[#5F0010]",
    ...COMMON,
  },
};

const getSeason = () => {
  const month = new Date().getMonth();
  if (month === 10 || month === 11 || month === 0) return "winter";
  if (month === 1 || month === 2) return "spring";
  if (month >= 3 && month <= 5) return "summer";
  return "monsoon"; 
};

// --- NEW CREATIVE BACKGROUND COMPONENT ---
const SeasonalParticles = ({ season }) => {
  
  // 1. Texture Overlay (Makes it look like premium paper/grain)
  const NoiseOverlay = () => (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.04] mix-blend-overlay"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`
      }}
    />
  );

  /* --- WINTER: Northern Lights Vibe --- */
  if (season === "winter") {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#FFF5EA]">
        <NoiseOverlay />
        {/* Large breathing blue/purple orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#840117] rounded-full blur-[100px] animate-float-slow delay-0"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[60vw] h-[60vw] bg-[#840117] rounded-full blur-[120px] animate-float-slow delay-1000"></div>
        <div className="absolute top-[40%] left-[30%] w-[40vw] h-[40vw] bg-[#840117] rounded-full blur-[80px] animate-pulse-slow"></div>
        
        <style>{`
          @keyframes float-slow {
            0%, 100% { transform: translate(0, 0); }
            50% { transform: translate(30px, 40px); }
          }
          @keyframes pulse-slow {
            0%, 100% { transform: scale(1); opacity: 0.3; }
            50% { transform: scale(1.1); opacity: 0.5; }
          }
          .animate-float-slow { animation: float-slow 15s ease-in-out infinite; }
          .animate-pulse-slow { animation: pulse-slow 10s ease-in-out infinite; }
        `}</style>
      </div>
    );
  }

  /* --- SUMMER: Heat Haze & Golden Hour --- */
  if (season === "summer") {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#F4E0C7]">
        <NoiseOverlay />
        {/* A large "Sun" glow that rotates slowly */}
        <div className="absolute top-[-20%] right-[-20%] w-[80vw] h-[80vw] bg-gradient-to-b from-[#840117] to-[#5F0010] rounded-full blur-[100px] animate-spin-slow"></div>
        
        {/* Rising heat blobs */}
        <div className="absolute bottom-[-10%] left-[20%] w-[40vw] h-[40vw] bg-[#840117] rounded-full blur-[80px] animate-rise"></div>
        
        <style>{`
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes rise {
            0%, 100% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-50px) scale(1.1); }
          }
          .animate-spin-slow { animation: spin-slow 60s linear infinite; }
          .animate-rise { animation: rise 20s ease-in-out infinite; }
        `}</style>
      </div>
    );
  }

  /* --- SPRING: Soft Pastel Bloom --- */
  if (season === "spring") {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#F4E0C7]">
        <NoiseOverlay />
        {/* Pink and Green merging blobs */}
        <div className="absolute top-[10%] left-[10%] w-[40vw] h-[40vw] bg-[#840117] rounded-full blur-[90px] animate-drift-1"></div>
        <div className="absolute top-[20%] right-[10%] w-[35vw] h-[35vw] bg-[#840117] rounded-full blur-[90px] animate-drift-2"></div>
        <div className="absolute bottom-[-10%] left-[30%] w-[50vw] h-[50vw] bg-[#840117] rounded-full blur-[100px] animate-drift-3"></div>

        <style>{`
          @keyframes drift-1 { 0%, 100% { transform: translate(0,0); } 50% { transform: translate(40px, 20px); } }
          @keyframes drift-2 { 0%, 100% { transform: translate(0,0); } 50% { transform: translate(-30px, 40px); } }
          @keyframes drift-3 { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
          .animate-drift-1 { animation: drift-1 20s ease-in-out infinite; }
          .animate-drift-2 { animation: drift-2 18s ease-in-out infinite; }
          .animate-drift-3 { animation: drift-3 25s ease-in-out infinite; }
        `}</style>
      </div>
    );
  }

  /* --- MONSOON: Moody Glass Window --- */
  if (season === "monsoon") {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#F4E0C7]">
        <NoiseOverlay />
        {/* Cool teal/gray blobs */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#840117] to-[#5F0010] z-0"></div>
        
        <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-[#840117] rounded-full blur-[100px] animate-sway"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] bg-[#DCC5A8] rounded-full blur-[100px] animate-sway-reverse"></div>

        <style>{`
          @keyframes sway { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(50px); } }
          @keyframes sway-reverse { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-50px); } }
          .animate-sway { animation: sway 15s ease-in-out infinite; }
          .animate-sway-reverse { animation: sway-reverse 18s ease-in-out infinite; }
        `}</style>
      </div>
    );
  }

  return null;
};

export { SEASON_CONFIG, getSeason, SeasonalParticles };