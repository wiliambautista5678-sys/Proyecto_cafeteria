import { useState } from "react";
import { X, Plus, Minus, ShoppingBag, ChevronRight, CheckCircle, AlertTriangle } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  category: string;
}

interface OrderItem {
  product: Product;
  quantity: number;
}

type Screen = "catalog" | "order" | "confirmed" | "cancel-confirm";

const products: Product[] = [
  {
    id: 1,
    name: "Café Espresso",
    description: "Café fuerte y concentrado en taza pequeña.",
    price: 2.50,
    stock: 120,
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop&auto=format",
    category: "Bebidas Calientes",
  },
  {
    id: 2,
    name: "Capuccino",
    description: "Café con leche y espuma de leche.",
    price: 3.00,
    stock: 80,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop&auto=format",
    category: "Bebidas Calientes",
  },
  {
    id: 3,
    name: "Café Americano",
    description: "Espresso suavizado con agua caliente.",
    price: 2.75,
    stock: 100,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop&auto=format",
    category: "Bebidas Calientes",
  },
  {
    id: 4,
    name: "Chocolate Caliente",
    description: "Cremoso chocolate artesanal con espuma.",
    price: 3.50,
    stock: 60,
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=300&fit=crop&auto=format",
    category: "Bebidas Calientes",
  },
  {
    id: 5,
    name: "Té Verde",
    description: "Infusión natural antioxidante.",
    price: 2.00,
    stock: 60,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop&auto=format",
    category: "Bebidas Calientes",
  },
  {
    id: 6,
    name: "Frappé de Café",
    description: "Café helado batido con crema.",
    price: 4.00,
    stock: 45,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop&auto=format",
    category: "Bebidas Frías",
  },
  {
    id: 7,
    name: "Limonada Natural",
    description: "Limonada fresca exprimida al momento.",
    price: 2.50,
    stock: 70,
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop&auto=format",
    category: "Bebidas Frías",
  },
  {
    id: 8,
    name: "Jugo de Naranja",
    description: "Jugo natural de naranja recién exprimida.",
    price: 3.00,
    stock: 50,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop&auto=format",
    category: "Bebidas Frías",
  },
  {
    id: 9,
    name: "Tarta de Queso",
    description: "Postre artesanal con base de galleta.",
    price: 4.50,
    stock: 25,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop&auto=format",
    category: "Postres",
  },
  {
    id: 10,
    name: "Brownie de Chocolate",
    description: "Brownie húmedo con nueces y chocolate.",
    price: 3.50,
    stock: 30,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop&auto=format",
    category: "Postres",
  },
  {
    id: 11,
    name: "Croissant Mantequilla",
    description: "Croissant hojaldrado recién horneado.",
    price: 2.80,
    stock: 40,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop&auto=format",
    category: "Postres",
  },
  {
    id: 12,
    name: "Muffin Arándanos",
    description: "Esponjoso muffin con arándanos frescos.",
    price: 3.00,
    stock: 35,
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&h=300&fit=crop&auto=format",
    category: "Postres",
  },
];

const categories = ["Todos", "Bebidas Calientes", "Bebidas Frías", "Postres"];

function generateOrderId() {
  return "AC-" + Math.floor(Math.random() * 900000 + 100000);
}

