import React, { useState, useRef, useEffect } from "react";
import API from "../api/auth";
import {
  ArrowLeft,
  Home,
  Briefcase,
  Navigation,
  MapPin,
  Search,
  Crosshair,
  Loader2, // Imported Loader2 for animation
} from "lucide-react";
import { useNavigate } from "react-router-dom";

/* ---------------- SEASON CONFIG ---------------- */
const SEASON_CONFIG = {
  winter: {
    gradient: "bg-[#FFF5EA]",
    primary: "bg-[#840117]",
    primaryRing: "focus:ring-[#DCC5A8]",
    primaryText: "text-[#1B1B1B]",
    border: "border-[#DCC5A8]",
    light: "bg-[#F4E0C7]",
  },
  summer: {
    gradient: "bg-[#F4E0C7]",
    primary: "bg-[#840117]",
    primaryRing: "focus:ring-[#DCC5A8]",
    primaryText: "text-[#1B1B1B]",
    border: "border-[#DCC5A8]",
    light: "bg-[#F4E0C7]",
  },
  spring: {
    gradient: "bg-[#F4E0C7]",
    primary: "bg-[#840117]",
    primaryRing: "focus:ring-[#DCC5A8]",
    primaryText: "text-[#1B1B1B]",
    border: "border-[#DCC5A8]",
    light: "bg-[#F4E0C7]",
  },
  monsoon: {
    gradient: "bg-[#F4E0C7]",
    primary: "bg-[#840117]",
    primaryRing: "focus:ring-[#DCC5A8]",
    primaryText: "text-[#1B1B1B]",
    border: "border-[#DCC5A8]",
    light: "bg-[#F4E0C7]",
  },
};

const getSeason = () => {
  const m = new Date().getMonth();
  if ([10, 11, 0].includes(m)) return "winter";
  if ([1, 2].includes(m)) return "spring";
  if (m >= 3 && m <= 5) return "summer";
  return "monsoon";
};

