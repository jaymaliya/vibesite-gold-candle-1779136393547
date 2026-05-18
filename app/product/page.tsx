"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

const images = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYHy_QIqEL183Ef6y25IQkQCaWMgqGss5TAgdyoPINW0r1cuBnefleh7OBw_fvkJ9Z7_h39BHhTsBn-tCt8JwTo9N8V_GaD9aHl_BrInlPZiqfMh8f_pqYQZGbkxBb9N1jn1g1UKAuMXPSsadwR3fqt1RyrKE-QvvPFCVbDC1SUj1bdZ6ZuL-4Qsid3jPEYjj3QZ3A6ZQ5EI6ddEanDUqypKexrbwYm3uS5E8s1fmerPzTXDqLD85Dd3yHaiutusrJHF--MwiL0g",
    alt: "Midnight Ganache Cake main view",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCL4WYXNpJwxCsMtmN7kMf8sU47zNsMc5_iq_BTnua273G1mHYDYcPBn6k32YfCgfYnSp5W-KrUQ5Gys6HR1iNcS08HKbPrYsdr_TRzKRlIPfkNFXP9Nwl19wrXEhgl1f2Ll8GI0-43M0RLKNN_hFQdhghkxdn4tGnZW85c1CJUgZc4SR5p_O8eQHOnZjaff39PYayyvle3l01ETtJxI8U7TSRyxY9SBChA1KS2QkZWhve3twkzfUOTbo-WuAVi2zZ1z-gkOXqEfQ",
    alt: "A close-up view of a rich dark chocolate cake slice",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTDWwxPoJLksteJqIImoMOfsfObI1kfU26bV3zIqSKMEwYzu9hpvIougWHzO6tJfGWP305cl2mySnGvfUg4R06IsOFPKpH8GuVAOetQt8L8DXIThXTZjKjAnl5bhxbP5Bor-vcGIAK7FyjfkA-FDphgk6hT4xxIK8wPSHa83yW9vtTMcEcKI0YTra309KrXQh5juSxeAYeKFjFG4aSNpmxnzqf0hF9vGFLCgiDY_ccZ0Fb-b4h3KKD4CcVFu5eS1QRTi9cIbuo5Q",
    alt: "Detail shot of a dark chocolate cake drip edge",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2bKv6Nnrv1u0hTggtr_uk3lc2ztoI3eXgUQ1ngRW1AlKqBQpSRClfkhBCghS2LVy72nf-RUNc8eWROwsejB7nJznOQp6ZK2XVVMyWA6bfwbZ0PpfHKTsIraXigXuw2wRSGmtzXJGp3W3kShK3K-9Ghqlw_5NPX0NGkSSiEGkaXmfVrVkmVWOIynDkIalFWwWWfLosSL046UOwq-Hfx5WpO2vgVGjLmswIFeGlfKTZZt3QNSBCXMYdQepozBfp8uc6owFLjJpCwg",
    alt: "Close up of a sleek minimalist golden cake stand",
  },
];

const reviews = [
  {
    name: "Arabella M.",
    date: "March 12, 2024",
    rating: 5,
    text: "Absolutely divine. The ganache was mirror-perfect and the gold leaf detail is breathtaking. This was the centerpiece of our anniversary dinner — everyone was speechless.",
  },
  {
    name: "Julian F.",
    date: "February 28, 2024",
    rating: 5,
    text: "Ordered the 8\" Grand for a corporate event. The cake arrived in flawless condition overnight. Rich, dense, and utterly indulgent. Worth every penny.",
  },
  {
    name: "Sophia L.",
    date: "January 19, 2024",
    rating: 5,
    text: "The burning gold candle on arrival was such a theatrical touch. I've never had a dessert experience quite like this. Gold Candle is in a league of its own.",
  },
  {
    name: "Marcus R.",
    date: "December 5, 2023",
    rating: 4,
    text: "Incredible flavour profile — dark, complex, and not too sweet. The packaging is luxury-grade. Docking one star only because shipping took slightly longer than expected.",
  },
];

