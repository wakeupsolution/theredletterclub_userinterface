
import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Search,
  ShoppingCart,
  User,
  Home,
  Heart,
  Leaf,
} from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Footer from "./Footer";

const STORE_ID = Number(import.meta.env.VITE_STORE_ID);

function GroceriesPage() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Categories
  const fetchCategory = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "https://api.theredletterclub.in/product/allcatedetails",
        {
          mode_fetchorall: 0,
          register_id: STORE_ID,
        }
      );

      const formatted = formatCategories(response.data.data);

      setCategories(formatted);

      console.log("Formatted Categories:", formatted);
    } catch (error) {
      console.error("Category fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Format Categories
  const formatCategories = (items) => {
    return items.map((item) => ({
      cat_id: item.categories_id || 0,
      name: item.categories_name || "",
      img: item.image_url,
    }));
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  // Category Click
  const handleCateitm = (category) => {
    console.log(category, "categorycategorycategory");

    if (!category.cat_id) {
      toast.error("Undefined Categories");
      return;
    }

    navigate("/category", {
      state: {
        id: category.cat_id,
        name: category.name,
        img: category.img,
      },
    });
  };

  const naviagte = useNavigate();

  return (
    // MAIN WRAPPER
    <div className="w-full min-h-screen flex flex-col relative bg-[#F4E0C7] font-sans">

      {/* LOADING */}
      {loading && (
        <div className="fixed inset-0 z-[999] bg-[#FFF5EA] backdrop-blur-sm flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-[#DCC5A8] border-t-[#840117] rounded-full animate-spin"></div>
        </div>
      )}

      {/* ======================= */}
      {/* MOBILE HEADER (< md)    */}
      {/* ======================= */}

      <div className="md:hidden fixed top-0 w-full z-50 bg-[#840117] h-20 flex items-center px-4 shadow-sm text-white">

        <ArrowLeft
          className="w-6 h-6 cursor-pointer"
          onClick={() => navigate(-1)}
        />

        <p className="flex-1 text-xl font-bold text-center pr-2">
          Categories
        </p>

      </div>

      {/* ======================= */}
      {/* DESKTOP HEADER (>= md)  */}
      {/* ======================= */}

      <div className="hidden md:flex fixed top-0 w-full z-50 bg-[#FFF5EA] h-20 items-center px-8 shadow-sm justify-between border-b border-[#DCC5A8]">

        {/* Logo Area */}

        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <span className="text-xl md:text-2xl font-black tracking-tighter text-[#840117] leading-none">
            The Red Letter Club
          </span>
        </div>

        {/* Desktop Search Bar */}
        {/* Existing search bar remains disabled */}

        {/* Desktop Nav Icons */}

        <div className="flex items-center gap-6 text-[#1B1B1B]">

          <div
            onClick={() => navigate("/profile")}
            className="flex flex-col items-center cursor-pointer text-[#1B1B1B] hover:text-[#840117] transition"
          >
            <User className="w-6 h-6" />

            <span className="text-xs font-medium">
              Profile
            </span>
          </div>

          <div
            onClick={() => navigate("/cart")}
            className="flex flex-col items-center cursor-pointer text-[#1B1B1B] hover:text-[#840117] transition relative"
          >
            <ShoppingCart className="w-6 h-6" />

            <span className="text-xs font-medium">
              Cart
            </span>
          </div>

        </div>
      </div>

      {/* ======================= */}
      {/* CONTENT AREA            */}
      {/* ======================= */}

      <div className="pt-20 md:pt-28 md:px-8 md:pb-8 relative z-10 flex-1">

        {/* MAIN CARD / GRID CONTAINER */}

        <div className="bg-[#FFF5EA] w-full rounded-t-[30px] md:rounded-2xl md:max-w-7xl md:mx-auto min-h-[calc(100vh-80px)] md:min-h-0 px-4 pt-6 pb-24 md:p-8 md:shadow-xl md:border md:border-[#DCC5A8]">

          {/* Section Title */}

          <div className="mb-6 flex items-center gap-2">

            <div>
              <h2 className="text-lg md:text-2xl font-bold text-[#1B1B1B] md:mb-1">
                Shop by Category
              </h2>

              <p className="hidden md:block text-[#5F0010] text-sm">
                Explore our wide range of products
              </p>
            </div>

          </div>

          <div className="h-[1px] bg-[#DCC5A8] mb-6 md:hidden" />

          {/* GRID LAYOUT */}

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-8">

            {categories.map((item, index) => (

              <div
                key={index}
                className="group flex flex-col items-center text-center cursor-pointer"
              >

                {/* Image Card */}

                <div
                  className="
                    relative w-full aspect-square
                    rounded-2xl
                    bg-[#FFF5EA]
                    border border-[#DCC5A8]
                    flex items-center justify-center
                    overflow-hidden
                    transition-all duration-300 ease-out
                    group-hover:shadow-lg
                    group-hover:-translate-y-1
                    group-hover:border-[#840117]
                  "
                  onClick={() => {
                    handleCateitm(item);
                  }}
                >

                  <img
                    src={item.img}
                    alt={item.name}
                    className="
                      max-w-[70%]
                      max-h-[70%]
                      object-contain
                      transition-transform duration-300
                      group-hover:scale-105
                    "
                  />

                </div>

                {/* Category Name */}

                <p
                  className="
                    mt-3
                    text-xs md:text-sm
                    font-medium
                    text-[#1B1B1B]
                    leading-tight
                    transition-colors
                    group-hover:text-[#840117]
                  "
                >
                  {item.name}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* DESKTOP FOOTER (>= md) */}

      <Footer />

    </div>
  );
}

export default function App() {
  return <GroceriesPage />;
}
