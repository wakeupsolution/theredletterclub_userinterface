// src/SEASON_CONFIG.jsx

import { Snowflake, Sun, CloudRain, Flower2 } from "lucide-react";

// --- THEME CONFIGURATION ---

const COMMON = {
  cardBg: "bg-[#FFF5EA]",
  badge: "bg-[#840117]",
  bannerTone: "",
  accentText: "text-[#1B1B1B]",
};

const SEASON_CONFIG = {
  winter: {
    
    gradient: "bg-[#F4E0C7]",
    primary: "bg-[#840117]",
    primaryText: "bg-[#FFF5EA]",
    accent: "bg-[#F4E0C7]",
    accentText: "text-[#1B1B1B]",
    border: "border-[#DCC5A8]",
    icon: Snowflake,
    bannerGradient: "bg-[#840117]",
    mobileHeader: "bg-[#840117]",
    ...COMMON,
  },

  summer: {
     
    gradient: "bg-[#F4E0C7]",
    primary: "bg-[#840117]",
    primaryText:"bg-[#FFF5EA]",
    accent: "bg-[#F4E0C7]",
    accentText: "text-[#1B1B1B]",
    border: "border-[#DCC5A8]",
    icon: Sun,
    bannerGradient: "bg-[#840117]",
    mobileHeader: "bg-[#840117]",
    ...COMMON,
  },

  spring: {
     
    gradient: "bg-[#F4E0C7]",
    primary: "bg-[#840117]",
    primaryText: "bg-[#FFF5EA]",
    accent: "bg-[#F4E0C7]",
    accentText: "text-[#1B1B1B]",
    border: "border-[#DCC5A8]",
    icon: Flower2,
    bannerGradient: "bg-[#840117]",
    mobileHeader: "bg-[#840117]",
    ...COMMON,
  },

  monsoon: {
     
    gradient: "bg-[#F4E0C7]",
    primary: "bg-[#840117]",
    primaryText:"bg-[#FFF5EA]",
    accent: "bg-[#F4E0C7]",
    accentText: "text-[#1B1B1B]",
    border: "border-[#DCC5A8]",
    icon: CloudRain,
    bannerGradient: "bg-[#840117]",
    mobileHeader: "bg-[#840117]",
    ...COMMON,
  },
};

// --- SEASON DETECTION ---

const getSeason = () => {
  const month = new Date().getMonth();

  if (month === 10 || month === 11 || month === 0) return "winter";
  if (month === 1 || month === 2) return "spring";
  if (month >= 3 && month <= 5) return "summer";

  return "monsoon";
};

// --- PLAIN BACKGROUND COMPONENT ---

const SeasonalParticles = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        backgroundColor: "#F4E0C7",
      }}
    />
  );
};

// --- EXPORTS ---

export { SEASON_CONFIG, getSeason, SeasonalParticles };