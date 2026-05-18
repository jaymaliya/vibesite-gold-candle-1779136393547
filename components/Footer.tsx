import React, { useState } from "react";
import { useRouter } from "next/navigation";

function FooterClient() {
  "use client";
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState("");
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setSubscribed(true);
    setEmail("");
  };

  const quickLinks = [
    { label: "Home", path: "/" },
    { label: "Shop", path: "/shop" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    {
      label: "Instagram",
      href: "https://instagram.com",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
        </svg>
      ),
    },
    {
      label: "Twitter / X",
      href: "https://twitter.com",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
        </svg>
      ),
    },
  ];

  return (
    <footer
      style={{
        backgroundColor: "#1a1c1a",
        color: "#faf9f6",
        fontFamily: "'Montserrat', sans-serif",
        paddingTop: "64px",
        paddingBottom: "32px",
      }}
    >
      {/* Top decorative gold line */}
      <div
        style={{
          height: "2px",
          background: "linear-gradient(90deg, transparent 0%, #e9c349 30%, #735c00 70%, transparent 100%)",
          marginBottom: "64px",
          marginLeft: "auto",
          marginRight: "auto",
          maxWidth: "1280px",
          width: "calc(100% - 48px)",
        }}
      />

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Main Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "48px",
            marginBottom: "64px",
          }}
        >
          {/* Brand Column */}
          <div style={{ gridColumn: "span 1" }}>
            {/* Logo */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "20px",
              }}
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
                  boxShadow: "0 2px 8px rgba(233,195,73,0.25)",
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
                  color: "#faf9f6",
                }}
              >
                Gold Candle
              </span>
            </div>
            <p
              style={{
                fontSize: "15px",
                lineHeight: "24px",
                color: "#a09890",
                maxWidth: "280px",
                marginBottom: "24px",
              }}
            >
              The art of indulgence — handcrafted celebration cakes adorned with a signature golden flame. Made for moments that matter.
            </p>
            {/* Social Icons */}
            <div style={{ display: "flex", gap: "12px" }}>
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    border: "1px solid rgba(233,195,73,0.3)",
                    color: "#e9c349",
                    textDecoration: "none",
                    transition: "background 0.2s ease, border-color 0.2s ease, color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "rgba(233,195,73,0.15)";
                    el.style.borderColor = "#e9c349";
                    el.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "transparent";
                    el.style.borderColor = "rgba(233,195,73,0.3)";
                    el.style.color = "#e9c349";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "18px",
                fontWeight: 600,
                color: "#faf9f6",
                marginBottom: "24px",
                letterSpacing: "0.01em",
              }}
            >
              Quick Links
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => router.push(link.path)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "#a09890",
                      padding: 0,
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      transition: "color 0.2s ease",
                      letterSpacing: "0.02em",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color = "#e9c349";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color = "#a09890";
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #e9c349, #735c00)",
                        flexShrink: 0,
                      }}
                    />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "18px",
                fontWeight: 600,
                color: "#faf9f6",
                marginBottom: "24px",
                letterSpacing: "0.01em",
              }}
            >
              Get In Touch
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { icon: "✉", text: "hello@goldcandle.com" },
                { icon: "📱", text: "+1 (800) GOLD-CND" },
                { icon: "📍", text: "Available nationwide — order online." },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <span style={{ fontSize: "14px", marginTop: "1px", flexShrink: 0 }}>{item.icon}</span>
                  <span style={{ fontSize: "14px", color: "#a09890", lineHeight: "22px" }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "18px",
                fontWeight: 600,
                color: "#faf9f6",
                marginBottom: "8px",
                letterSpacing: "0.01em",
              }}
            >
              Stay in the Loop
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: "#a09890",
                lineHeight: "20px",
                marginBottom: "20px",
              }}
            >
              Get exclusive offers, new flavors & seasonal specials delivered to your inbox.
            </p>
            {subscribed ? (
              <div
                style={{
                  padding: "14px 20px",
                  borderRadius: "4px",
                  background: "rgba(233,195,73,0.12)",
                  border: "1px solid rgba(233,195,73,0.35)",
                  color: "#e9c349",
                  fontSize: "14px",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span style={{ fontSize: "16px" }}>🎉</span>
                Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <div style={{ position: "relative" }}>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError("");
                      }}
                      placeholder="your@email.com"
                      aria-label="Email address for newsletter"
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        borderRadius: "4px",
                        border: emailError
                          ? "1px solid #ba1a1a"
                          : "1px solid rgba(210,196,190,0.25)",
                        background: "rgba(255,255,255,0.06)",
                        color: "#faf9f6",
                        fontSize: "14px",
                        fontFamily: "'Montserrat', sans-serif",
                        outline: "none",
                        boxSizing: "border-box",
                        transition: "border-color 0.2s ease",
                      }}
                      onFocus={(e) => {
                        if (!emailError) {
                          (e.target as HTMLInputElement).style.borderColor = "rgba(233,195,73,0.6)";
                        }
                      }}
                      onBlur={(e) => {
                        if (!emailError) {
                          (e.target as HTMLInputElement).style.borderColor = "rgba(210,196,190,0.25)";
                        }
                      }}
                    />
                  </div>
                  {emailError && (
                    <p style={{ fontSize: "12px", color: "#ff8080", margin: 0, letterSpacing: "0.02em" }}>
                      {emailError}
                    </p>
                  )}
                  <button
                    type="submit"
                    style={{
                      background: "linear-gradient(135deg, #e9c349 0%, #735c00 100%)",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "13px",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: "#1a1c1a",
                      padding: "12px 24px",
                      borderRadius: "4px",
                      textTransform: "uppercase",
                      width: "100%",
                      boxShadow: "0 2px 12px rgba(233,195,73,0.2)",
                      transition: "opacity 0.2s ease, box-shadow 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.opacity = "0.88";
                      el.style.boxShadow = "0 4px 20px rgba(233,195,73,0.35)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.opacity = "1";
                      el.style.boxShadow = "0 2px 12px rgba(233,195,73,0.2)";
                    }}
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Divider */}
        <div
          style={{
            height: "1px",
            background: "rgba(210,196,190,0.15)",
            marginBottom: "32px",
          }}
        />

        {/* Bottom Row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <p
            style={{
              fontSize: "13px",
              color: "#6b625e",
              margin: 0,
              letterSpacing: "0.02em",
            }}
          >
            © {currentYear} Gold Candle. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "24px" }}>
            {["Privacy Policy", "Terms of Service", "Refund Policy"].map((text) => (
              <button
                key={text}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "12px",
                  color: "#6b625e",
                  letterSpacing: "0.05em",
                  padding: 0,
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#e9c349";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#6b625e";
                }}
              >
                {text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Footer() {
  return <FooterClient />;
}