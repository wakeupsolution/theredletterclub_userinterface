import React, { useState, useEffect } from 'react';


import { 
  ArrowLeft, Bell, Smartphone, Mail,
  Snowflake, Sun, CloudRain, Flower2
} from 'lucide-react';

// --- SEASON CONFIG ---
const SEASON_CONFIG = {
  winter: {
    
    gradient: "bg-gradient-to-br from-[#840117] via-[#F4E0C7] to-[#5F0010]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    light: "bg-[#F4E0C7]",
    border: "border-[#DCC5A8]",
    icon: Snowflake,
  },
  summer: {
     
    gradient: "bg-gradient-to-br from-[#840117] via-[#F4E0C7] to-[#5F0010]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    light: "bg-[#F4E0C7]",
    border: "border-[#DCC5A8]",
    icon: Sun,
  },
  spring: {
     
    gradient: "bg-gradient-to-br from-[#840117] via-[#F4E0C7] to-[#5F0010]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    light: "bg-[#F4E0C7]",
    border: "border-[#DCC5A8]",
    icon: Flower2,
  },
  monsoon: {
     
    gradient: "bg-gradient-to-br from-[#840117] via-[#F4E0C7] to-[#5F0010]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    light: "bg-[#F4E0C7]",
    border: "border-[#DCC5A8]",
    icon: CloudRain,
  }
};

const getSeason = () => {
  const month = new Date().getMonth();
  if (month === 10 || month === 11 || month === 0) return "winter";
  if (month === 1 || month === 2) return "spring";
  if (month >= 3 && month <= 5) return "summer";
  return "monsoon";
};

// --- SETTINGS PAGE ---
const SettingsPage = () => {
  const [currentSeason, setCurrentSeason] = useState("spring");
  const [theme, setTheme] = useState(SEASON_CONFIG.spring);

  const [toggles, setToggles] = useState({
    push: true,
    email: false,
    sms: true,
  });

  useEffect(() => {
    const season = getSeason();
    setCurrentSeason(season);
    setTheme(SEASON_CONFIG[season]);
  }, []);

  const handleToggle = (key) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Reusable components
  const SettingsSection = ({ title, children }) => (
    <div className="mb-6">
      <h3 className="px-4 mb-2 text-xs font-bold text-[#1B1B1B] uppercase tracking-wider">
        {title}
      </h3>
      <div className="bg-[#FFF5EA] rounded-2xl shadow-sm border border-[#DCC5A8] overflow-hidden">
        {children}
      </div>
    </div>
  );

  const SettingsRow = ({ icon: Icon, label, subLabel, toggleKey }) => (
    <div
      onClick={() => handleToggle(toggleKey)}
      className="flex items-center justify-between p-4 border-b border-[#DCC5A8] last:border-0 cursor-pointer bg-[#5F0010] transition"
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${theme.light}`}>
          <Icon className={`w-5 h-5 ${theme.primaryText}`} />
        </div>
        <div>
          <p className="text-sm font-semibold text-[#1B1B1B]">{label}</p>
          {subLabel && <p className="text-xs text-[#1B1B1B]">{subLabel}</p>}
        </div>
      </div>

      {/* Toggle Switch */}
      <div
        className={`w-11 h-6 rounded-full p-1 transition-colors duration-200 ${
          toggles[toggleKey] ? theme.primary : "bg-[#DCC5A8]"
        }`}
      >
        <div
          className={`w-4 h-4 bg-[#FFF5EA] rounded-full shadow-md transform transition-transform duration-200 ${
            toggles[toggleKey] ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen font-sans ${theme.gradient} pb-10`}>

      {/* HEADER */}
      <div className="bg-[#FFF5EA] sticky top-0 z-20 shadow-sm mb-6">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center gap-3">
          <ArrowLeft className="w-6 h-6 text-[#1B1B1B] cursor-pointer" />
          <h1 className="font-bold text-lg text-[#1B1B1B]">Settings</h1>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-2xl mx-auto px-4">

        {/* ONLY NOTIFICATIONS SECTION */}
        <SettingsSection title="Notifications">

          <SettingsRow
            icon={Bell}
            label="Push Notifications"
            subLabel="Order updates, offers"
            toggleKey="push"
          />

          
        </SettingsSection>

      </div>
    </div>
  );
};

export default SettingsPage;
