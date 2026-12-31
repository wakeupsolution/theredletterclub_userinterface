import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  MapPin,
  Package,
  CreditCard
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { SEASON_CONFIG, getSeason } from "../SEASON_CONFIG";
import { getSingleOrderDetailAPI } from "../api/orderAPI";

const OrderDetailPage = () => {
  const navigate = useNavigate();
  const { orderid } = useParams();

  const currentSeason = getSeason();
  const theme = SEASON_CONFIG[currentSeason];
  const SeasonIcon = theme.icon;

  const [loading, setLoading] = useState(true);
  const [orderData, setOrderData] = useState(null);

  useEffect(() => {
    const fetchOrderDetail = async () => {
      try {
        const res = await getSingleOrderDetailAPI(orderid);
        if (res.data.status === 1) {
          setOrderData(res.data.data);
          console.log("res",res.data)
        }
      } catch (err) {
        console.error("Order detail fetch error", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetail();
  }, [orderid]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[#1B1B1B]">Loading order details...</p>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[#1B1B1B]">Order not found</p>
      </div>
    );
  }

  /* 🔒 READ VALUES FROM DB (NO RECALCULATION) */
 const subtotal = Number(orderData?.billdetails?.item_total || 0);
const handlingFee = Number(orderData?.billdetails?.handling_fee || 0);
const deliveryFee = Number(orderData?.billdetails?.delivery_fee || 0);
const discount = Number(orderData?.billdetails?.discount || 0);
const grandTotal = Number(orderData?.billdetails?.total_amount || 0);

  return (
    <div className={`min-h-screen ${theme.gradient} pb-24`}>

      {/* HEADER (UNCHANGED) */}
      <div className="bg-[#FFF5EA] sticky top-0 z-20 shadow-sm px-4 py-4 flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-full bg-[#5F0010] transition"
        >
          <ArrowLeft size={24} />
        </button>

        <div className="flex-1">
          <h1 className="font-bold text-lg">Order Details</h1>
          <p className="text-xs text-[#1B1B1B]">Order ID: #{orderid}</p>
        </div>

        <div
          className={`px-3 py-1 rounded-full ${theme.light} ${theme.primaryText} text-xs font-bold flex items-center gap-1`}
        >
          <SeasonIcon size={12} /> {theme.name}
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-3xl mx-auto p-4 space-y-5">

        {/* ITEMS */}
        <div className="bg-[#FFF5EA] rounded-2xl shadow-sm border border-[#DCC5A8]">
          <div className="px-5 py-4 border-b border-[#DCC5A8] flex items-center gap-2">
            <Package className="w-5 h-5 text-[#1B1B1B]" />
            <h3 className="font-bold text-[#1B1B1B]">
              Items ({orderData.itmdetails.length})
            </h3>
          </div>

          {orderData.itmdetails.map((item, index) => (
            <div
              key={index}
              className="px-5 py-4 flex justify-between items-center border-b last:border-b-0"
            >
              <div>
                <p className="font-semibold text-[#1B1B1B]">
                  {item.itmname}
                </p>
                <p className="text-xs text-[#1B1B1B] mt-1">
                  {item.qty} × {item.unit}
                </p>
              </div>

              <p className="font-bold text-[#1B1B1B]">
                ₹{item.total}
              </p>
            </div>
          ))}
        </div>

        {/* ADDRESS & PAYMENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* ADDRESS */}
          <div className="bg-[#FFF5EA] p-5 rounded-2xl shadow-sm border border-[#DCC5A8]">
            <h3 className="font-bold flex items-center gap-2 mb-3 text-[#1B1B1B]">
              <MapPin size={18} /> Delivery Address
            </h3>
            <p className="text-sm text-[#1B1B1B] leading-relaxed">
              {orderData.address}
            </p>
          </div>

          {/* PAYMENT */}
          <div className="bg-[#FFF5EA] p-5 rounded-2xl shadow-sm border border-[#DCC5A8]">
            <h3 className="font-bold flex items-center gap-2 mb-3 text-[#1B1B1B]">
              <CreditCard size={18} /> Payment Details
            </h3>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#1B1B1B]">Method</span>
                <span className="font-semibold text-[#1B1B1B]">
                  {orderData.paydetails.pay_mode}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1B1B1B]">Date</span>
                <span className="font-semibold text-[#1B1B1B]">
                  {orderData.paydetails.pay_date}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* BILL SUMMARY */}
        <div className="bg-[#FFF5EA] p-6 rounded-2xl shadow-sm border border-[#DCC5A8]">
          <h3 className="font-bold text-[#1B1B1B] mb-4">
            Bill Summary
          </h3>

        <div className="space-y-3 text-sm">

  <div className="flex justify-between text-[#1B1B1B]">
    <span>Subtotal</span>
    <span>₹{subtotal}</span>
  </div>

  <div className="flex justify-between text-[#1B1B1B]">
    <span>Handling Fee</span>
    <span>₹{handlingFee}</span>
  </div>

  <div className="flex justify-between text-[#1B1B1B]">
    <span>Delivery Fee</span>
    <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
  </div>

  {/* ✅ COUPON */}
 {discount > 0 && (
  <div className="flex justify-between items-center bg-[#F4E0C7] border border-[#DCC5A8] px-3 py-2 rounded-lg text-[#1B1B1B]">
    <span>🎉 {orderData.billdetails.coupon_code}</span>
    <span>-₹{discount}</span>
  </div>
)}



  <div className="border-t pt-3 flex justify-between items-center">
    <span className="text-base font-bold text-[#1B1B1B]">Grand Total</span>
    <span className={`text-xl font-extrabold ${theme.primaryText}`}>
      ₹{grandTotal}
    </span>
  </div>

</div>

        </div>

      </div>
    </div>
  );
};

export default OrderDetailPage;
