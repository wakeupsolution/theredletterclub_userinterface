import React, { useState, useEffect } from "react";
import {
  Heart, Trash2, ShoppingCart, ArrowLeft,
  Snowflake, Sun, Flower2, CloudRain, Gift, Thermometer, Leaf
} from "lucide-react";

import { getFavorites, toggleFavorite } from "../api/favoriteAPI"; 
// import { handleAddToCart } from "../api/cartAPI"; 

// --- 1. YOUR SEASONAL CONFIGURATION ---
const SEASON_CONFIG = {
  winter: {
    
    gradient: "bg-gradient-to-br from-[#840117] via-[#F4E0C7] to-[#5F0010]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    accent: "bg-[#840117]",
    accentText: "text-[#1B1B1B]",
    cardBg: "bg-[#FFF5EA] border-[#DCC5A8]",
    icon: Snowflake,
    bannerTone: "brightness-105 saturate-50",
    badge: "bg-[#840117] text-[#FFFFFF]",
    offerIcon: <Gift size={18} className="text-[#1B1B1B]" />
  },
  summer: {
     
    gradient: "bg-gradient-to-br from-[#840117] via-[#F4E0C7] to-[#5F0010]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    accent: "bg-[#840117]",
    accentText: "text-[#1B1B1B]",
    cardBg: "bg-[#FFF5EA] border-[#DCC5A8]",
    icon: Sun,
    bannerTone: "saturate-150 contrast-110",
    badge: "bg-[#840117] text-[#FFFFFF]",
    offerIcon: <Thermometer size={18} className="text-[#1B1B1B]" />
  },
  spring: {
     
    gradient: "bg-gradient-to-br from-[#840117] via-[#F4E0C7] to-[#5F0010]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    accent: "bg-[#840117]",
    accentText: "text-[#1B1B1B]",
    cardBg: "bg-[#FFF5EA] border-[#DCC5A8]",
    icon: Flower2,
    bannerTone: "contrast-105 brightness-110",
    badge: "bg-[#840117] text-[#FFFFFF]",
    offerIcon: <Leaf size={18} className="text-[#1B1B1B]" />
  },
  monsoon: {
     
    gradient: "bg-gradient-to-br from-[#840117] via-[#F4E0C7] to-[#5F0010]",
    primary: "bg-[#840117]",
    primaryText: "text-[#1B1B1B]",
    accent: "bg-[#840117]",
    accentText: "text-[#1B1B1B]",
    cardBg: "bg-[#FFF5EA] border-[#DCC5A8]",
    icon: CloudRain,
    bannerTone: "contrast-125 brightness-90 sepia-[.2]",
    badge: "bg-[#840117] text-[#FFFFFF]",
    offerIcon: <CloudRain size={18} className="text-[#1B1B1B]" />
  }
};

const getSeason = () => {
  const month = new Date().getMonth();
  if (month === 10 || month === 11 || month === 0) return "winter";
  if (month === 1 || month === 2) return "spring";
  if (month >= 3 && month <= 5) return "summer";
  return "monsoon";
};

const SavedProducts = () => {
  const currentKey = getSeason();
  const theme = SEASON_CONFIG[currentKey];
  const SeasonIcon = theme.icon;

  const [savedItems, setSavedItems] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const res = await getFavorites(token);
      setSavedItems(res.data.favorites);
    } catch (error) {
      console.log("Error loading favorites:", error);
    }
  };

  const handleRemove = async (product_id) => {
 
    try {
      await toggleFavorite(product_id, token);
      setSavedItems(savedItems.filter(item => item.product_id !== product_id));
    } catch (error) {
      console.log("Error removing item:", error);
    }
  };

  return (
    <div className={`min-h-screen p-4 md:p-8 transition-colors duration-500 ${theme.gradient}`}>

      {/* Header */}
      <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1B1B1B] flex items-center gap-2">
            <Heart className={`fill-current ${theme.primaryText}`} /> Saved Items
            <span className="text-sm font-normal text-[#1B1B1B] ml-2">
              ({savedItems.length})
            </span>
          </h1>

          <div className={`mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${theme.accent} ${theme.accentText}`}>
            <SeasonIcon size={12} />
            {theme.name} Edition
          </div>
        </div>

        <button className={`text-sm font-semibold hover:underline flex items-center gap-1 ${theme.primaryText}`}>
          <ArrowLeft size={16} /> Continue Shopping
        </button>
      </div>

      {/* Items */}
      <div className="max-w-4xl mx-auto">
        {savedItems.length === 0 ? (
          // Empty State
          <div className={`${theme.cardBg} backdrop-blur-sm rounded-2xl shadow-sm p-12 text-center border`}>
            <div className={`mx-auto w-20 h-20 ${theme.accent} rounded-full flex items-center justify-center mb-4`}>
              <Heart className={`w-10 h-10 ${theme.primaryText}`} />
            </div>
            <h3 className="text-xl font-bold text-[#1B1B1B]">Your wishlist is empty</h3>
            <p className="text-[#1B1B1B] mb-6">
              Explore our {theme.name} collection and save your favorites.
            </p>
          
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {savedItems.map((item) => (
              <div key={item.fav_id} className={`${theme.cardBg} p-4 rounded-xl shadow-sm flex gap-4 items-center border transition hover:shadow-md`}>

                {/* Product Image */}
                <div className={`w-24 h-24 flex-shrink-0 bg-[#F4E0C7] rounded-lg overflow-hidden ${theme.bannerTone}`}>
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-contain" />
                </div>

                {/* Product Details */}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-[#1B1B1B] text-lg">{item.title}</h3>
                      <p className="text-[#1B1B1B] text-sm">{item.unit}</p>
                    </div>
                    <p className={`font-bold text-lg ${theme.primaryText}`}>₹{item.price}</p>
                  </div>

                  {/* Stock */}
                  <div className="mt-2 flex items-center gap-2">
                    {item.instock ? (
                      <span className="text-xs bg-[#840117] text-[#1B1B1B] px-2 py-1 rounded-full font-medium">In Stock</span>
                    ) : (
                      <span className="text-xs bg-[#840117] text-[#1B1B1B] px-2 py-1 rounded-full font-medium">Out of Stock</span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={() => handleAddToCart(item)}
                      disabled={!item.instock}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm
                      ${item.instock
                          ? `${theme.primary} text-[#FFFFFF] hover:opacity-90`
                          : "bg-[#F4E0C7] text-[#1B1B1B] cursor-not-allowed"
                        }`}
                    >
                      <ShoppingCart size={16} />
                      Add to Cart
                    </button>

                    <button
                      onClick={() => handleRemove(item.fav_product_id || item.product_id)}
                      className="px-4 py-2 border border-[#DCC5A8] text-[#1B1B1B] rounded-lg bg-[#5F0010] text-[#5F0010] border-[#5F0010] transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedProducts;