const AddNewAddressPage = () => {
  const navigate = useNavigate();
  const theme = SEASON_CONFIG[getSeason()];

  // 1. Loading State
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");

  const [detectedAddress, setDetectedAddress] = useState("");
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    line1: "",
    line2: "",
    landmark: "",
    city: "",
    pin: "",
    type: "Home",
    lat: null,
    lon: null,
  });

  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const searchInputRef = useRef(null);

  const handleChange = (k, v) => setAddress((p) => ({ ...p, [k]: v }));
  useEffect(() => {
    const interval = setInterval(() => {
      if (window.__APP_LOCATION__) {
        console.log("✅ Got location from App:", window.__APP_LOCATION__);
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  /* ---------------- AUTOFILL ---------------- */
  const fetchAutofill = async (lat, lng) => {
    setLoading(true); // Start Loading
    try {
      const { data } = await API.get(
        `/auser/autofill-location?lat=${lat}&lng=${lng}`,
      );

      if (data.status === 1) {
        const a = data.parsed;
        setAddress((p) => ({
          ...p,
          lat,
          lon: lng,
          line1: a.building || "",
          line2: a.area || a.street || "",
          city: a.city || "",
          pin: a.pincode || "",
        }));
        setDetectedAddress(data.address);
      }
    } catch (error) {
      console.error("Autofill error", error);
    } finally {
      // Small delay to make the transition smoother/less jittery
      setTimeout(() => setLoading(false), 500);
    }
  };
  useEffect(() => {
    const checkExistingAddress = async () => {
      try {
        setLoading(true);

        const { data } = await API.get("/auser/list");

        if (Array.isArray(data) && data.length > 0) {
          // Redirect with existing address
          navigate("/edit-address", {
            state: { address: data[0] },
            replace: true,
          });
        }
      } catch (err) {
        console.log("Address check error:", err);
      } finally {
        setLoading(false);
      }
    };

    checkExistingAddress();
  }, [navigate]);

  /* ---------------- MAP INIT ---------------- */
  useEffect(() => {
    if (!mapRef.current || !window.google) return;

    mapInstanceRef.current = new window.google.maps.Map(mapRef.current, {
      center: { lat: 13.0678784, lng: 80.1767424 },
      zoom: 17,
      disableDefaultUI: true,
      zoomControl: false,
    });

    markerRef.current = new window.google.maps.Marker({
      position: { lat: 13.0678784, lng: 80.1767424 },
      map: mapInstanceRef.current,
      draggable: true,
      animation: window.google.maps.Animation.DROP,
    });

    markerRef.current.addListener("dragend", (e) =>
      fetchAutofill(e.latLng.lat(), e.latLng.lng()),
    );

    mapInstanceRef.current.addListener("click", (e) => {
      markerRef.current.setPosition(e.latLng);
      fetchAutofill(e.latLng.lat(), e.latLng.lng());
    });

    const ac = new window.google.maps.places.Autocomplete(
      searchInputRef.current,
      { types: ["geocode", "establishment"] },
    );

    ac.addListener("place_changed", () => {
      const p = ac.getPlace();
      if (!p.geometry) return;
      markerRef.current.setPosition(p.geometry.location);
      mapInstanceRef.current.setCenter(p.geometry.location);
      fetchAutofill(p.geometry.location.lat(), p.geometry.location.lng());
    });
  }, []);

  /* ---------------- CURRENT LOCATION ---------------- */
  const getCurrentLocation = () => {
    setLoading(true);

    // ✅ 1) First check location injected from App (WebView)
    const appLoc = window.__APP_LOCATION__;

    if (appLoc?.lat && appLoc?.lng) {
      const pos = { lat: appLoc.lat, lng: appLoc.lng };

      mapInstanceRef.current.setCenter(pos);
      markerRef.current.setPosition(pos);

      fetchAutofill(appLoc.lat, appLoc.lng);
      return;
    }

    // ✅ 2) Normal Browser fallback
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (p) => {
          const pos = { lat: p.coords.latitude, lng: p.coords.longitude };
          mapInstanceRef.current.setCenter(pos);
          markerRef.current.setPosition(pos);

          fetchAutofill(p.coords.latitude, p.coords.longitude);
        },
        (error) => {
          console.error("Geolocation error", error);
          setLoading(false);
        },
        { enableHighAccuracy: true, timeout: 10000 },
      );
    } else {
      setLoading(false);
    }
  };

  const validate = () => {
    const e = {};
    if (!address.name.trim()) e.name = "Full name is required";
    if (!address.phone) {
      e.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(address.phone)) {
      e.phone = "Phone number must be exactly 10 digits";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ---------------- SAVE ---------------- */
  const saveAddress = async () => {
    setApiError(""); // ✅ clear previous errors

    if (!validate()) return;

    const payload = {
      name: address.name.trim(),
      phone: address.phone,
      Building: address.line1,
      street: address.line2,
      landmark: address.landmark,
      city: address.city,
      pincode: address.pin,
      address_type: address.type,
      lat: address.lat,
      lng: address.lon,
      is_default: false,
      full_address: detectedAddress,
    };

    try {
      setLoading(true);

      const { data } = await API.post("/auser/add", payload);

      if (data.status === 1) {
        navigate("/cart", { state: { addressAdded: true } });
      }
    } catch (e) {
      console.error(e);

      const msg =
        e?.response?.data?.message|| "Something went wrong. Please try again";

      if (
        msg.includes("unique_user_address") ||
        msg.includes("duplicate key")
      ) {
        setApiError(
          "✅ Address already added. Please edit your existing address.",
        );
        return;
      }

      setApiError(msg);
    } finally {
      setLoading(false);
    }
  };

  const formFields = [
    { label: "Full Name", key: "name", colSpan: "col-span-2" },
    { label: "Phone Number", key: "phone", colSpan: "col-span-2" },
    {
      label: "Address",
      
      key: "line1",
      colSpan: "col-span-2 md:col-span-1",
    },
    {
      label: "Street / Area",
      key: "line2",
      colSpan: "col-span-2 md:col-span-1",
    },
    { label: "Landmark", key: "landmark", colSpan: "col-span-2" },
    { label: "City", key: "city", colSpan: "col-span-1" },
    { label: "Pincode", key: "pin", colSpan: "col-span-1" },
  ];

  return (
    <div className={`min-h-screen ${theme.gradient} font-sans text-[#1B1B1B]`}>
      {/* HEADER */}
      <div className="bg-[#FFF5EA] backdrop-blur-md sticky top-0 z-30 border-b border-[#DCC5A8]">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full bg-[#5F0010] transition-colors"
          >
            <ArrowLeft size={20} className="text-[#1B1B1B]" />
          </button>
          <h1 className="font-bold text-xl tracking-tight">Add New Address</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: MAP */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="bg-[#FFF5EA] p-1 rounded-3xl shadow-xl shadow-[#DCC5A8] border border-[#DCC5A8] relative overflow-hidden group">
              {/* Map Search Overlay */}
              <div className="absolute top-4 left-4 right-4 z-10">
                <div className="relative shadow-lg rounded-xl">
                  <div className="absolute left-3 top-3 text-[#1B1B1B]">
                    <Search size={18} />
                  </div>
                  <input
                    ref={searchInputRef}
                    className="w-full pl-10 pr-4 py-3 bg-[#FFF5EA] rounded-xl text-sm font-medium outline-none focus:ring-2 ring-[#DCC5A8] text-[#1B1B1B] placeholder:text-[#1B1B1B]"
                    placeholder="Search location..."
                  />
                </div>
              </div>

              {/* Map Container */}
              <div
                ref={mapRef}
                className="h-[400px] w-full rounded-2xl bg-[#F4E0C7]"
              />

              {/* Center Pin Indicator */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 opacity-0 group-hover:opacity-50 transition-opacity">
                <MapPin
                  size={40}
                  className={`fill-current ${theme.primaryText} mb-8`}
                />
              </div>
            </div>

            {/* NEW SEPARATE CURRENT LOCATION BUTTON */}
            <button
              onClick={getCurrentLocation}
              disabled={loading}
              className={`
                w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 
                border-2 font-semibold transition-all duration-200
                ${
                  loading
                    ? "bg-[#FFF5EA] border-[#DCC5A8] text-[#1B1B1B] cursor-not-allowed"
                    : `bg-[#FFF5EA] ${theme.border} ${theme.primaryText} hover:${theme.light} border-[#5F0010] shadow-sm`
                }
              `}
            >
              {loading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Crosshair size={18} />
              )}
              {loading ? "Detecting location..." : "Use Current Location"}
            </button>

            {/* Detected Address Display */}
            {detectedAddress && (
              <div className="bg-[#FFF5EA] backdrop-blur border border-[#DCC5A8] p-4 rounded-xl text-sm text-[#1B1B1B] flex gap-3 items-start">
                <MapPin
                  className={`shrink-0 mt-0.5 ${theme.primaryText}`}
                  size={16}
                />
                <span>{detectedAddress}</span>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: FORM */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FFF5EA] rounded-3xl shadow-sm border border-[#DCC5A8] p-6 md:p-8 relative overflow-hidden">
              {/* ---------------- LOADING OVERLAY ---------------- */}
              {loading && (
                <div className="absolute inset-0 z-20 bg-[#FFF5EA] backdrop-blur-[2px] flex flex-col items-center justify-center text-[#1B1B1B] rounded-3xl">
                  <Loader2
                    size={40}
                    className={`animate-spin mb-2 ${theme.primaryText}`}
                  />
                  <p className="text-sm font-medium animate-pulse">
                    Fetching address details...
                  </p>
                </div>
              )}
              {/* ------------------------------------------------- */}

              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-[#1B1B1B]">
                  Address Details
                </h2>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded ${theme.light} ${theme.primaryText}`}
                >
                  Auto-filled
                </span>
              </div>

              {/* Address Type Selector */}
              <div className="mb-8">
                <label className="block text-xs font-bold text-[#1B1B1B] uppercase tracking-wider mb-3">
                  Address Type
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Home", icon: Home },
                    { label: "Work", icon: Briefcase },
                    { label: "Other", icon: Navigation },
                  ].map((item) => {
                    const active = address.type === item.label;
                    return (
                      <button
                        key={item.label}
                        onClick={() => handleChange("type", item.label)}
                        className={`
                          flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-semibold transition-all duration-200
                          ${
                            active
                              ? `${theme.primary} border-[#DCC5A8] text-[#FFFFFF] shadow-md shadow-[#DCC5A8]`
                              : "bg-[#FFF5EA] border-[#DCC5A8] text-[#1B1B1B] bg-[#5F0010] border-[#5F0010]"
                          }
                        `}
                      >
                        <item.icon size={16} />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Inputs Grid */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                {formFields.map(({ label, key, colSpan }) => (
                  <div key={key} className={colSpan}>
                    <label className="block text-xs font-semibold text-[#1B1B1B] mb-1.5 ml-1">
                      {label}
                      {(key === "name" || key === "phone") && (
                        <span className="text-[#1B1B1B] ml-1">*</span>
                      )}
                    </label>

                    <input
                      disabled={loading} // Disable inputs during loading
                      value={address[key] || ""}
                      onChange={(e) => {
                        handleChange(key, e.target.value);
                        setErrors((p) => ({ ...p, [key]: "" }));
                      }}
                      className={`
                        w-full px-4 py-3 rounded-xl border
                        ${
                          loading
                            ? "bg-[#F4E0C7] text-[#1B1B1B]"
                            : "bg-[#FFF5EA] text-[#1B1B1B]"
                        }
                        ${
                          errors[key]
                            ? "border-[#DCC5A8] ring-2 ring-[#DCC5A8]"
                            : "border-[#DCC5A8]"
                        }
                        text-sm font-medium transition-all
                        focus:bg-[#FFF5EA] focus:outline-none focus:ring-2
                        ${
                          errors[key] ? "focus:ring-[#DCC5A8]" : theme.primaryRing
                        }
                      `}
                      placeholder={`Enter ${label.toLowerCase()}`}
                      inputMode={key === "phone" ? "numeric" : "text"}
                      maxLength={key === "phone" ? 10 : undefined}
                    />

                    {errors[key] && (
                      <p className="mt-1 text-xs text-[#1B1B1B] font-medium ml-1">
                        {errors[key]}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Save Button */}
              <div className="mt-8 pt-6 border-t border-[#DCC5A8]">
                {apiError && (
                  <div className="mb-4 p-3 rounded-xl bg-[#F4E0C7] border border-[#DCC5A8] text-[#1B1B1B] text-sm font-semibold">
                    {apiError}
                  </div>
                )}

                <button
                  onClick={saveAddress}
                  disabled={loading} // Prevent save during loading
                  className={`
                        w-full py-4 rounded-xl text-[#FFFFFF] font-bold text-lg shadow-xl shadow-[#DCC5A8] 
                        ${
                          loading
                            ? "bg-[#DCC5A8] cursor-wait"
                            : `${theme.primary} hover:opacity-90 active:scale-[0.98]`
                        }
                        transition-all flex justify-center items-center gap-2
                    `}
                >
                  {loading ? "Please Wait..." : "Save Address"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddNewAddressPage;
