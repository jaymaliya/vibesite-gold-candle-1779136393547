"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
export default function ShopPage() {
  const router = useRouter();
  const { addItem } = useCart();
  const products = [
    { id: "p1", name: "gold candle. Pro", price: 2999 },
    { id: "p2", name: "gold candle. Lite", price: 1999 },
    { id: "p3", name: "gold candle. Max", price: 3999 },
  ];
  return (
    <div style={{ minHeight: "100vh", padding: "40px 24px", background: "#f9fafb" }}>
      <h1 style={{ fontSize: "32px", fontWeight: 700, marginBottom: "32px", textAlign: "center" }}>Shop</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px", maxWidth: "960px", margin: "0 auto" }}>
        {products.map(p => (
          <div key={p.id} style={{ background: "#fff", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
            <div style={{ height: "180px", background: "#f3f4f6", borderRadius: "8px", marginBottom: "16px" }} />
            <h3 style={{ fontWeight: 600, fontSize: "18px", marginBottom: "8px" }}>{p.name}</h3>
            <p style={{ color: "#6b7280", marginBottom: "16px" }}>₹{p.price.toLocaleString()}</p>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => { addItem({ id: p.id, name: p.name, price: p.price, quantity: 1 }); }} style={{ flex: 1, padding: "10px", background: "#111", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600 }}>Add to Cart</button>
              <button onClick={() => router.push("/product")} style={{ padding: "10px 16px", background: "#f3f4f6", border: "none", borderRadius: "8px", cursor: "pointer" }}>Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
