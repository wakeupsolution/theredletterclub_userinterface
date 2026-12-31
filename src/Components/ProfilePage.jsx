import React, { useState, useEffect } from "react";
import {
  Snowflake,
  Sun,
  CloudRain,
  Flower2,
  User,
  MapPin,
  ShoppingBag,
  LogOut,
  ChevronRight,
  Edit2,
  Phone,
  X,
} from "lucide-react";
import { getProfileAPI, updateProfileAPI } from "../api/profileAPI";
import { useNavigate } from "react-router-dom";

// --- 1. SEASON CONFIG (Kept same) ---
const SEASON_CONFIG = {
  winter: {
   
    gradient: "bg-gradient-to-br from-[#840117] via-[#F4E0C7] to-[#5F0010]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    accent: "bg-[#F4E0C7]",
    border: "border-[#DCC5A8]",
    icon: Snowflake,
    bannerGradient: "bg-gradient-to-r from-[#840117] to-[#5F0010]",
    ring: "focus:ring-[#DCC5A8]",
  },
  summer: {
     
    gradient: "bg-gradient-to-br from-[#840117] via-[#F4E0C7] to-[#5F0010]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    accent: "bg-[#F4E0C7]",
    border: "border-[#DCC5A8]",
    icon: Sun,
    bannerGradient: "bg-gradient-to-r from-[#840117] to-[#5F0010]",
    ring: "focus:ring-[#DCC5A8]",
  },
  spring: {
     
    gradient: "bg-gradient-to-br from-[#840117] via-[#F4E0C7] to-[#5F0010]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    accent: "bg-[#F4E0C7]",
    border: "border-[#DCC5A8]",
    icon: Flower2,
    bannerGradient: "bg-gradient-to-r from-[#840117] to-[#5F0010]",
    ring: "focus:ring-[#DCC5A8]",
  },
  monsoon: {
     
    gradient: "bg-gradient-to-br from-[#840117] via-[#F4E0C7] to-[#5F0010]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    accent: "bg-[#F4E0C7]",
    border: "border-[#DCC5A8]",
    icon: CloudRain,
    bannerGradient: "bg-gradient-to-r from-[#840117] to-[#5F0010]",
    ring: "focus:ring-[#DCC5A8]",
  },
};

const getSeason = () => {
  const month = new Date().getMonth();
  if (month === 10 || month === 11 || month === 0) return "winter";
  if (month === 1 || month === 2) return "spring";
  if (month >= 3 && month <= 5) return "summer";
  return "monsoon";
};

const ProfilePage = () => {
  const navigate = useNavigate();
  const currentSeason = getSeason();
  const theme = SEASON_CONFIG[currentSeason];
  const SeasonIcon = theme.icon;

  // --- USER STATE (Backend returns only name + phone) ---
  const [user, setUser] = useState({
    name: "",
    phone: "",
    avatar: "null", // fallback avatar
  });

  // Temporary Form State (for editing)
  const [formData, setFormData] = useState(user);

  const [isEditing, setIsEditing] = useState(false);

  // --- LOAD PROFILE FROM BACKEND ---
  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await getProfileAPI();

      // Merge with fallback avatar/email
      const profileData = {
        ...user,
        ...res.data,
      };

      setUser(profileData);
      setFormData(profileData);
    } catch (err) {
      console.log("Error loading profile:", err);
    }
  };

  // --- SAVE PROFILE ---
  const handleSave = async () => {
    try {
      await updateProfileAPI(formData);
      setUser(formData);
      setIsEditing(false);
    } catch (err) {
      console.log("Error updating profile:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleremove = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  const menuItems = [
    {
      icon: ShoppingBag,
      label: "My Orders",
      sub: "Check order status",
      route: "/orders",
    },
    {
      icon: MapPin,
      label: "Saved Addresses",
      sub: "Home, Office",
      route: "/addresses",
    },
  ];

  return (
    <div
      className={`min-h-screen ${theme.gradient} transition-colors duration-500 pb-10 relative`}
    >
      {/* --- Top Banner --- */}
      <div
        className={`${theme.bannerGradient} h-48 relative overflow-hidden rounded-b-[2rem] shadow-lg`}
      >
        <div className="absolute top-6 left-6">
          <h1 className="text-[#FFFFFF] text-xl font-bold">My Profile</h1>
        </div>
        <div className="absolute top-6 right-6 flex items-center gap-2 bg-[#FFF5EA] backdrop-blur-md px-3 py-1.5 rounded-full border border-[#DCC5A8]">
          <SeasonIcon className="w-4 h-4 text-[#FFFFFF]" />
          <span className="text-[#FFFFFF] text-xs font-semibold">{theme.name}</span>
        </div>
      </div>

      {/* --- Profile Card --- */}
      <div className="px-5 -mt-20">
        <div className="bg-[#FFF5EA] rounded-2xl shadow-xl p-6 relative">
          {/* Edit Button */}

          {/* User Display Info */}
          <div className="flex flex-col items-center">
            <div
              className={`
    w-24 h-24 rounded-full border-4 border-[#DCC5A8] shadow-md
    flex items-center justify-center
    ${theme.primary} text-[#FFFFFF]
    text-3xl font-bold uppercase
  `}
            >
              {user.name?.charAt(0) || "?"}
            </div>

            <h2 className="mt-3 text-2xl font-bold text-[#1B1B1B]">
              {user.name}
            </h2>

            <div className="flex items-center gap-2 text-[#1B1B1B] text-sm mt-1">
              <Phone size={14} /> <span>{user.phone}</span>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="mt-6 space-y-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.route)}
              className="w-full bg-[#FFF5EA] p-4 rounded-xl shadow-sm flex items-center justify-between hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`p-3 rounded-lg ${theme.accent} ${theme.primaryText}`}
                >
                  <item.icon size={22} />
                </div>
                <div>
                  <h4 className="font-semibold text-[#1B1B1B]">{item.label}</h4>
                  <p className="text-xs text-[#1B1B1B]">{item.sub}</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-[#1B1B1B]" />
            </button>
          ))}

          <button
            className="w-full bg-[#FFF5EA] p-4 rounded-xl shadow-sm flex items-center gap-4 text-[#1B1B1B]"
            onClick={handleremove}
          >
            <LogOut size={22} />
            <span className="font-semibold">Log Out</span>
          </button>
        </div>
      </div>

      {/* EDIT POPUP */}
    </div>
  );
};

export default ProfilePage;