function buildQrData(orderId: string, items: OrderItem[], total: number) {
  const lines = [
    `AROMA DE CAFE`,
    `Pedido: ${orderId}`,
    ``,
    ...items.map((i) => `${i.product.name} x${i.quantity} $${(i.product.price * i.quantity).toFixed(2)}`),
    ``,
    `TOTAL: $${total.toFixed(2)}`,
    `Acercate a caja para pagar`,
  ];
  return lines.join("\n");
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [tempQty, setTempQty] = useState(1);
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [screen, setScreen] = useState<Screen>("catalog");
  const [orderId] = useState(generateOrderId);

  const filtered =
    activeCategory === "Todos"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const totalItems = order.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = order.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const qrData = buildQrData(orderId, order, totalPrice);

  function openProduct(p: Product) {
    const existing = order.find((o) => o.product.id === p.id);
    setTempQty(existing ? existing.quantity : 1);
    setSelectedProduct(p);
  }

  function confirmAdd() {
    if (!selectedProduct) return;
    setOrder((prev) => {
      const existing = prev.find((o) => o.product.id === selectedProduct.id);
      if (existing) {
        if (tempQty === 0) return prev.filter((o) => o.product.id !== selectedProduct.id);
        return prev.map((o) =>
          o.product.id === selectedProduct.id ? { ...o, quantity: tempQty } : o
        );
      }
      if (tempQty === 0) return prev;
      return [...prev, { product: selectedProduct, quantity: tempQty }];
    });
    setSelectedProduct(null);
  }

  function removeItem(id: number) {
    setOrder((prev) => prev.filter((o) => o.product.id !== id));
  }

  function handleConfirmOrder() {
    setScreen("confirmed");
  }

  function handleCancelOrder() {
    setOrder([]);
    setScreen("catalog");
  }

  function handleNewOrder() {
    setOrder([]);
    setScreen("catalog");
  }

  // ── Confirmed screen ──────────────────────────────────────────────
  if (screen === "confirmed") {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6 py-12"
        style={{ background: "var(--background)", fontFamily: "'Lato', sans-serif" }}
      >
        <div
          className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
          style={{ background: "var(--card)" }}
        >
          {/* Green success header */}
          <div className="px-8 pt-10 pb-6 text-center" style={{ background: "#f7f2ec" }}>
            <CheckCircle size={56} className="mx-auto mb-4" style={{ color: "#4a9e6b" }} />
            <h1
              className="text-2xl font-bold mb-1"
              style={{ fontFamily: "'Playfair Display', serif", color: "var(--foreground)" }}
            >
              ¡Pedido Confirmado!
            </h1>
            <p style={{ color: "var(--muted-foreground)" }} className="text-sm">
              Pedido <strong style={{ color: "var(--accent)" }}>{orderId}</strong>
            </p>
          </div>

          <div className="px-8 py-6">
            {/* Instructions */}
            <div
              className="rounded-2xl p-4 mb-6 text-center"
              style={{ background: "var(--secondary)" }}
            >
              <p className="font-bold mb-1" style={{ color: "var(--foreground)" }}>
                Acércate a la caja a pagar
              </p>
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                Muestra este QR al cajero para procesar tu pedido
              </p>
            </div>

            {/* QR Code */}
            <div className="flex justify-center mb-6">
              <div
                className="p-4 rounded-2xl"
                style={{ background: "#ffffff", border: "2px solid var(--border)" }}
              >
                <QRCodeSVG
                  value={qrData}
                  size={200}
                  bgColor="#ffffff"
                  fgColor="#3b2510"
                  level="M"
                />
              </div>
            </div>

            {/* Order summary */}
            <div className="space-y-2 mb-4">
              {order.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span style={{ color: "var(--muted-foreground)" }}>
                    {item.product.name} × {item.quantity}
                  </span>
                  <span style={{ color: "var(--foreground)" }}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="flex justify-between items-center pt-4 mb-6"
              style={{ borderTop: "2px solid var(--border)" }}
            >
              <span
                className="text-xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: "var(--foreground)" }}
              >
                Total a pagar
              </span>
              <span
                className="text-2xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: "var(--accent)" }}
              >
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button
              onClick={handleNewOrder}
              className="w-full py-3 rounded-2xl font-bold text-base transition-all hover:opacity-90 active:scale-95"
              style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
            >
              Hacer otro pedido
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Cancel confirmation dialog ────────────────────────────────────
  if (screen === "cancel-confirm") {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-6"
        style={{ background: "rgba(59,37,16,0.45)" }}
      >
        <div
          className="w-full max-w-sm rounded-3xl p-8 text-center shadow-2xl"
          style={{ background: "var(--card)" }}
        >
          <AlertTriangle size={48} className="mx-auto mb-4" style={{ color: "#d4183d" }} />
          <h2
            className="text-xl font-bold mb-2"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--foreground)" }}
          >
            ¿Cancelar pedido?
          </h2>
          <p className="text-sm mb-8" style={{ color: "var(--muted-foreground)" }}>
            Se eliminarán todos los productos seleccionados y no podrás recuperarlos.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setScreen("order")}
              className="flex-1 py-3 rounded-2xl font-semibold text-base transition-all hover:opacity-80"
              style={{ background: "var(--secondary)", color: "var(--foreground)" }}
            >
              Volver
            </button>
            <button
              onClick={handleCancelOrder}
              className="flex-1 py-3 rounded-2xl font-semibold text-base transition-all hover:opacity-90"
              style={{ background: "#d4183d", color: "#ffffff" }}
            >
              Sí, cancelar
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Order review screen ───────────────────────────────────────────
  if (screen === "order") {
    return (
      <div
        className="min-h-screen flex flex-col"
        style={{ background: "var(--background)", fontFamily: "'Lato', sans-serif" }}
      >
        {/* Header */}
        <div
          className="px-6 py-5 flex items-center justify-between sticky top-0 z-10 shadow-sm"
          style={{ background: "var(--card)", borderBottom: "1px solid var(--border)" }}
        >
          <button
            onClick={() => setScreen("catalog")}
            className="text-sm font-semibold flex items-center gap-1"
            style={{ color: "var(--muted-foreground)" }}
          >
            ← Seguir eligiendo
          </button>
          <h2
            className="text-xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--foreground)" }}
          >
            Mi Pedido
          </h2>
          <button
            onClick={() => setScreen("cancel-confirm")}
            className="text-sm font-semibold"
            style={{ color: "#d4183d" }}
          >
            Cancelar
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 px-6 py-4 max-w-lg mx-auto w-full">
          {order.length === 0 ? (
            <div className="text-center py-20" style={{ color: "var(--muted-foreground)" }}>
              <ShoppingBag size={48} className="mx-auto mb-4 opacity-30" />
              <p className="font-semibold">Tu pedido está vacío</p>
              <button
                onClick={() => setScreen("catalog")}
                className="mt-4 text-sm underline"
                style={{ color: "var(--accent)" }}
              >
                Ir al catálogo
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {order.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-4 p-4 rounded-2xl"
                  style={{ background: "var(--card)", boxShadow: "0 2px 8px rgba(59,37,16,0.07)" }}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm leading-tight" style={{ color: "var(--foreground)" }}>
                      {item.product.name}
                    </div>
                    <div className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                      ${item.product.price.toFixed(2)} × {item.quantity}
                    </div>
                    {/* Inline qty stepper */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          setOrder((prev) =>
                            item.quantity === 1
                              ? prev.filter((o) => o.product.id !== item.product.id)
                              : prev.map((o) =>
                                  o.product.id === item.product.id
                                    ? { ...o, quantity: o.quantity - 1 }
                                    : o
                                )
                          )
                        }
                        className="w-7 h-7 rounded-full flex items-center justify-center"
                        style={{ background: "var(--secondary)", color: "var(--foreground)" }}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-bold w-5 text-center" style={{ color: "var(--foreground)" }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          setOrder((prev) =>
                            prev.map((o) =>
                              o.product.id === item.product.id
                                ? { ...o, quantity: Math.min(item.product.stock, o.quantity + 1) }
                                : o
                            )
                          )
                        }
                        className="w-7 h-7 rounded-full flex items-center justify-center"
                        style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="font-bold text-base" style={{ color: "var(--accent)" }}>
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                    <button onClick={() => removeItem(item.product.id)}>
                      <X size={16} style={{ color: "var(--muted-foreground)" }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer totals */}
        {order.length > 0 && (
          <div
            className="px-6 py-6 sticky bottom-0 max-w-lg mx-auto w-full"
            style={{ background: "var(--card)", borderTop: "1px solid var(--border)" }}
          >
            <div className="space-y-2 mb-4">
              {order.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span style={{ color: "var(--muted-foreground)" }}>
                    {item.product.name} × {item.quantity}
                  </span>
                  <span style={{ color: "var(--foreground)" }}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div
              className="flex justify-between items-center pt-3 mb-5"
              style={{ borderTop: "2px solid var(--border)" }}
            >
              <span
                className="text-xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: "var(--foreground)" }}
              >
                Total
              </span>
              <span
                className="text-2xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: "var(--accent)" }}
              >
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setScreen("cancel-confirm")}
                className="flex-1 py-3 rounded-2xl font-semibold text-base transition-all hover:opacity-80"
                style={{ background: "var(--secondary)", color: "#d4183d", border: "1.5px solid #d4183d" }}
              >
                Cancelar pedido
              </button>
              <button
                onClick={handleConfirmOrder}
                className="flex-1 py-3 rounded-2xl font-bold text-base transition-all hover:opacity-90 active:scale-95"
                style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
              >
                Confirmar pedido
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── Catalog screen (default) ──────────────────────────────────────
  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "'Lato', sans-serif", background: "var(--background)" }}
    >
      {/* Header */}
      <header className="px-6 pt-8 pb-4 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-8">
          <div>
            <div
              className="text-5xl sm:text-6xl leading-none mb-1"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "var(--primary)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              Aroma
            </div>
            <div
              className="text-3xl sm:text-4xl"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "var(--accent)",
                fontWeight: 700,
              }}
            >
              de Café
            </div>
          </div>
          <div className="flex-1">
            <h1
              className="text-3xl sm:text-5xl"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "var(--foreground)",
                fontWeight: 700,
              }}
            >
              Catálogo de Productos
            </h1>
          </div>

          {/* Order button */}
          <button
            onClick={() => setScreen("order")}
            className="relative flex items-center gap-2 px-5 py-3 rounded-2xl transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
          >
            <ShoppingBag size={20} />
            <span className="font-semibold">Mi Pedido</span>
            {totalItems > 0 && (
              <span
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: "var(--accent)", color: "#fff" }}
              >
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 mt-8 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={
                activeCategory === cat
                  ? { background: "var(--primary)", color: "var(--primary-foreground)" }
                  : { background: "var(--card)", color: "var(--muted-foreground)", border: "1px solid var(--border)" }
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Product Grid */}
      <main className="px-6 pb-32 max-w-6xl mx-auto mt-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((p) => {
            const inOrder = order.find((o) => o.product.id === p.id);
            return (
              <div
                key={p.id}
                onClick={() => openProduct(p)}
                className="rounded-2xl overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  background: "var(--card)",
                  boxShadow: "0 2px 12px rgba(59,37,16,0.08)",
                  border: inOrder ? "2px solid var(--accent)" : "2px solid transparent",
                }}
              >
                <div className="w-full h-40 overflow-hidden" style={{ background: "#f7f2ec" }}>
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm sm:text-base font-bold leading-tight mb-1" style={{ color: "var(--foreground)" }}>
                    {p.name}
                  </h3>
                  <p className="text-xs leading-snug mb-3" style={{ color: "var(--muted-foreground)" }}>
                    {p.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold" style={{ color: "var(--accent)" }}>
                      ${p.price.toFixed(2)}
                    </span>
                    {inOrder && (
                      <span
                        className="text-xs px-2 py-1 rounded-full font-semibold"
                        style={{ background: "var(--accent)", color: "#fff" }}
                      >
                        ×{inOrder.quantity}
                      </span>
                    )}
                  </div>
                  <div
                    className="mt-2 text-xs px-2 py-1 rounded-full inline-block"
                    style={{ background: "var(--secondary)", color: "var(--muted-foreground)" }}
                  >
                    Stock: {p.stock} unidades
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Bottom total bar */}
      {totalItems > 0 && (
        <div
          className="fixed bottom-0 left-0 right-0 px-6 py-4 flex items-center justify-between shadow-2xl"
          style={{ background: "var(--card)", borderTop: "1px solid var(--border)" }}
        >
          <div>
            <div className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              {totalItems} {totalItems === 1 ? "producto" : "productos"} seleccionados
            </div>
            <div
              className="text-2xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "var(--accent)" }}
            >
              Total: ${totalPrice.toFixed(2)}
            </div>
          </div>
          <button
            onClick={() => setScreen("order")}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-base transition-all hover:opacity-90 active:scale-95"
            style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
          >
            Ver pedido
            <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* Product modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
          style={{ background: "rgba(59,37,16,0.45)" }}
          onClick={(e) => e.target === e.currentTarget && setSelectedProduct(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
            style={{ background: "var(--card)" }}
          >
            <div className="relative h-52 overflow-hidden" style={{ background: "#f7f2ec" }}>
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.85)" }}
              >
                <X size={16} style={{ color: "var(--foreground)" }} />
              </button>
            </div>
            <div className="p-6">
              <h2
                className="text-xl font-bold mb-1"
                style={{ fontFamily: "'Playfair Display', serif", color: "var(--foreground)" }}
              >
                {selectedProduct.name}
              </h2>
              <p className="text-sm mb-1" style={{ color: "var(--muted-foreground)" }}>
                {selectedProduct.description}
              </p>
              <p className="text-sm mb-4" style={{ color: "var(--muted-foreground)" }}>
                Stock disponible: {selectedProduct.stock} unidades
              </p>

              <div className="flex items-center justify-between mb-6">
                <span
                  className="text-3xl font-bold"
                  style={{ fontFamily: "'Playfair Display', serif", color: "var(--accent)" }}
                >
                  ${selectedProduct.price.toFixed(2)}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setTempQty((q) => Math.max(0, q - 1))}
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all hover:opacity-80"
                    style={{ background: "var(--secondary)", color: "var(--foreground)" }}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="text-2xl font-bold w-8 text-center" style={{ color: "var(--foreground)" }}>
                    {tempQty}
                  </span>
                  <button
                    onClick={() => setTempQty((q) => Math.min(selectedProduct.stock, q + 1))}
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all hover:opacity-80"
                    style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {tempQty > 0 && (
                <div
                  className="text-center text-sm font-semibold mb-4 py-2 rounded-xl"
                  style={{ background: "var(--secondary)", color: "var(--muted-foreground)" }}
                >
                  Subtotal: ${(selectedProduct.price * tempQty).toFixed(2)}
                </div>
              )}

              <button
                onClick={confirmAdd}
                className="w-full py-3 rounded-2xl font-bold text-base transition-all hover:opacity-90 active:scale-95"
                style={{
                  background: tempQty === 0 ? "var(--secondary)" : "var(--primary)",
                  color: tempQty === 0 ? "#d4183d" : "var(--primary-foreground)",
                  border: tempQty === 0 ? "1.5px solid #d4183d" : "none",
                }}
              >
                {tempQty === 0
                  ? "Quitar del pedido"
                  : order.find((o) => o.product.id === selectedProduct.id)
                  ? "Actualizar pedido"
                  : "Agregar al pedido"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
