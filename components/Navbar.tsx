"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [badgePop, setBadgePop] = useState(false);
  const prevTotalRef = useRef(totalItems);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (totalItems !== prevTotalRef.current) {
      setBadgePop(true);
      const t = setTimeout(() => setBadgePop(false), 350);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Shop", path: "/shop" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: scrolled ? "rgba(250,249,246,0.92)" : "rgba(250,249,246,0.98)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        boxShadow: scrolled
          ? "0 2px 24px 0 rgba(115,92,0,0.10), 0 1px 0 0 rgba(233,195,73,0.18)"
          : "0 1px 0 0 rgba(210,196,190,0.5)",
        transition: "box-shadow 0.3s ease, background-color 0.3s ease",
        fontFamily: "'Montserrat', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "72px",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => router.push("/")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: 0,
          }}
          aria-label="Gold Candle Home"
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #e9c349 0%, #735c00 100%)",
              boxShadow: "0 2px 8px rgba(233,195,73,0.35)",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="22" viewBox="0 0 18 22" fill="none" aria-hidden="true">
              <path d="M9 2C9 2 6 5.5 6 8.5C6 10.433 7.343 12 9 12C10.657 12 12 10.433 12 8.5C12 5.5 9 2 9 2Z" fill="#fff" fillOpacity="0.95"/>
              <rect x="7" y="12" width="4" height="8" rx="2" fill="#fff" fillOpacity="0.85"/>
              <ellipse cx="9" cy="20.5" rx="5" ry="1.5" fill="#fff" fillOpacity="0.3"/>
            </svg>
          </span>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: "22px",
              letterSpacing: "-0.01em",
              color: "#1a1c1a",
              lineHeight: 1,
            }}
          >
            Gold Candle
          </span>
        </button>

        {/* Desktop Nav Links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
          className="hidden md:flex"
        >
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => router.push(link.path)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                color: "#4e4541",
                padding: "8px 16px",
                borderRadius: "4px",
                transition: "color 0.2s ease, background 0.2s ease",
                textTransform: "uppercase",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#735c00";
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(233,195,73,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#4e4541";
                (e.currentTarget as HTMLButtonElement).style.background = "none";
              }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right Side: Cart + Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {/* Cart Button */}
          <button
            onClick={() => router.push("/checkout")}
            aria-label={`Cart, ${totalItems} items`}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              transition: "background 0.2s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(233,195,73,0.12)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "none";
            }}
          >
            {/* Cart SVG */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1a1c1a"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {/* Badge */}
            {totalItems > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "4px",
                  right: "4px",
                  backgroundColor: "#ba1a1a",
                  color: "#fff",
                  borderRadius: "50%",
                  width: "18px",
                  height: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "10px",
                  fontWeight: 700,
                  fontFamily: "'Montserrat', sans-serif",
                  lineHeight: 1,
                  border: "2px solid #faf9f6",
                  transform: badgePop ? "scale(1.35)" : "scale(1)",
                  transition: "transform 0.2s cubic-bezier(0.34,1.56,0.64,1)",
                  pointerEvents: "none",
                }}
              >
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </button>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "44px",
              height: "44px",
              borderRadius: "4px",
              color: "#1a1c1a",
              fontSize: "22px",
              transition: "background 0.2s ease",
            }}
            className="flex md:hidden"
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(233,195,73,0.12)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "none";
            }}
          >
            {mobileOpen ? (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="4" y1="4" x2="18" y2="18" />
                <line x1="18" y1="4" x2="4" y2="18" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="3" y1="6" x2="19" y2="6" />
                <line x1="3" y1="11" x2="19" y2="11" />
                <line x1="3" y1="16" x2="19" y2="16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        style={{
          overflow: "hidden",
          maxHeight: mobileOpen ? "400px" : "0px",
          transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)",
          backgroundColor: "rgba(250,249,246,0.98)",
          borderTop: mobileOpen ? "1px solid rgba(210,196,190,0.5)" : "none",
        }}
        aria-hidden={!mobileOpen}
      >
        <div
          style={{
            padding: "12px 24px 20px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => {
                router.push(link.path);
                setMobileOpen(false);
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "15px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                color: "#1a1c1a",
                padding: "12px 16px",
                borderRadius: "4px",
                textAlign: "left",
                textTransform: "uppercase",
                transition: "color 0.2s ease, background 0.2s ease",
                width: "100%",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#735c00";
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(233,195,73,0.10)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#1a1c1a";
                (e.currentTarget as HTMLButtonElement).style.background = "none";
              }}
            >
              {link.label}
            </button>
          ))}
          {/* Divider */}
          <div style={{ height: "1px", background: "rgba(210,196,190,0.5)", margin: "8px 0" }} />
          {/* View Cart */}
          <button
            onClick={() => {
              router.push("/checkout");
              setMobileOpen(false);
            }}
            style={{
              background: "linear-gradient(135deg, #e9c349 0%, #735c00 100%)",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "#1a1c1a",
              padding: "13px 24px",
              borderRadius: "4px",
              textAlign: "center",
              textTransform: "uppercase",
              width: "100%",
              marginTop: "4px",
              boxShadow: "0 2px 8px rgba(233,195,73,0.25)",
              transition: "opacity 0.2s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "0.88";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "1";
            }}
          >
            View Cart
            {totalItems > 0 && (
              <span
                style={{
                  marginLeft: "8px",
                  backgroundColor: "#ba1a1a",
                  color: "#fff",
                  borderRadius: "50%",
                  width: "20px",
                  height: "20px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "11px",
                  fontWeight: 700,
                  verticalAlign: "middle",
                }}
              >
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}