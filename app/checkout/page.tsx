"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef, Suspense } from "react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart, totalPrice } = useCart();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    els.forEach((el) => el.classList.add("is-hidden"));
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("is-hidden");
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const shippingCost = mounted && totalPrice > 500 ? 0 : 150;
  const orderTotal = mounted ? totalPrice + shippingCost : 0;

  // Fallback items for when cart is empty but we're on checkout
  const displayItems =
    mounted && items.length > 0
      ? items
      : [
          {
            id: "1",
            name: "Ethiopian Yirgacheffe",
            price: 850,
            quantity: 1,
            image:
              "https://lh3.googleusercontent.com/aida-public/AB6AXuAwFG39zcOW7ZHnjn2XMGtKK-FAWSnqiDkR2FazfpPpDlLoykC7xtIu8wZDVQJ2OgvAb9GDOcNLpZjquK_Gp2t3NMsdo70GD5qs1Lh51v7rgfZha00Yw-0R_qnhAgu_Tust1ngMNPxp6iPnRErzPCBFo3NVVvBqyD4WxfMTiEfq9BF4SdB_Qjhz1MaGYRSZSo-chmFhvKtuLXpnbqw4hEaA-sNAMbby7bqG1A-l4wa1vU361cAlOPMtyyk2UAxy5lrCXNz_xyiB7no",
            color: "250g, Whole Bean",
          },
          {
            id: "2",
            name: "Ceramic V60 Dripper",
            price: 1200,
            quantity: 1,
            image:
              "https://lh3.googleusercontent.com/aida-public/AB6AXuCR-kLdwhAIYVf8jbYuCtb6YqYOrUB5l_VJtJ5meUE0wtK12DRuB2XE-YsrIHCTbSDzB03SMQGNu-ncMHQZNiofDLXe79C9D9NJcB_eV8xw4gs9WVDENGXAeuuX-9fFSkBusF9RLyb70JHiQ_0ndUxt9WoPEhrCk9a-KtwMvcNtEyu1kWkVW6p73nqqzTiadHAoP23NGz8oDpwORZ89vlvlLuQykel4MQhzYyYk60wDfBgqYdv3p9F2gs-LugFY_1VgkfboECoi7FM",
            color: "White, Size 02",
          },
        ];

  const displaySubtotal = mounted
    ? items.length > 0
      ? totalPrice
      : 2050
    : 2050;
  const displayShipping = mounted ? (items.length > 0 ? shippingCost : 150) : 150;
  const displayTotal = mounted
    ? items.length > 0
      ? orderTotal
      : 2200
    : 2200;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Valid email is required";
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.replace(/\s/g, "")))
      newErrors.phone = "Valid 10-digit phone number is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode))
      newErrors.pincode = "Valid 6-digit PIN code is required";
    return newErrors;
  };

  const handleInput = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const n = { ...prev };
        delete n[field];
        return n;
      });
    }
  };

  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: displayTotal }),
      });
      const order = await res.json();

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => {
        const rzp = new (window as any).Razorpay({
          key: "rzp_test_",
          amount: order.amount || displayTotal * 100,
          currency: "INR",
          name: "Brew Bean",
          description: "Order Payment",
          handler: () => {
            clearCart();
            router.push("/");
          },
          prefill: {
            name: `${form.firstName} ${form.lastName}`,
            email: form.email,
            contact: form.phone,
          },
        });
        rzp.open();
      };
      document.body.appendChild(script);
    } catch (e) {
      console.error(e);
      // fallback: still open Razorpay
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => {
        const rzp = new (window as any).Razorpay({
          key: "rzp_test_",
          amount: displayTotal * 100,
          currency: "INR",
          name: "Brew Bean",
          description: "Order Payment",
          handler: () => {
            clearCart();
            router.push("/");
          },
        });
        rzp.open();
      };
      document.body.appendChild(script);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full rounded-lg border ${
      errors[field] ? "border-red-500" : "border-[#BBAAA0]"
    } bg-white text-[#2c1810] placeholder-[#C9B8A8] focus:outline-none focus:ring-2 focus:ring-[#6B8E6F] focus:border-[#6B8E6F] p-3 transition-[transform,opacity,box-shadow] duration-200`;

  return (
    <div
      style={{ background: "#FAF7F4", minHeight: "100vh" }}
      className="antialiased pt-[100px]"
    >
      <style>{`
        .is-hidden { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .visible { opacity: 1; transform: translateY(0); }
        .btn-lift { transition: transform 0.15s cubic-bezier(0.4,0,0.2,1), box-shadow 0.15s cubic-bezier(0.4,0,0.2,1); }
        .btn-lift:hover { transform: scale(1.02); box-shadow: 0 8px 24px rgba(107,142,111,0.35); }
        .btn-lift:active { transform: scale(0.98); }
        .card-hover { transition: transform 0.25s cubic-bezier(0.4,0,0.2,1), box-shadow 0.25s cubic-bezier(0.4,0,0.2,1); }
        .card-hover:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(0,0,0,0.12); }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@400;500;600&display=swap');
      `}</style>

      <main
        style={{ maxWidth: "1280px" }}
        className="mx-auto px-4 md:px-8 py-12"
      >
        {/* Header */}
        <div
          className="reveal mb-8 border-b pb-6"
          style={{ borderColor: "#E0D5CC" }}
        >
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              color: "#2c1810",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Checkout
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.125rem",
              color: "#7A6055",
              marginTop: "0.5rem",
            }}
          >
            Complete your order securely.
          </p>
        </div>

        {/* Empty Cart */}
        {mounted && items.length === 0 && (
          <div className="reveal text-center py-20">
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.25rem",
                color: "#7A6055",
                marginBottom: "1.5rem",
              }}
            >
              Your cart is empty.
            </p>
            <button
              onClick={() => router.push("/shop")}
              className="btn-lift"
              style={{
                background: "#6B8E6F",
                color: "#ffffff",
                borderRadius: "9999px",
                padding: "0.875rem 2rem",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "1rem",
                border: "none",
                cursor: "pointer",
              }}
            >
              Start Shopping
            </button>
          </div>
        )}

        {/* Main Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Shipping Form (60%) */}
          <div
            className="reveal card-hover w-full lg:w-[60%] p-8 rounded-[12px]"
            style={{
              background: "#FFFFFF",
              boxShadow:
                "0 2px 8px rgba(0,0,0,0.06), 0 8px 20px rgba(0,0,0,0.08)",
            }}
          >
            <h2
              className="border-b pb-4 mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "#2c1810",
                borderColor: "#E0D5CC",
              }}
            >
              Shipping Information
            </h2>
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
            >
              {/* First / Last Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: "0.875rem",
                      color: "#7A6055",
                      marginBottom: "0.375rem",
                    }}
                  >
                    First Name
                  </label>
                  <input
                    className={inputClass("firstName")}
                    placeholder="John"
                    type="text"
                    value={form.firstName}
                    onChange={(e) => handleInput("firstName", e.target.value)}
                  />
                  {errors.firstName && (
                    <p
                      style={{
                        color: "#ef4444",
                        fontSize: "0.75rem",
                        marginTop: "0.25rem",
                      }}
                    >
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: "0.875rem",
                      color: "#7A6055",
                      marginBottom: "0.375rem",
                    }}
                  >
                    Last Name
                  </label>
                  <input
                    className={inputClass("lastName")}
                    placeholder="Doe"
                    type="text"
                    value={form.lastName}
                    onChange={(e) => handleInput("lastName", e.target.value)}
                  />
                  {errors.lastName && (
                    <p
                      style={{
                        color: "#ef4444",
                        fontSize: "0.75rem",
                        marginTop: "0.25rem",
                      }}
                    >
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  style={{
                    display: "block",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    color: "#7A6055",
                    marginBottom: "0.375rem",
                  }}
                >
                  Email Address
                </label>
                <input
                  className={inputClass("email")}
                  placeholder="john.doe@example.com"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleInput("email", e.target.value)}
                />
                {errors.email && (
                  <p
                    style={{
                      color: "#ef4444",
                      fontSize: "0.75rem",
                      marginTop: "0.25rem",
                    }}
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  style={{
                    display: "block",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    color: "#7A6055",
                    marginBottom: "0.375rem",
                  }}
                >
                  Phone Number
                </label>
                <input
                  className={inputClass("phone")}
                  placeholder="+91 98765 43210"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^\d\s]/g, "");
                    handleInput("phone", val);
                  }}
                />
                {errors.phone && (
                  <p
                    style={{
                      color: "#ef4444",
                      fontSize: "0.75rem",
                      marginTop: "0.25rem",
                    }}
                  >
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Address */}
              <div>
                <label
                  style={{
                    display: "block",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    color: "#7A6055",
                    marginBottom: "0.375rem",
                  }}
                >
                  Address
                </label>
                <input
                  className={inputClass("address")}
                  placeholder="123 Coffee Lane, Apt 4B"
                  type="text"
                  value={form.address}
                  onChange={(e) => handleInput("address", e.target.value)}
                />
                {errors.address && (
                  <p
                    style={{
                      color: "#ef4444",
                      fontSize: "0.75rem",
                      marginTop: "0.25rem",
                    }}
                  >
                    {errors.address}
                  </p>
                )}
              </div>

              {/* City / State / Pincode */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: "0.875rem",
                      color: "#7A6055",
                      marginBottom: "0.375rem",
                    }}
                  >
                    City
                  </label>
                  <input
                    className={inputClass("city")}
                    placeholder="Mumbai"
                    type="text"
                    value={form.city}
                    onChange={(e) => handleInput("city", e.target.value)}
                  />
                  {errors.city && (
                    <p
                      style={{
                        color: "#ef4444",
                        fontSize: "0.75rem",
                        marginTop: "0.25rem",
                      }}
                    >
                      {errors.city}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: "0.875rem",
                      color: "#7A6055",
                      marginBottom: "0.375rem",
                    }}
                  >
                    State
                  </label>
                  <input
                    className={inputClass("state")}
                    placeholder="Maharashtra"
                    type="text"
                    value={form.state}
                    onChange={(e) => handleInput("state", e.target.value)}
                  />
                  {errors.state && (
                    <p
                      style={{
                        color: "#ef4444",
                        fontSize: "0.75rem",
                        marginTop: "0.25rem",
                      }}
                    >
                      {errors.state}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: "0.875rem",
                      color: "#7A6055",
                      marginBottom: "0.375rem",
                    }}
                  >
                    Pincode
                  </label>
                  <input
                    className={inputClass("pincode")}
                    placeholder="400001"
                    type="text"
                    value={form.pincode}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "").slice(0, 6);
                      handleInput("pincode", val);
                    }}
                  />
                  {errors.pincode && (
                    <p
                      style={{
                        color: "#ef4444",
                        fontSize: "0.75rem",
                        marginTop: "0.25rem",
                      }}
                    >
                      {errors.pincode}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>

          {/* Right Column: Order Summary (40%) */}
          <div className="w-full lg:w-[40%] flex flex-col gap-6">
            {/* Order Summary Card */}
            <div
              className="reveal p-8 rounded-[12px]"
              style={{
                background: "#F5EFE9",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}
            >
              <h2
                className="border-b pb-4 mb-5"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "#2c1810",
                  borderColor: "#E0D5CC",
                }}
              >
                Order Summary
              </h2>

              {/* Items */}
              <div
                className="flex flex-col gap-4 mb-6 pb-5 border-b"
                style={{ borderColor: "#E0D5CC" }}
              >
                {displayItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        style={{
                          width: "4rem",
                          height: "4rem",
                          borderRadius: "0.375rem",
                          backgroundImage: item.image
                            ? `url('${item.image}')`
                            : undefined,
                          backgroundColor: item.image ? undefined : "#E0D5CC",
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          flexShrink: 0,
                          overflow: "hidden",
                        }}
                      />
                      <div>
                        <p
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 500,
                            fontSize: "0.875rem",
                            color: "#2c1810",
                          }}
                        >
                          {item.name}
                        </p>
                        <p
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "0.8125rem",
                            color: "#7A6055",
                          }}
                        >
                          {item.color ? item.color : `Qty: ${item.quantity}`}
                        </p>
                      </div>
                    </div>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 500,
                        fontSize: "0.9375rem",
                        color: "#2c1810",
                        whiteSpace: "nowrap",
                      }}
                    >
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              {/* Subtotal / Shipping */}
              <div className="space-y-2 mb-5">
                <div className="flex justify-between">
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.9375rem",
                      color: "#7A6055",
                    }}
                  >
                    Subtotal
                  </p>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.9375rem",
                      color: "#2c1810",
                    }}
                  >
                    ₹{displaySubtotal}
                  </p>
                </div>
                <div className="flex justify-between">
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.9375rem",
                      color: "#7A6055",
                    }}
                  >
                    Shipping
                  </p>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.9375rem",
                      color: "#2c1810",
                    }}
                  >
                    {displayShipping === 0 ? "FREE" : `₹${displayShipping}`}
                  </p>
                </div>
              </div>

              {/* Total */}
              <div
                className="flex justify-between items-center border-t pt-4 mb-6"
                style={{ borderColor: "#E0D5CC" }}
              >
                <p
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "#2c1810",
                  }}
                >
                  Total
                </p>
                <p
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "#8B6F47",
                  }}
                >
                  ₹{displayTotal}
                </p>
              </div>

              {/* CTA Button */}
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="btn-lift w-full"
                style={{
                  background: isSubmitting ? "#9BB89E" : "#6B8E6F",
                  color: "#ffffff",
                  borderRadius: "9999px",
                  padding: "1rem 1.5rem",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "1rem",
                  border: "none",
                  cursor: isSubmitting ? "not-allowed" : "pointer",
                  transition: "background-color 0.3s ease",
                  width: "100%",
                }}
              >
                {isSubmitting ? "Processing..." : "Proceed to Razorpay Payment"}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="reveal flex flex-col gap-3">
              <div
                className="flex items-center gap-3 p-4 rounded-lg border"
                style={{
                  background: "#FFFFFF",
                  borderColor: "rgba(187,170,160,0.3)",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="#8B6F47"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
                </svg>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    color: "#7A6055",
                  }}
                >
                  Secure Payment
                </p>
              </div>
              <div
                className="flex items-center gap-3 p-4 rounded-lg border"
                style={{
                  background: "#FFFFFF",
                  borderColor: "rgba(187,170,160,0.3)",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="#8B6F47"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                </svg>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    color: "#7A6055",
                  }}
                >
                  Fresh Delivery
                </p>
              </div>
              <div
                className="flex items-center gap-3 p-4 rounded-lg border"
                style={{
                  background: "#FFFFFF",
                  borderColor: "rgba(187,170,160,0.3)",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="#8B6F47"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M23 12l-2.44-2.78.34-3.68-3.61-.82-1.89-3.18L12 3 8.6 1.54 6.71 4.72l-3.61.81.34 3.68L1 12l2.44 2.78-.34 3.69 3.61.82 1.89 3.18L12 21l3.4 1.46 1.89-3.18 3.61-.82-.34-3.68L23 12zm-12.91 4.72L6.68 13.3l1.41-1.41 2 2 4.6-4.6 1.41 1.41-6.01 6.02z" />
                </svg>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    color: "#7A6055",
                  }}
                >
                  100% Satisfaction
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="w-full pt-16 pb-8 border-t mt-16"
        style={{
          background: "#F5EFE9",
          borderColor: "#E0D5CC",
        }}
      >
        <div
          className="grid grid-cols-1 md:grid-cols-4 gap-8 px-8 mx-auto"
          style={{ maxWidth: "1280px" }}
        >
          <div className="md:col-span-2">
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "#2c1810",
                marginBottom: "0.75rem",
                cursor: "pointer",
              }}
              onClick={() => router.push("/")}
            >
              Brew Bean
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9375rem",
                color: "#7A6055",
              }}
            >
              © 2024 Brew Bean Roasters. Crafted for the intentional palate.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => router.push("/shop")}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                color: "#7A6055",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                padding: 0,
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "#2c1810";
                (e.target as HTMLElement).style.textDecoration = "underline";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "#7A6055";
                (e.target as HTMLElement).style.textDecoration = "none";
              }}
            >
              Shipping
            </button>
            <button
              onClick={() => router.push("/shop")}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                color: "#7A6055",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                padding: 0,
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "#2c1810";
                (e.target as HTMLElement).style.textDecoration = "underline";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "#7A6055";
                (e.target as HTMLElement).style.textDecoration = "none";
              }}
            >
              FAQs
            </button>
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => router.push("/")}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                color: "#7A6055",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                padding: 0,
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "#2c1810";
                (e.target as HTMLElement).style.textDecoration = "underline";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "#7A6055";
                (e.target as HTMLElement).style.textDecoration = "none";
              }}
            >
              Contact
            </button>
            <button
              onClick={() => router.push("/")}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                color: "#7A6055",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                padding: 0,
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "#2c1810";
                (e.target as HTMLElement).style.textDecoration = "underline";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "#7A6055";
                (e.target as HTMLElement).style.textDecoration = "none";
              }}
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}