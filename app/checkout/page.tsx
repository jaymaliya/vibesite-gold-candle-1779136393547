"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, removeItem, clearCart, totalItems, totalPrice } = useCart();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pin: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [newsletterChecked, setNewsletterChecked] = useState(false);

  const shippingCost = totalPrice > 500 ? 0 : 99;
  const grandTotal = totalPrice + shippingCost;

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }
    if (!form.address.trim()) newErrors.address = "Address is required.";
    if (!form.city.trim()) newErrors.city = "City is required.";
    if (!form.state.trim()) newErrors.state = "State is required.";
    if (!form.pin.trim()) {
      newErrors.pin = "PIN code is required.";
    } else if (!/^\d{6}$/.test(form.pin)) {
      newErrors.pin = "Enter a valid 6-digit PIN code.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handlePlaceOrder() {
    if (!validate()) return;
    setIsLoading(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: grandTotal }),
      });
      const order = await res.json();
      const options = {
        key: "rzp_test_",
        amount: order.amount,
        currency: "INR",
        name: "Gold Candle.",
        description: "Order Payment",
        order_id: order.id,
        handler: function (response: any) {
          clearCart();
          router.push("/");
        },
        prefill: {
          name: form.fullName,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#735c00" },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    if (name === "phone" || name === "pin") {
      if (!/^\d*$/.test(value)) return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  if (items.length === 0) {
    return (
      <div
        className="page-enter min-h-screen bg-[#faf9f6] flex flex-col items-center justify-center gap-8"
        style={{ fontFamily: "Montserrat, sans-serif" }}
      >
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <style>{`
          @keyframes fadeInUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
          .page-enter { animation: fadeInUp 0.5s ease both; }
          .btn-lift { transition: transform 0.18s ease, box-shadow 0.18s ease; }
          .btn-lift:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(115,92,0,0.18); }
          .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24; }
          ::-webkit-scrollbar { width: 0px; background: transparent; }
        `}</style>
        <div
          style={{ fontFamily: "Playfair Display, serif" }}
          className="text-4xl font-bold text-[#000000] tracking-tighter"
        >
          Gold Candle.
        </div>
        <div className="text-center">
          <p
            className="text-[#1a1c1a] text-[18px] leading-[28px] mb-2"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Your cart is empty.
          </p>
          <p
            className="text-[#807570] text-[16px] leading-[24px]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Add some items before checking out.
          </p>
        </div>
        <button
          className="btn-lift bg-[#000000] text-[#ffffff] px-10 py-4 text-[14px] font-semibold uppercase tracking-[0.05em]"
          style={{ fontFamily: "Montserrat, sans-serif", borderRadius: "0.125rem" }}
          onClick={() => router.push("/shop")}
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        .page-enter { animation: fadeInUp 0.5s ease both; }
        .btn-lift { transition: transform 0.18s ease, box-shadow 0.18s ease; }
        .btn-lift:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(115,92,0,0.18); }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24; }
        ::-webkit-scrollbar { width: 0px; background: transparent; }
        .input-field {
          width: 100%;
          background: transparent;
          border: 0;
          border-bottom: 1px solid #d2c4be;
          padding: 8px 0;
          font-size: 16px;
          line-height: 24px;
          color: #1a1c1a;
          outline: none;
          font-family: Montserrat, sans-serif;
          transition: border-color 0.2s;
        }
        .input-field:focus { border-bottom-color: #735c00; }
        .input-field.error-input { border-bottom-color: #ba1a1a !important; }
        .input-label {
          display: block;
          font-size: 12px;
          line-height: 16px;
          letter-spacing: 0.1em;
          font-weight: 500;
          color: #807570;
          margin-bottom: 4px;
          font-family: Montserrat, sans-serif;
        }
        .error-text {
          font-size: 12px;
          color: #ba1a1a;
          margin-top: 4px;
          font-family: Montserrat, sans-serif;
        }
        .field-wrapper { position: relative; padding-top: 8px; }
        ::selection { background: #fed65b; color: #ffffff; }
      `}</style>

      <div
        className="page-enter min-h-screen bg-[#faf9f6] text-[#1a1c1a]"
        style={{ fontFamily: "Montserrat, sans-serif" }}
      >
        {/* Header */}
        <header className="w-full py-10 flex justify-center items-center border-b border-[#d2c4be]/20">
          <div
            className="text-[48px] leading-[56px] font-bold text-[#000000] tracking-tighter cursor-pointer"
            style={{ fontFamily: "Playfair Display, serif" }}
            onClick={() => router.push("/")}
          >
            Gold Candle.
          </div>
        </header>

        <main className="max-w-[1280px] mx-auto px-5 md:px-16 py-10 md:py-16 pb-[120px]">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 mb-12" style={{ fontFamily: "Montserrat, sans-serif" }}>
            <span className="text-[12px] leading-[16px] tracking-[0.1em] font-medium uppercase text-[#000000] font-semibold">
              Information
            </span>
            <span className="material-symbols-outlined text-[16px] text-[#807570]">chevron_right</span>
            <span className="text-[12px] leading-[16px] tracking-[0.1em] font-medium uppercase text-[#807570]">
              Shipping
            </span>
            <span className="material-symbols-outlined text-[16px] text-[#807570]">chevron_right</span>
            <span className="text-[12px] leading-[16px] tracking-[0.1em] font-medium uppercase text-[#807570]">
              Payment
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-start">
            {/* LEFT COLUMN — Forms */}
            <div className="lg:col-span-7 flex flex-col gap-12">

              {/* Contact Section */}
              <section>
                <div className="flex justify-between items-end mb-6">
                  <h2
                    className="text-[32px] leading-[40px] font-semibold text-[#000000]"
                    style={{ fontFamily: "Playfair Display, serif" }}
                  >
                    Contact
                  </h2>
                  <button
                    className="text-[12px] leading-[16px] tracking-[0.1em] font-medium text-[#807570] hover:text-[#735c00] transition-colors underline decoration-1 underline-offset-4"
                    onClick={() => router.push("/")}
                  >
                    Log in
                  </button>
                </div>
                <div className="space-y-6">
                  <div className="field-wrapper">
                    <label className="input-label" htmlFor="email">Email address</label>
                    <input
                      className={`input-field${errors.email ? " error-input" : ""}`}
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleInput}
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="error-text">{errors.email}</p>}
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      className="w-4 h-4 border-[#d2c4be] text-[#735c00] focus:ring-[#735c00] bg-transparent"
                      style={{ borderRadius: "0.125rem" }}
                      type="checkbox"
                      checked={newsletterChecked}
                      onChange={(e) => setNewsletterChecked(e.target.checked)}
                    />
                    <span className="text-[16px] leading-[24px] text-[#4e4541] group-hover:text-[#000000] transition-colors">
                      Email me with news and offers
                    </span>
                  </label>
                </div>
              </section>

              {/* Delivery Section */}
              <section>
                <h2
                  className="text-[32px] leading-[40px] font-semibold text-[#000000] mb-6"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  Delivery
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">

                  {/* Full Name */}
                  <div className="md:col-span-2 field-wrapper">
                    <label className="input-label" htmlFor="fullName">Full Name</label>
                    <input
                      className={`input-field${errors.fullName ? " error-input" : ""}`}
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleInput}
                      placeholder="Your full name"
                    />
                    {errors.fullName && <p className="error-text">{errors.fullName}</p>}
                  </div>

                  {/* Phone */}
                  <div className="md:col-span-2 field-wrapper">
                    <label className="input-label" htmlFor="phone">Phone</label>
                    <input
                      className={`input-field${errors.phone ? " error-input" : ""}`}
                      id="phone"
                      name="phone"
                      type="tel"
                      maxLength={10}
                      value={form.phone}
                      onChange={handleInput}
                      placeholder="10-digit mobile number"
                    />
                    {errors.phone && <p className="error-text">{errors.phone}</p>}
                  </div>

                  {/* Address */}
                  <div className="md:col-span-2 field-wrapper">
                    <label className="input-label" htmlFor="address">Address</label>
                    <input
                      className={`input-field${errors.address ? " error-input" : ""}`}
                      id="address"
                      name="address"
                      type="text"
                      value={form.address}
                      onChange={handleInput}
                      placeholder="Street address, apartment, suite, etc."
                    />
                    {errors.address && <p className="error-text">{errors.address}</p>}
                  </div>

                  {/* City */}
                  <div className="field-wrapper">
                    <label className="input-label" htmlFor="city">City</label>
                    <input
                      className={`input-field${errors.city ? " error-input" : ""}`}
                      id="city"
                      name="city"
                      type="text"
                      value={form.city}
                      onChange={handleInput}
                      placeholder="City"
                    />
                    {errors.city && <p className="error-text">{errors.city}</p>}
                  </div>

                  {/* State */}
                  <div className="field-wrapper">
                    <label className="input-label" htmlFor="state">State</label>
                    <input
                      className={`input-field${errors.state ? " error-input" : ""}`}
                      id="state"
                      name="state"
                      type="text"
                      value={form.state}
                      onChange={handleInput}
                      placeholder="State"
                    />
                    {errors.state && <p className="error-text">{errors.state}</p>}
                  </div>

                  {/* PIN Code */}
                  <div className="field-wrapper">
                    <label className="input-label" htmlFor="pin">PIN Code</label>
                    <input
                      className={`input-field${errors.pin ? " error-input" : ""}`}
                      id="pin"
                      name="pin"
                      type="text"
                      maxLength={6}
                      value={form.pin}
                      onChange={handleInput}
                      placeholder="6-digit PIN code"
                    />
                    {errors.pin && <p className="error-text">{errors.pin}</p>}
                  </div>
                </div>
              </section>

              {/* Payment Section */}
              <section>
                <h2
                  className="text-[32px] leading-[40px] font-semibold text-[#000000] mb-2"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  Payment
                </h2>
                <p className="text-[16px] leading-[24px] text-[#807570] mb-6">
                  All transactions are secure and encrypted.
                </p>
                <div
                  className="border border-[#d2c4be]/50 overflow-hidden bg-[#ffffff] shadow-[0_4px_20px_rgba(26,15,10,0.04)]"
                  style={{ borderRadius: "0.25rem" }}
                >
                  {/* Razorpay Option */}
                  <div className="p-4 border-b border-[#d2c4be]/50 bg-[#000000]/5 flex items-center gap-3">
                    <input
                      checked
                      readOnly
                      className="w-4 h-4 text-[#735c00] focus:ring-[#735c00] border-[#807570]"
                      id="razorpay"
                      name="payment"
                      type="radio"
                    />
                    <label
                      className="text-[14px] leading-[20px] tracking-[0.05em] font-semibold text-[#000000] flex-1 cursor-pointer"
                      htmlFor="razorpay"
                    >
                      Razorpay / UPI / Cards / Netbanking
                    </label>
                    <span className="material-symbols-outlined text-[#807570]">credit_card</span>
                  </div>
                  <div className="p-6 bg-[#ffffff]">
                    <p className="text-[14px] leading-[20px] text-[#4e4541]">
                      You will be redirected to Razorpay's secure payment gateway to complete your purchase.
                    </p>
                    <div className="flex items-center gap-2 mt-4">
                      <span className="material-symbols-outlined text-[#735c00] text-[18px]">lock</span>
                      <span className="text-[12px] leading-[16px] tracking-[0.1em] text-[#807570] uppercase">
                        Secured by Razorpay
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Place Order Button */}
              <button
                className="btn-lift w-full bg-[#000000] text-[#ffffff] py-5 text-[14px] font-semibold uppercase tracking-[0.05em] transition-colors hover:bg-[#735c00] disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ fontFamily: "Montserrat, sans-serif", borderRadius: "0.125rem" }}
                onClick={handlePlaceOrder}
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Processing…
                  </span>
                ) : (
                  "Place Order / Pay Now"
                )}
              </button>

              <button
                className="w-full text-center text-[12px] leading-[16px] tracking-[0.1em] font-medium text-[#807570] hover:text-[#000000] transition-colors uppercase"
                onClick={() => router.push("/shop")}
              >
                ← Return to Shop
              </button>
            </div>

            {/* RIGHT COLUMN — Order Summary */}
            <div className="lg:col-span-5 lg:sticky lg:top-8">
              <div
                className="bg-[#efeeeb] border border-[#d2c4be]/40 p-8"
                style={{ borderRadius: "0.25rem" }}
              >
                <h2
                  className="text-[32px] leading-[40px] font-semibold text-[#000000] mb-8"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  Order Summary
                </h2>

                {/* Item List */}
                <div className="space-y-6 mb-8">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-start gap-4">
                      {item.image ? (
                        <div className="relative flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover bg-[#e3e2e0]"
                            style={{ borderRadius: "0.125rem" }}
                          />
                          <span
                            className="absolute -top-2 -right-2 bg-[#807570] text-[#ffffff] text-[10px] font-semibold w-5 h-5 flex items-center justify-center"
                            style={{ borderRadius: "50%" }}
                          >
                            {item.quantity}
                          </span>
                        </div>
                      ) : (
                        <div className="relative flex-shrink-0">
                          <div
                            className="w-16 h-16 bg-[#e3e2e0] flex items-center justify-center"
                            style={{ borderRadius: "0.125rem" }}
                          >
                            <span className="material-symbols-outlined text-[#807570]">cake</span>
                          </div>
                          <span
                            className="absolute -top-2 -right-2 bg-[#807570] text-[#ffffff] text-[10px] font-semibold w-5 h-5 flex items-center justify-center"
                            style={{ borderRadius: "50%" }}
                          >
                            {item.quantity}
                          </span>
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] leading-[20px] font-semibold text-[#1a1c1a] truncate">
                          {item.name}
                        </p>
                        {(item.color || item.size) && (
                          <p className="text-[12px] leading-[16px] text-[#807570] mt-0.5">
                            {item.color && <span>{item.color}</span>}
                            {item.color && item.size && <span> / </span>}
                            {item.size && <span>{item.size}</span>}
                          </p>
                        )}
                      </div>
                      <p className="text-[14px] leading-[20px] font-semibold text-[#1a1c1a] flex-shrink-0">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div className="border-t border-[#d2c4be]/50 mb-6" />

                {/* Coupon placeholder */}
                <div className="flex gap-3 mb-6">
                  <input
                    className="flex-1 bg-transparent border-0 border-b border-[#d2c4be] focus:border-[#735c00] focus:outline-none px-0 py-2 text-[14px] text-[#1a1c1a] placeholder-[#807570]"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                    placeholder="Discount code or gift card"
                    type="text"
                  />
                  <button
                    className="px-5 py-2 border border-[#d2c4be] text-[12px] font-semibold uppercase tracking-[0.1em] text-[#807570] hover:border-[#000000] hover:text-[#000000] transition-colors"
                    style={{ fontFamily: "Montserrat, sans-serif", borderRadius: "0.125rem" }}
                  >
                    Apply
                  </button>
                </div>

                {/* Divider */}
                <div className="border-t border-[#d2c4be]/50 mb-6" />

                {/* Totals */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] leading-[20px] text-[#4e4541]">
                      Subtotal · {totalItems} item{totalItems !== 1 ? "s" : ""}
                    </span>
                    <span className="text-[14px] leading-[20px] font-semibold text-[#1a1c1a]">
                      ₹{totalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] leading-[20px] text-[#4e4541]">Shipping</span>
                    {shippingCost === 0 ? (
                      <span className="text-[14px] leading-[20px] font-semibold text-[#735c00]">FREE</span>
                    ) : (
                      <span className="text-[14px] leading-[20px] font-semibold text-[#1a1c1a]">
                        ₹{shippingCost}
                      </span>
                    )}
                  </div>
                  {shippingCost > 0 && (
                    <p className="text-[12px] leading-[16px] text-[#807570]">
                      Free shipping on orders above ₹500
                    </p>
                  )}
                </div>

                {/* Divider */}
                <div className="border-t border-[#d2c4be]/50 mt-6 mb-6" />

                {/* Grand Total */}
                <div className="flex justify-between items-center">
                  <span
                    className="text-[18px] leading-[28px] font-semibold text-[#000000]"
                    style={{ fontFamily: "Playfair Display, serif" }}
                  >
                    Total
                  </span>
                  <div className="text-right">
                    <span className="text-[12px] text-[#807570] mr-1">INR</span>
                    <span
                      className="text-[24px] font-bold text-[#000000]"
                      style={{ fontFamily: "Playfair Display, serif" }}
                    >
                      ₹{grandTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* Security badges */}
                <div className="flex items-center gap-2 mt-8 pt-6 border-t border-[#d2c4be]/50">
                  <span className="material-symbols-outlined text-[18px] text-[#807570]">verified_user</span>
                  <span className="text-[12px] leading-[16px] tracking-[0.05em] text-[#807570]">
                    Secure checkout · SSL Encrypted
                  </span>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-[#d2c4be]/20 py-8 text-center">
          <p className="text-[12px] leading-[16px] tracking-[0.1em] text-[#807570] uppercase">
            © {new Date().getFullYear()} Gold Candle. · All rights reserved
          </p>
        </footer>
      </div>
    </>
  );
}