export default function ProductPage() {
  const router = useRouter();
  const { addItem, totalItems } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('6" Petit');
  const [selectedCandle, setSelectedCandle] = useState("Classic Gold");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const price = 125.0;

  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    document.body.appendChild(s);
    return () => {
      document.body.removeChild(s);
    };
  }, []);

  const handleAddToCart = () => {
    addItem({
      id: "product-midnight-ganache",
      name: "Midnight Ganache Cake",
      price: price,
      quantity: quantity,
      color: selectedCandle,
      size: selectedSize,
      image: images[0].src,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  const handleBuyNow = () => {
    addItem({
      id: "product-midnight-ganache",
      name: "Midnight Ganache Cake",
      price: price,
      quantity: quantity,
      color: selectedCandle,
      size: selectedSize,
      image: images[0].src,
    });
    router.push("/checkout");
  };

  const handlePayWithRazorpay = async () => {
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: price * quantity }),
      });
      const data = await res.json();
      const options = {
        key: data.key,
        amount: data.amount,
        currency: "USD",
        name: "Gold Candle",
        description: "Midnight Ganache Cake",
        order_id: data.order_id,
        handler: () => {
          router.push("/checkout");
        },
        theme: { color: "#735c00" },
      };
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch {
      router.push("/checkout");
    }
  };

  const thumbnails = [images[1], images[2], images[3]];

  return (
    <div
      className="page-enter antialiased min-h-screen flex flex-col"
      style={{
        backgroundColor: "#faf9f6",
        color: "#1a1c1a",
        fontFamily: "Montserrat, sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Montserrat:wght@400;500;600&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

        .shadow-low { box-shadow: 0 10px 20px -5px rgba(26, 15, 10, 0.04); }
        .btn-lift { transition: transform 0.15s ease, box-shadow 0.15s ease; }
        .btn-lift:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.18); }
        .btn-lift:active { transform: translateY(0); }
        .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.12); }
        .page-enter { animation: fadeIn 0.5s ease forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .main-image-fade { transition: opacity 0.4s ease; }
        .star-gold { color: #735c00; }
        .material-symbols-outlined { font-family: 'Material Symbols Outlined'; font-variation-settings: 'FILL' 0; }
      `}</style>

      {/* TopNavBar */}
      <nav
        style={{
          backgroundColor: "rgba(250,249,246,0.9)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(210,196,190,0.3)",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}
        className="sticky top-0 z-50 flex justify-between items-center w-full h-20 transition-all duration-300"
      >
        <div className="flex justify-between items-center w-full px-5 md:px-16 max-w-[1280px] mx-auto">
          <button
            onClick={() => router.push("/")}
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "32px",
              lineHeight: "40px",
              fontWeight: 700,
              color: "#000000",
              letterSpacing: "-0.02em",
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            Gold Candle
          </button>

          <div className="hidden md:flex gap-8">
            <button
              onClick={() => router.push("/shop")}
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                color: "#735c00",
                borderBottom: "2px solid #735c00",
                paddingBottom: "4px",
                background: "none",
                border: "none",
                borderBottom: "2px solid #735c00",
                cursor: "pointer",
              }}
            >
              Cakes
            </button>
            <button
              onClick={() => router.push("/shop")}
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                color: "#1a1c1a",
                background: "none",
                border: "none",
                cursor: "pointer",
                transition: "color 0.3s",
              }}
              onMouseOver={(e) =>
                ((e.target as HTMLElement).style.color = "#735c00")
              }
              onMouseOut={(e) =>
                ((e.target as HTMLElement).style.color = "#1a1c1a")
              }
            >
              Collections
            </button>
            <button
              onClick={() => router.push("/shop")}
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                color: "#1a1c1a",
                background: "none",
                border: "none",
                cursor: "pointer",
                transition: "color 0.3s",
              }}
              onMouseOver={(e) =>
                ((e.target as HTMLElement).style.color = "#735c00")
              }
              onMouseOut={(e) =>
                ((e.target as HTMLElement).style.color = "#1a1c1a")
              }
            >
              Artistry
            </button>
            <button
              onClick={() => router.push("/")}
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                color: "#1a1c1a",
                background: "none",
                border: "none",
                cursor: "pointer",
                transition: "color 0.3s",
              }}
              onMouseOver={(e) =>
                ((e.target as HTMLElement).style.color = "#735c00")
              }
              onMouseOut={(e) =>
                ((e.target as HTMLElement).style.color = "#1a1c1a")
              }
            >
              Contact
            </button>
          </div>

          <div className="flex gap-4 items-center">
            <button
              onClick={() => router.push("/checkout")}
              style={{ color: "#735c00", background: "none", border: "none", cursor: "pointer", position: "relative" }}
              className="hover:opacity-80 transition-all duration-300 active:scale-95"
            >
              <span className="material-symbols-outlined" style={{ fontFamily: "Material Symbols Outlined", fontVariationSettings: "'FILL' 0", fontSize: "24px" }}>
                shopping_bag
              </span>
              {totalItems > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-6px",
                    right: "-6px",
                    backgroundColor: "#735c00",
                    color: "#fff",
                    borderRadius: "50%",
                    width: "18px",
                    height: "18px",
                    fontSize: "11px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 600,
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main
        className="flex-grow w-full max-w-[1280px] mx-auto px-5 md:px-16 py-16 md:py-24"
      >
        {/* Product Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-[120px]">
          {/* Left: Imagery */}
          <div className="md:col-span-7 flex flex-col md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col order-2 md:order-1 gap-4 overflow-x-auto md:overflow-visible">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  style={{
                    width: "80px",
                    height: "96px",
                    flexShrink: 0,
                    borderRadius: "2px",
                    border:
                      selectedImage === idx
                        ? "1px solid #735c00"
                        : "1px solid transparent",
                    overflow: "hidden",
                    padding: 0,
                    cursor: "pointer",
                    transition: "border-color 0.2s",
                  }}
                  className="hover:border-[#d2c4be] shadow-low"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      opacity: selectedImage === idx ? 1 : 0.7,
                      transition: "opacity 0.2s",
                    }}
                  />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div
              className="w-full order-1 md:order-2 rounded-[4px] shadow-low overflow-hidden relative"
              style={{ backgroundColor: "#efeeeb" }}
            >
              <span
                style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  backgroundColor: "#000000",
                  color: "#735c00",
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  padding: "4px 12px",
                  borderRadius: "2px",
                  zIndex: 10,
                }}
              >
                Limited Edition
              </span>
              <img
                src={images[selectedImage].src}
                alt={images[selectedImage].alt}
                className="main-image-fade"
                style={{
                  width: "100%",
                  height: "500px",
                  objectFit: "cover",
                  objectPosition: "center",
                  transition: "opacity 0.4s ease, transform 0.7s ease-out",
                }}
                onMouseOver={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.transform =
                    "scale(1.05)")
                }
                onMouseOut={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.transform =
                    "scale(1)")
                }
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className="md:col-span-5 flex flex-col pt-8 md:pt-12 md:pl-8">
            <h1
              style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "clamp(32px, 4vw, 48px)",
                lineHeight: "1.17",
                fontWeight: 600,
                color: "#000000",
                marginBottom: "16px",
              }}
            >
              Midnight Ganache Cake
            </h1>

            <p
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: "18px",
                lineHeight: "28px",
                fontWeight: 400,
                color: "#4e4541",
                marginBottom: "24px",
              }}
            >
              ${(price * quantity).toFixed(2)}
            </p>

            <div
              style={{
                height: "1px",
                backgroundColor: "rgba(210,196,190,0.5)",
                width: "80%",
                marginBottom: "24px",
              }}
            />

            <p
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: "16px",
                lineHeight: "24px",
                fontWeight: 400,
                color: "#1a1c1a",
                marginBottom: "32px",
              }}
            >
              A profound exploration of dark cocoa. Layers of dense, flourless chocolate sponge enrobed in a mirror-glaze dark chocolate ganache, finished with a subtle whisper of edible gold leaf. An indulgent masterpiece designed for the true connoisseur.
            </p>

            {/* Variants */}
            <div style={{ marginBottom: "40px" }}>
              {/* Size */}
              <div style={{ marginBottom: "24px" }}>
                <label
                  style={{
                    display: "block",
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    color: "#4e4541",
                    marginBottom: "12px",
                    textTransform: "uppercase",
                  }}
                >
                  Size
                </label>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  {['6" Petit', '8" Grand'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        padding: "8px 24px",
                        border:
                          selectedSize === size
                            ? "1px solid #735c00"
                            : "1px solid #d2c4be",
                        color: selectedSize === size ? "#735c00" : "#1a1c1a",
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: "14px",
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                        borderRadius: "2px",
                        cursor: "pointer",
                        backgroundColor:
                          selectedSize === size
                            ? "rgba(115,92,0,0.05)"
                            : "transparent",
                        transition: "all 0.2s",
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Candle Color */}
              <div style={{ marginBottom: "24px" }}>
                <label
                  style={{
                    display: "block",
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    color: "#4e4541",
                    marginBottom: "12px",
                    textTransform: "uppercase",
                  }}
                >
                  Candle Color
                </label>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  {["Classic Gold", "Rose Gold"].map((candle) => (
                    <button
                      key={candle}
                      onClick={() => setSelectedCandle(candle)}
                      style={{
                        padding: "8px 24px",
                        border:
                          selectedCandle === candle
                            ? "1px solid #735c00"
                            : "1px solid #d2c4be",
                        color:
                          selectedCandle === candle ? "#735c00" : "#1a1c1a",
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: "14px",
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                        borderRadius: "2px",
                        cursor: "pointer",
                        backgroundColor:
                          selectedCandle === candle
                            ? "rgba(115,92,0,0.05)"
                            : "transparent",
                        transition: "all 0.2s",
                      }}
                    >
                      {candle}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label
                  style={{
                    display: "block",
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    color: "#4e4541",
                    marginBottom: "12px",
                    textTransform: "uppercase",
                  }}
                >
                  Quantity
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "0" }}>
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    style={{
                      width: "40px",
                      height: "40px",
                      border: "1px solid #d2c4be",
                      backgroundColor: "transparent",
                      cursor: "pointer",
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "20px",
                      fontWeight: 400,
                      color: "#1a1c1a",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "2px 0 0 2px",
                      transition: "background-color 0.2s",
                    }}
                    onMouseOver={(e) =>
                      ((e.currentTarget as HTMLElement).style.backgroundColor =
                        "rgba(115,92,0,0.05)")
                    }
                    onMouseOut={(e) =>
                      ((e.currentTarget as HTMLElement).style.backgroundColor =
                        "transparent")
                    }
                  >
                    −
                  </button>
                  <span
                    style={{
                      width: "48px",
                      height: "40px",
                      border: "1px solid #d2c4be",
                      borderLeft: "none",
                      borderRight: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#1a1c1a",
                    }}
                  >
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    style={{
                      width: "40px",
                      height: "40px",
                      border: "1px solid #d2c4be",
                      backgroundColor: "transparent",
                      cursor: "pointer",
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "20px",
                      fontWeight: 400,
                      color: "#1a1c1a",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "0 2px 2px 0",
                      transition: "background-color 0.2s",
                    }}
                    onMouseOver={(e) =>
                      ((e.currentTarget as HTMLElement).style.backgroundColor =
                        "rgba(115,92,0,0.05)")
                    }
                    onMouseOut={(e) =>
                      ((e.currentTarget as HTMLElement).style.backgroundColor =
                        "transparent")
                    }
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Add to Bag Button */}
            <button
              onClick={handleAddToCart}
              className="btn-lift"
              style={{
                width: "100%",
                backgroundColor: addedToCart ? "#4e4541" : "#000000",
                color: "#735c00",
                fontFamily: "Montserrat, sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                padding: "16px",
                borderRadius: "2px",
                border: "none",
                cursor: "pointer",
                marginBottom: "12px",
                transition: "background-color 0.3s, transform 0.15s",
                boxShadow: "0 10px 20px -5px rgba(26,15,10,0.04)",
              }}
            >
              {addedToCart ? "Added to Bag ✓" : "Add to Bag"}
            </button>

            {/* Buy Now Button */}
            <button
              onClick={handleBuyNow}
              style={{
                width: "100%",
                backgroundColor: "#735c00",
                color: "#ffffff",
                fontFamily: "Montserrat, sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                padding: "16px",
                borderRadius: "2px",
                border: "none",
                cursor: "pointer",
                marginBottom: "16px",
                transition: "background-color 0.3s, transform 0.15s",
              }}
              onMouseOver={(e) =>
                ((e.currentTarget as HTMLElement).style.backgroundColor =
                  "#574500")
              }
              onMouseOut={(e) =>
                ((e.currentTarget as HTMLElement).style.backgroundColor =
                  "#735c00")
              }
            >
              Buy Now
            </button>

            <p
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.1em",
                color: "#4e4541",
                textAlign: "center",
              }}
            >
              Complimentary overnight shipping on orders over $200.
            </p>

            {/* Product Details */}
            <div
              style={{
                marginTop: "32px",
                padding: "24px",
                backgroundColor: "#efeeeb",
                borderRadius: "4px",
              }}
            >
              <h3
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#000000",
                  marginBottom: "12px",
                }}
              >
                What's Included
              </h3>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                {[
                  "Dark chocolate flourless sponge layers",
                  "Mirror-glaze dark chocolate ganache",
                  "Edible gold leaf accents",
                  "Metallic gold cake base",
                  "Burning gold candle",
                  "Gift box with ribbon",
                ].map((item) => (
                  <li
                    key={item}
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "14px",
                      color: "#4e4541",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span style={{ color: "#735c00", fontWeight: 700 }}>✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div style={{ marginBottom: "80px" }}>
          <h2
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 600,
              color: "#000000",
              marginBottom: "8px",
              textAlign: "center",
            }}
          >
            What Our Connoisseurs Say
          </h2>
          <p
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: "16px",
              color: "#4e4541",
              textAlign: "center",
              marginBottom: "48px",
            }}
          >
            Every experience, crafted to perfection.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "24px",
            }}
          >
            {reviews.map((review, idx) => (
              <div
                key={idx}
                className="card-hover"
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "4px",
                  padding: "28px 24px",
                  boxShadow: "0 10px 20px -5px rgba(26,15,10,0.06)",
                  border: "1px solid rgba(210,196,190,0.3)",
                }}
              >
                <div
                  style={{ display: "flex", gap: "2px", marginBottom: "12px" }}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className="star-gold"
                      style={{
                        fontSize: "16px",
                        color: i < review.rating ? "#735c00" : "#d2c4be",
                      }}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "15px",
                    lineHeight: "24px",
                    color: "#1a1c1a",
                    marginBottom: "20px",
                    fontStyle: "italic",
                  }}
                >
                  "{review.text}"
                </p>
                <div>
                  <p
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#000000",
                    }}
                  >
                    {review.name}
                  </p>
                  <p
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "12px",
                      color: "#807570",
                    }}
                  >
                    {review.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* You Might Also Love */}
        <div style={{ marginBottom: "80px" }}>
          <h2
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "clamp(28px, 3vw, 40px)",
              fontWeight: 600,
              color: "#000000",
              marginBottom: "32px",
              textAlign: "center",
            }}
          >
            You Might Also Love
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "24px",
            }}
          >
            {[
              {
                name: "Golden Velvet Cake",
                price: "$110.00",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCL4WYXNpJwxCsMtmN7kMf8sU47zNsMc5_iq_BTnua273G1mHYDYcPBn6k32YfCgfYnSp5W-KrUQ5Gys6HR1iNcS08HKbPrYsdr_TRzKRlIPfkNFXP9Nwl19wrXEhgl1f2Ll8GI0-43M0RLKNN_hFQdhghkxdn4tGnZW85c1CJUgZc4SR5p_O8eQHOnZjaff39PYayyvle3l01ETtJxI8U7TSRyxY9SBChA1KS2QkZWhve3twkzfUOTbo-WuAVi2zZ1z-gkOXqEfQ",
              },
              {
                name: "Obsidian Truffle Cake",
                price: "$140.00",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTDWwxPoJLksteJqIImoMOfsfObI1kfU26bV3zIqSKMEwYzu9hpvIougWHzO6tJfGWP305cl2mySnGvfUg4R06IsOFPKpH8GuVAOetQt8L8DXIThXTZjKjAnl5bhxbP5Bor-vcGIAK7FyjfkA-FDphgk6hT4xxIK8wPSHa83yW9vtTMcEcKI0YTra309KrXQh5juSxeAYeKFjFG4aSNpmxnzqf0hF9vGFLCgiDY_ccZ0Fb-b4h3KKD4CcVFu5eS1QRTi9cIbuo5Q",
              },
              {
                name: "Rose Petal Gateau",
                price: "$135.00",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2bKv6Nnrv1u0hTggtr_uk3lc2ztoI3eXgUQ1ngRW1AlKqBQpSRClfkhBCghS2LVy72nf-RUNc8eWROwsejB7nJznOQp6ZK2XVVMyWA6bfwbZ0PpfHKTsIraXigXuw2wRSGmtzXJGp3W3kShK3K-9Ghqlw_5NPX0NGkSSiEGkaXmfVrVkmVWOIynDkIalFWwWWfLosSL046UOwq-Hfx5WpO2vgVGjLmswIFeGlfKTZZt3QNSBCXMYdQepozBfp8uc6owFLjJpCwg",
              },
            ].map((related, idx) => (
              <div
                key={idx}
                className="card-hover"
                onClick={() => router.push("/product")}
                style={{ cursor: "pointer" }}
              >
                <div
                  style={{
                    borderRadius: "4px",
                    overflow: "hidden",
                    marginBottom: "12px",
                    height: "220px",
                    backgroundColor: "#efeeeb",
                  }}
                >
                  <img
                    src={related.img}
                    alt={related.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.5s ease",
                    }}
                    onMouseOver={(e) =>
                      ((e.currentTarget as HTMLImageElement).style.transform =
                        "scale(1.04)")
                    }
                    onMouseOut={(e) =>
                      ((e.currentTarget as HTMLImageElement).style.transform =
                        "scale(1)")
                    }
                  />
                </div>
                <p
                  style={{
                    fontFamily: "Playfair Display, serif",
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#000000",
                    marginBottom: "4px",
                  }}
                >
                  {related.name}
                </p>
                <p
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "14px",
                    color: "#4e4541",
                  }}
                >
                  {related.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#000000",
          padding: "80px 0",
          borderTop: "1px solid rgba(115,92,0,0.1)",
          width: "100%",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 20px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "24px",
          }}
        >
          <div style={{ gridColumn: "1 / -1", marginBottom: "8px" }}>
            <button
              onClick={() => router.push("/")}
              style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "48px",
                lineHeight: "56px",
                fontWeight: 600,
                color: "#735c00",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              Gold Candle
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {["Cakes", "Collections", "Artistry", "About Us"].map((link) => (
              <button
                key={link}
                onClick={() => router.push("/shop")}
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "14px",
                  color: "#d8c2b9",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  padding: 0,
                  transition: "color 0.2s",
                }}
                onMouseOver={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "#735c00")
                }
                onMouseOut={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "#d8c2b9")
                }
              >
                {link}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {["Contact", "FAQ", "Shipping Policy", "Privacy Policy"].map(
              (link) => (
                <button
                  key={link}
                  onClick={() => router.push("/")}
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "14px",
                    color: "#d8c2b9",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    padding: 0,
                    transition: "color 0.2s",
                  }}
                  onMouseOver={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#735c00")
                  }
                  onMouseOut={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#d8c2b9")
                  }
                >
                  {link}
                </button>
              )
            )}
          </div>

          <div>
            <p
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: "12px",
                color: "#807570",
                marginTop: "8px",
                lineHeight: "20px",
              }}
            >
              © 2024 Gold Candle. All rights reserved.
              <br />
              Artisan confections delivered with care.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Add to Cart Bar */}
      <div
        className="md:hidden"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: "#000000",
          padding: "12px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 100,
          boxShadow: "0 -4px 20px rgba(0,0,0,0.15)",
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: "12px",
              color: "#807570",
              marginBottom: "2px",
            }}
          >
            Total
          </p>
          <p
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "20px",
              fontWeight: 600,
              color: "#735c00",
            }}
          >
            ${(price * quantity).toFixed(2)}
          </p>
        </div>
        <button
          onClick={handleAddToCart}
          className="btn-lift"
          style={{
            backgroundColor: addedToCart ? "#4e4541" : "#735c00",
            color: "#ffffff",
            fontFamily: "Montserrat, sans-serif",
            fontSize: "14px",
            fontWeight: 600,
            letterSpacing: "0.05em",
            padding: "12px 28px",
            borderRadius: "2px",
            border: "none",
            cursor: "pointer",
            transition: "background-color 0.3s",
          }}
        >
          {addedToCart ? "Added ✓" : "Add to Bag"}
        </button>
      </div>
    </div>
  );
}