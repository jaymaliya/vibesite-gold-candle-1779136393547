"use client";
import { useRouter } from "next/navigation";
export default function Home() {
  const router = useRouter();
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "24px", background: "#faf9f6", color: "#1a1c1a", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: "3rem", fontWeight: 800, color: "#000000" }}>gold candle.</h1>
      <p style={{ fontSize: "1.25rem", opacity: 0.7 }}>Premium A small, round chocolate cake with glossy dark chocolate ganache drip, on a metallic gold base, with a burning gold candle.</p>
      <button onClick={() => router.push("/shop")} style={{ background: "#000000", color: "#fff", padding: "16px 40px", borderRadius: "8px", border: "none", fontSize: "1rem", fontWeight: 600, cursor: "pointer" }}>
        Shop Now
      </button>
    </div>
  );
}