import { useState, useMemo } from "react";

const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');
`;

const COLORS = {
  charcoal: "#1C1712",
  charcoal2: "#241D16",
  cream: "#F4ECDD",
  creamDim: "#C9BFAE",
  gold: "#D9A441",
  ember: "#C1443C",
  olive: "#6B7353",
  line: "rgba(244,236,221,0.12)",
};

const MENU = [
  {
    category: "From the Tandoor",
    items: [
      { id: "t1", name: "Charcoal Paneer Tikka", desc: "Smoked cottage cheese, mustard-yogurt marinade", price: 249, emoji: "🧀" },
      { id: "t2", name: "Ember Chicken Seekh", desc: "Hand-minced kebabs, char-grilled to order", price: 289, emoji: "🍢" },
      { id: "t3", name: "Tandoori Gobi", desc: "Cauliflower, roasted red chili, ajwain", price: 219, emoji: "🥦" },
    ],
  },
  {
    category: "Simmered Curries",
    items: [
      { id: "c1", name: "Ember Dal Makhani", desc: "24-hour slow-simmered black lentils", price: 229, emoji: "🍲" },
      { id: "c2", name: "Butter Chicken", desc: "Tomato, cream, fenugreek, tandoor smoke", price: 299, emoji: "🍛" },
      { id: "c3", name: "Kadhai Vegetable", desc: "Seasonal vegetables, crushed coriander seed", price: 239, emoji: "🥘" },
      { id: "c4", name: "Rogan Josh", desc: "Slow-braised mutton, Kashmiri chili", price: 349, emoji: "🍖" },
    ],
  },
  {
    category: "Bread & Rice",
    items: [
      { id: "b1", name: "Tandoori Roti", desc: "Whole wheat, wood-fired", price: 39, emoji: "🫓" },
      { id: "b2", name: "Garlic Butter Naan", desc: "Hand-stretched, charred garlic", price: 69, emoji: "🥖" },
      { id: "b3", name: "Ember Biryani", desc: "Dum-cooked basmati, saffron, fried onion", price: 279, emoji: "🍚" },
    ],
  },
  {
    category: "To Finish",
    items: [
      { id: "d1", name: "Masala Chai", desc: "Clay-pot brewed, cardamom, ginger", price: 49, emoji: "☕" },
      { id: "d2", name: "Gulab Jamun", desc: "Warm, saffron syrup, two pieces", price: 99, emoji: "🍮" },
    ],
  },
];

const ALL_ITEMS = MENU.flatMap((s) => s.items);

function formatINR(n) {
  return `₹${n.toFixed(0)}`;
}

function genOrderId() {
  return "EMB" + Math.floor(100000 + Math.random() * 900000);
}

export default function HomePage() {
  const [page, setPage] = useState("menu"); // menu | checkout | confirmed
  const [cart, setCart] = useState({}); // id -> qty
  const [cartOpen, setCartOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", pincode: "", note: "" });
  const [formErrors, setFormErrors] = useState({});
  const [order, setOrder] = useState(null);

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => ({ ...ALL_ITEMS.find((i) => i.id === id), qty })),
    [cart]
  );

  const itemCount = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cartItems.reduce((sum, i) => sum + i.qty * i.price, 0);
  const deliveryFee = subtotal > 0 ? (subtotal >= 499 ? 0 : 40) : 0;
  const total = subtotal + deliveryFee;

  const addItem = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeItem = (id) =>
    setCart((c) => {
      const next = { ...c, [id]: Math.max(0, (c[id] || 0) - 1) };
      return next;
    });

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Enter your name";
    if (!/^\d{10}$/.test(form.phone.trim())) err.phone = "Enter a 10-digit phone number";
    if (!form.address.trim()) err.address = "Enter your delivery address";
    if (!form.city.trim()) err.city = "Enter your city";
    if (!/^\d{6}$/.test(form.pincode.trim())) err.pincode = "Enter a 6-digit pincode";
    setFormErrors(err);
    return Object.keys(err).length === 0;
  };

  const placeOrder = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const id = genOrderId();
    const eta = 30 + Math.floor(Math.random() * 15);
    setOrder({
      id,
      eta,
      items: cartItems,
      subtotal,
      deliveryFee,
      total,
      address: form,
      placedAt: new Date(),
    });
    setPage("confirmed");
  };

  const startNewOrder = () => {
    setCart({});
    setForm({ name: "", phone: "", address: "", city: "", pincode: "", note: "" });
    setFormErrors({});
    setOrder(null);
    setPage("menu");
    setCartOpen(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.charcoal,
        color: COLORS.cream,
        fontFamily: "'Inter', sans-serif",
        position: "relative",
      }}
    >
      <style>{FONT_IMPORT}</style>

      {/* Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 28px",
          background: "rgba(28,23,18,0.92)",
          backdropFilter: "blur(6px)",
          borderBottom: `1px solid ${COLORS.line}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={startNewOrder}>
          <span style={{ fontSize: 22 }}>🔥</span>
          <div>
            <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: 20, letterSpacing: 0.3 }}>
              Ember & Ash
            </div>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: COLORS.gold }}>
              Wood-fired kitchen
            </div>
          </div>
        </div>

        {page === "menu" && (
          <button
            onClick={() => setCartOpen(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "transparent",
              border: `1px solid ${COLORS.line}`,
              color: COLORS.cream,
              padding: "10px 16px",
              borderRadius: 999,
              cursor: "pointer",
              fontFamily: "'Space Mono', monospace",
              fontSize: 13,
            }}
          >
            🧺 Basket
            {itemCount > 0 && (
              <span
                style={{
                  background: COLORS.ember,
                  color: COLORS.cream,
                  borderRadius: "50%",
                  width: 20,
                  height: 20,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                }}
              >
                {itemCount}
              </span>
            )}
          </button>
        )}
      </header>

      {page === "menu" && (
        <>
          {/* Hero */}
          <section
            style={{
              padding: "64px 28px 40px",
              borderBottom: `1px solid ${COLORS.line}`,
              background:
                "radial-gradient(ellipse at top left, rgba(217,164,65,0.10), transparent 55%), radial-gradient(ellipse at bottom right, rgba(193,68,60,0.10), transparent 55%)",
            }}
          >
            <div style={{ maxWidth: 720 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: COLORS.gold, letterSpacing: 3, textTransform: "uppercase", marginBottom: 14 }}>
                Order for delivery · Cash on delivery
              </div>
              <h1
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontWeight: 600,
                  fontSize: "clamp(34px, 5vw, 54px)",
                  lineHeight: 1.08,
                  margin: 0,
                  marginBottom: 16,
                }}
              >
                Everything here has touched <span style={{ color: COLORS.ember, fontStyle: "italic" }}>real fire.</span>
              </h1>
              <p style={{ color: COLORS.creamDim, fontSize: 16, lineHeight: 1.6, maxWidth: 520 }}>
                A short, seasonal menu cooked over charcoal and finished by hand. Pick your dishes below —
                we'll get them to your door.
              </p>
            </div>
          </section>

          {/* Menu */}
          <main style={{ padding: "40px 28px 100px", maxWidth: 980, margin: "0 auto" }}>
            {MENU.map((section, si) => (
              <div key={section.category} style={{ marginBottom: 48 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 20 }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", color: COLORS.gold, fontSize: 13 }}>
                    {String(si + 1).padStart(2, "0")}
                  </span>
                  <h2
                    style={{
                      fontFamily: "'Fraunces', serif",
                      fontWeight: 600,
                      fontSize: 26,
                      margin: 0,
                    }}
                  >
                    {section.category}
                  </h2>
                  <div style={{ flex: 1, height: 1, background: COLORS.line }} />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
                  {section.items.map((item) => {
                    const qty = cart[item.id] || 0;
                    return (
                      <div
                        key={item.id}
                        style={{
                          background: COLORS.charcoal2,
                          border: `1px solid ${COLORS.line}`,
                          borderRadius: 14,
                          padding: 18,
                          display: "flex",
                          flexDirection: "column",
                          gap: 10,
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                          <span style={{ fontSize: 26 }}>{item.emoji}</span>
                          <span style={{ fontFamily: "'Space Mono', monospace", color: COLORS.gold, fontSize: 15 }}>
                            {formatINR(item.price)}
                          </span>
                        </div>
                        <div>
                          <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 17 }}>{item.name}</div>
                          <div style={{ color: COLORS.creamDim, fontSize: 13, marginTop: 4, lineHeight: 1.4 }}>{item.desc}</div>
                        </div>

                        {qty === 0 ? (
                          <button
                            onClick={() => addItem(item.id)}
                            style={{
                              marginTop: 6,
                              background: "transparent",
                              border: `1px solid ${COLORS.gold}`,
                              color: COLORS.gold,
                              padding: "9px 0",
                              borderRadius: 8,
                              cursor: "pointer",
                              fontSize: 13,
                              fontWeight: 600,
                              letterSpacing: 0.5,
                            }}
                          >
                            Add to basket
                          </button>
                        ) : (
                          <div
                            style={{
                              marginTop: 6,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              background: COLORS.charcoal,
                              border: `1px solid ${COLORS.line}`,
                              borderRadius: 8,
                              padding: "6px 10px",
                            }}
                          >
                            <button
                              onClick={() => removeItem(item.id)}
                              style={{ background: "none", border: "none", color: COLORS.cream, fontSize: 18, cursor: "pointer", width: 26 }}
                            >
                              −
                            </button>
                            <span style={{ fontFamily: "'Space Mono', monospace" }}>{qty}</span>
                            <button
                              onClick={() => addItem(item.id)}
                              style={{ background: "none", border: "none", color: COLORS.cream, fontSize: 18, cursor: "pointer", width: 26 }}
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </main>

          {/* Sticky basket bar */}
          {itemCount > 0 && !cartOpen && (
            <div
              onClick={() => setCartOpen(true)}
              style={{
                position: "fixed",
                bottom: 20,
                left: "50%",
                transform: "translateX(-50%)",
                background: COLORS.ember,
                color: COLORS.cream,
                padding: "14px 26px",
                borderRadius: 999,
                display: "flex",
                alignItems: "center",
                gap: 14,
                cursor: "pointer",
                boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                fontSize: 14,
                fontWeight: 600,
                zIndex: 25,
              }}
            >
              <span>{itemCount} item{itemCount > 1 ? "s" : ""} · {formatINR(subtotal)}</span>
              <span style={{ fontFamily: "'Space Mono', monospace" }}>View basket →</span>
            </div>
          )}
        </>
      )}

      {/* Cart drawer */}
      {cartOpen && page === "menu" && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            zIndex: 30,
            display: "flex",
            justifyContent: "flex-end",
          }}
          onClick={() => setCartOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(400px, 92vw)",
              height: "100%",
              background: COLORS.charcoal2,
              borderLeft: `1px solid ${COLORS.line}`,
              padding: 24,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 22, margin: 0 }}>Your basket</h3>
              <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", color: COLORS.creamDim, fontSize: 20, cursor: "pointer" }}>
                ✕
              </button>
            </div>

            {cartItems.length === 0 ? (
              <p style={{ color: COLORS.creamDim }}>Nothing here yet — go add something wood-fired.</p>
            ) : (
              <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 14 }}>
                {cartItems.map((item) => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <span style={{ fontSize: 20 }}>{item.emoji}</span>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: COLORS.creamDim, fontFamily: "'Space Mono', monospace" }}>
                          {item.qty} × {formatINR(item.price)}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <button onClick={() => removeItem(item.id)} style={{ background: "none", border: `1px solid ${COLORS.line}`, color: COLORS.cream, borderRadius: 6, width: 24, height: 24, cursor: "pointer" }}>−</button>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13 }}>{item.qty}</span>
                      <button onClick={() => addItem(item.id)} style={{ background: "none", border: `1px solid ${COLORS.line}`, color: COLORS.cream, borderRadius: 6, width: 24, height: 24, cursor: "pointer" }}>+</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {cartItems.length > 0 && (
              <div style={{ borderTop: `1px solid ${COLORS.line}`, paddingTop: 16, marginTop: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: COLORS.creamDim, marginBottom: 6 }}>
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: COLORS.creamDim, marginBottom: 12 }}>
                  <span>Delivery {subtotal >= 499 && "(free over ₹499)"}</span>
                  <span>{deliveryFee === 0 ? "Free" : formatINR(deliveryFee)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, fontWeight: 700, marginBottom: 18 }}>
                  <span>Total</span>
                  <span style={{ color: COLORS.gold }}>{formatINR(total)}</span>
                </div>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    setPage("checkout");
                  }}
                  style={{
                    width: "100%",
                    padding: "13px 0",
                    background: COLORS.ember,
                    color: COLORS.cream,
                    border: "none",
                    borderRadius: 9,
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: "pointer",
                  }}
                >
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout page */}
      {page === "checkout" && (
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "48px 24px 100px" }}>
          <button
            onClick={() => setPage("menu")}
            style={{ background: "none", border: "none", color: COLORS.gold, cursor: "pointer", fontSize: 13, marginBottom: 20, fontFamily: "'Space Mono', monospace" }}
          >
            ← Back to menu
          </button>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, marginBottom: 6 }}>Delivery details</h2>
          <p style={{ color: COLORS.creamDim, marginBottom: 32, fontSize: 14 }}>
            Tell us where the food should go. Payment is cash on delivery.
          </p>

          <form onSubmit={placeOrder} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Field label="Full name" error={formErrors.name}>
              <input style={inputStyle} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
            </Field>
            <Field label="Phone number" error={formErrors.phone}>
              <input style={inputStyle} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="10-digit mobile number" />
            </Field>
            <Field label="Delivery address" error={formErrors.address}>
              <textarea style={{ ...inputStyle, minHeight: 72, resize: "vertical" }} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="House no., street, landmark" />
            </Field>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1 }}>
                <Field label="City" error={formErrors.city}>
                  <input style={inputStyle} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="City" />
                </Field>
              </div>
              <div style={{ flex: 1 }}>
                <Field label="Pincode" error={formErrors.pincode}>
                  <input style={inputStyle} value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} placeholder="6-digit pincode" />
                </Field>
              </div>
            </div>
            <Field label="Delivery note (optional)">
              <input style={inputStyle} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="e.g. Ring the bell twice" />
            </Field>

            <div
              style={{
                background: COLORS.charcoal2,
                border: `1px solid ${COLORS.line}`,
                borderRadius: 10,
                padding: 16,
                marginTop: 8,
              }}
            >
              <div style={{ fontSize: 13, color: COLORS.creamDim, marginBottom: 8, fontFamily: "'Space Mono', monospace", letterSpacing: 1 }}>
                PAYMENT METHOD
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 16, height: 16, borderRadius: "50%", background: COLORS.gold, display: "inline-block" }} />
                <span style={{ fontWeight: 600 }}>Cash on Delivery</span>
                <span style={{ color: COLORS.creamDim, fontSize: 13 }}>— pay when it arrives</span>
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${COLORS.line}`, paddingTop: 16, marginTop: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: COLORS.creamDim, marginBottom: 6 }}>
                <span>Subtotal ({itemCount} items)</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: COLORS.creamDim, marginBottom: 12 }}>
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? "Free" : formatINR(deliveryFee)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700, marginBottom: 20 }}>
                <span>Total to pay</span>
                <span style={{ color: COLORS.gold }}>{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "15px 0",
                background: COLORS.ember,
                color: COLORS.cream,
                border: "none",
                borderRadius: 9,
                fontWeight: 700,
                fontSize: 15,
                cursor: "pointer",
              }}
            >
              Place order · {formatINR(total)}
            </button>
          </form>
        </main>
      )}

      {/* Confirmation page */}
      {page === "confirmed" && order && (
        <main style={{ maxWidth: 480, margin: "0 auto", padding: "60px 24px 100px", textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 30, marginBottom: 6 }}>Order placed</h2>
          <p style={{ color: COLORS.creamDim, marginBottom: 32, fontSize: 14 }}>
            Your food is on the fire. Expect it in about {order.eta} minutes.
          </p>

          <div
            style={{
              background: COLORS.charcoal2,
              border: `1px dashed ${COLORS.line}`,
              borderRadius: 12,
              padding: 24,
              textAlign: "left",
              fontFamily: "'Space Mono', monospace",
              fontSize: 13,
              lineHeight: 1.8,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ color: COLORS.creamDim }}>ORDER ID</span>
              <span style={{ color: COLORS.gold }}>{order.id}</span>
            </div>
            <div style={{ borderTop: `1px solid ${COLORS.line}`, margin: "10px 0" }} />
            {order.items.map((i) => (
              <div key={i.id} style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{i.qty}× {i.name}</span>
                <span>{formatINR(i.qty * i.price)}</span>
              </div>
            ))}
            <div style={{ borderTop: `1px solid ${COLORS.line}`, margin: "10px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", color: COLORS.creamDim }}>
              <span>Delivery</span>
              <span>{order.deliveryFee === 0 ? "Free" : formatINR(order.deliveryFee)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
              <span>Total (COD)</span>
              <span style={{ color: COLORS.gold }}>{formatINR(order.total)}</span>
            </div>
            <div style={{ borderTop: `1px solid ${COLORS.line}`, margin: "10px 0" }} />
            <div style={{ color: COLORS.creamDim }}>Deliver to</div>
            <div>{order.address.name} · {order.address.phone}</div>
            <div>{order.address.address}, {order.address.city} - {order.address.pincode}</div>
          </div>

          <button
            onClick={startNewOrder}
            style={{
              marginTop: 28,
              width: "100%",
              padding: "13px 0",
              background: "transparent",
              border: `1px solid ${COLORS.gold}`,
              color: COLORS.gold,
              borderRadius: 9,
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            Start a new order
          </button>
        </main>
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "11px 12px",
  background: "#241D16",
  border: `1px solid ${COLORS.line}`,
  borderRadius: 8,
  color: COLORS.cream,
  fontSize: 14,
  fontFamily: "'Inter', sans-serif",
  outline: "none",
  boxSizing: "border-box",
};

function Field({ label, error, children }) {
  return (
    <label style={{ display: "block" }}>
      <div style={{ fontSize: 12, color: COLORS.creamDim, marginBottom: 6, letterSpacing: 0.3 }}>{label}</div>
      {children}
      {error && <div style={{ color: COLORS.ember, fontSize: 12, marginTop: 4 }}>{error}</div>}
    </label>
  );
}
