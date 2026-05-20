"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

const products = [
  {
    id: "yirgacheffe-chelba",
    name: "Yirgacheffe Chelba",
    origin: "Ethiopia",
    price: 1299,
    description: "A delicate, floral profile with bright notes of jasmine, bergamot, and a sweet, lingering peach finish. Washed process.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrjmA-37TBEueQY3We9VU9JFMZEMMSTk53LD9kd3ndyGbE1cZ2KkLblXNc5cc3yXvVY-mfQKmTB6LlCAON4ejMfRGJpg2jRxfFCbsoBa3EMJhSh8g2pXFbSXcGUzXOFuSid-cFPHy9KvacStBy7vdCZ8ZDMEq1UElYUN3a1N2mTNtnVbocsOkZE_zTBcx2sfAirwHzqSVzBGxRoNE_4mOj7Nd1VHt1QvJ6ydUC1n9kNVNP2p4QcaQvRhJEND-KtaedBAUcPN34cPo",
    flavor1Icon: "local_florist",
    flavor1Label: "Jasmine",
    flavor2Icon: "water_drop",
    flavor2Label: "Peach",
    alt: "Ethiopia Yirgacheffe Coffee",
  },
  {
    id: "finca-el-paraiso",
    name: "Finca El Paraiso",
    origin: "Colombia",
    price: 1499,
    description: "An innovative thermal shock anaerobic fermentation yields wild, juicy flavors of lychee, strawberry candy, and rose water.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbSmivhOaswiF3EunxQ0P2yKBK9EtDKwu5taKWMH_escWbG84Kl8OdZdlaPsVKsIfxzyxG9Y65UdLf66doA783gwO9GoWZij8Skd_h98UX9NeRyf6gVFZdEuD45cm8OS1590dVJFvR2JeTfnti_u4qfl8b7YeTOTcTKbhskw8ZVZR-YjsS0ETxOnL9YGkUl_t9OaN6Tp4rcR_sGYpFvp0QRUShC94fZnEAuIVyGFXTrm6fIX_Jlnck7R6TnnHkjmxQx1x7eLFnVTo",
    flavor1Icon: "cruelty_free",
    flavor1Label: "Lychee",
    flavor2Icon: "cake",
    flavor2Label: "Strawberry",
    alt: "Colombia Finca El Paraiso",
  },
];

const grindFilters = ["Whole Bean", "Espresso", "Filter"];
const weightFilters = ["250g", "1kg"];

export default function ShopPage() {
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedGrind, setSelectedGrind] = useState("Whole Bean");
  const [selectedWeight, setSelectedWeight] = useState("250g");
  const [addedStates, setAddedStates] = useState<Record<string, boolean>>({});
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [hoveredImg, setHoveredImg] = useState<string | null>(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .is-hidden { opacity: 0; transform: translateY(28px); transition: opacity 0.55s cubic-bezier(0.4,0,0.2,1), transform 0.55s cubic-bezier(0.4,0,0.2,1); }
      .visible { opacity: 1 !important; transform: translateY(0) !important; }
    `;
    document.head.appendChild(style);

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
    return () => {
      obs.disconnect();
      document.head.removeChild(style);
    };
  }, []);

  const handleAddToCart = (p: (typeof products)[0]) => {
    addItem({
      id: crypto.randomUUID(),
      name: p.name,
      price: p.price,
      quantity: 1,
      image: p.img,
    });
    setAddedStates((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => {
      setAddedStates((prev) => ({ ...prev, [p.id]: false }));
    }, 1500);
  };

  const handleCardClick = (p: (typeof products)[0]) => {
    router.push(
      `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
    );
  };

  return (
    <div
      style={{
        background: "#FAF7F4",
        color: "#1C1B1A",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Inter', 'Google Sans', system-ui, sans-serif",
        paddingTop: "88px",
      }}
    >
      {/* Google Fonts + Material Symbols */}
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600;700&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        rel="stylesheet"
      />

      {/* ── TOP NAV ── */}
      <nav
        aria-label="Top Navigation"
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 50,
          background: "rgba(250,247,244,0.90)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 48px",
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          {/* Logo */}
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Playfair Display', serif",
              fontSize: "22px",
              fontWeight: 700,
              color: "#3D2B1F",
              letterSpacing: "-0.02em",
            }}
          >
            Brew Bean
          </button>

          {/* Nav Links */}
          <ul
            style={{
              display: "flex",
              gap: "32px",
              alignItems: "center",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            <li>
              <button
                onClick={() => router.push("/shop")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "#3D2B1F",
                  borderBottom: "2px solid #3D2B1F",
                  paddingBottom: "4px",
                  transition: "opacity 0.3s",
                }}
              >
                Shop
              </button>
            </li>
            <li>
              <button
                onClick={() => router.push("/")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "#6B6460",
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#3D2B1F")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "#6B6460")
                }
              >
                Story
              </button>
            </li>
            <li>
              <button
                onClick={() => router.push("/")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "#6B6460",
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#3D2B1F")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "#6B6460")
                }
              >
                Brewing Guide
              </button>
            </li>
          </ul>

          {/* Icon buttons */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px", color: "#3D2B1F" }}>
            <button
              aria-label="search"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#3D2B1F",
                display: "flex",
                alignItems: "center",
                transition: "opacity 0.3s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.opacity = "0.7")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.opacity = "1")
              }
            >
              <span className="material-symbols-outlined">search</span>
            </button>
            <button
              aria-label="person"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#3D2B1F",
                display: "flex",
                alignItems: "center",
                transition: "opacity 0.3s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.opacity = "0.7")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.opacity = "1")
              }
            >
              <span className="material-symbols-outlined">person</span>
            </button>
            <button
              aria-label="shopping_bag"
              onClick={() => router.push("/checkout")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#3D2B1F",
                display: "flex",
                alignItems: "center",
                transition: "opacity 0.3s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.opacity = "0.7")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.opacity = "1")
              }
            >
              <span className="material-symbols-outlined">shopping_bag</span>
            </button>
          </div>
        </div>
      </nav>

      {/* ── MAIN ── */}
      <main style={{ flexGrow: 1 }}>

        {/* ── HEADER SECTION ── */}
        <section
          className="reveal"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "64px 48px 40px",
          }}
        >
          <div style={{ maxWidth: "672px" }}>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(40px, 5vw, 57px)",
                fontWeight: 700,
                color: "#3D2B1F",
                marginBottom: "16px",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
              }}
            >
              Our Coffee
            </h1>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "18px",
                fontWeight: 400,
                color: "#6B6460",
                lineHeight: 1.6,
              }}
            >
              Explore our single-origin selection.
            </p>
          </div>
        </section>

        {/* ── FILTERS SECTION ── */}
        <section
          className="reveal"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 48px 32px",
            borderBottom: "1px solid #E3DDD8",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 500,
                color: "#6B6460",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginRight: "8px",
              }}
            >
              Filter by:
            </span>

            {/* Grind Type Group */}
            <div style={{ display: "flex", gap: "8px" }}>
              {grindFilters.map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGrind(g)}
                  style={{
                    padding: "8px 24px",
                    borderRadius: "9999px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "14px",
                    fontWeight: 500,
                    cursor: "pointer",
                    transition: "all 0.3s",
                    border: selectedGrind === g ? "none" : "1px solid #C9C4BE",
                    background: selectedGrind === g ? "#3D2B1F" : "transparent",
                    color: selectedGrind === g ? "#FAF7F4" : "#6B6460",
                  }}
                  onMouseEnter={(e) => {
                    if (selectedGrind !== g) {
                      (e.currentTarget as HTMLElement).style.borderColor = "#3D2B1F";
                      (e.currentTarget as HTMLElement).style.color = "#3D2B1F";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedGrind !== g) {
                      (e.currentTarget as HTMLElement).style.borderColor = "#C9C4BE";
                      (e.currentTarget as HTMLElement).style.color = "#6B6460";
                    }
                  }}
                >
                  {g}
                </button>
              ))}
            </div>

            {/* Divider */}
            <div
              style={{
                width: "1px",
                height: "24px",
                background: "#E3DDD8",
              }}
            />

            {/* Weight Group */}
            <div style={{ display: "flex", gap: "8px" }}>
              {weightFilters.map((w) => (
                <button
                  key={w}
                  onClick={() => setSelectedWeight(w)}
                  style={{
                    padding: "8px 24px",
                    borderRadius: "9999px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "14px",
                    fontWeight: 500,
                    cursor: "pointer",
                    transition: "all 0.3s",
                    border: selectedWeight === w ? "none" : "1px solid #C9C4BE",
                    background: selectedWeight === w ? "#3D2B1F" : "transparent",
                    color: selectedWeight === w ? "#FAF7F4" : "#6B6460",
                  }}
                  onMouseEnter={(e) => {
                    if (selectedWeight !== w) {
                      (e.currentTarget as HTMLElement).style.borderColor = "#3D2B1F";
                      (e.currentTarget as HTMLElement).style.color = "#3D2B1F";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedWeight !== w) {
                      (e.currentTarget as HTMLElement).style.borderColor = "#C9C4BE";
                      (e.currentTarget as HTMLElement).style.color = "#6B6460";
                    }
                  }}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRODUCT GRID SECTION ── */}
        <section
          className="reveal"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 48px 80px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "32px",
            }}
          >
            {products.map((p) => (
              <article
                key={p.id}
                className="card-hover"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "12px",
                  boxShadow:
                    hoveredCard === p.id
                      ? "0 4px 16px rgba(0,0,0,0.08), 0 16px 40px rgba(0,0,0,0.12)"
                      : "0 2px 8px rgba(0,0,0,0.06), 0 8px 20px rgba(0,0,0,0.08)",
                  transition:
                    "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
                  transform:
                    hoveredCard === p.id ? "translateY(-2px)" : "translateY(0)",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  cursor: "pointer",
                }}
                onMouseEnter={() => setHoveredCard(p.id)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => handleCardClick(p)}
              >
                {/* Image */}
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3/2",
                    width: "100%",
                    background: "#E8E0D8",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={p.img}
                    alt={p.alt}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.7s cubic-bezier(0.4,0,0.2,1)",
                      transform:
                        hoveredImg === p.id ? "scale(1.06)" : "scale(1)",
                    }}
                    onMouseEnter={() => setHoveredImg(p.id)}
                    onMouseLeave={() => setHoveredImg(null)}
                  />
                  {/* Origin Badge */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16px",
                      left: "16px",
                      background: "#6B8E6F",
                      color: "#FFFFFF",
                      padding: "4px 12px",
                      borderRadius: "9999px",
                      fontSize: "12px",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
                    }}
                  >
                    {p.origin}
                  </div>
                </div>

                {/* Card Body */}
                <div
                  style={{
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    flexGrow: 1,
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <h2
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "22px",
                      fontWeight: 600,
                      color: "#1C1B1A",
                      marginBottom: "8px",
                      cursor: "pointer",
                    }}
                    onClick={() => handleCardClick(p)}
                  >
                    {p.name}
                  </h2>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "15px",
                      color: "#6B6460",
                      lineHeight: 1.6,
                      marginBottom: "24px",
                      flexGrow: 1,
                    }}
                  >
                    {p.description}
                  </p>

                  {/* Flavor Tags */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      marginBottom: "24px",
                      color: "#3D2B1F",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <span
                        className="material-symbols-outlined"
                        style={{
                          fontSize: "20px",
                          fontVariationSettings: "'wght' 300",
                        }}
                      >
                        {p.flavor1Icon}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "12px",
                          fontWeight: 500,
                        }}
                      >
                        {p.flavor1Label}
                      </span>
                    </div>
                    <div
                      style={{
                        width: "4px",
                        height: "4px",
                        borderRadius: "50%",
                        background: "#E3DDD8",
                      }}
                    />
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <span
                        className="material-symbols-outlined"
                        style={{
                          fontSize: "20px",
                          fontVariationSettings: "'wght' 300",
                        }}
                      >
                        {p.flavor2Icon}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "12px",
                          fontWeight: 500,
                        }}
                      >
                        {p.flavor2Label}
                      </span>
                    </div>
                  </div>

                  {/* Price + CTA */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginTop: "auto",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "24px",
                        fontWeight: 600,
                        color: "#3D2B1F",
                      }}
                    >
                      ₹{p.price}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(p);
                      }}
                      className="btn-lift"
                      style={{
                        padding: "8px 24px",
                        borderRadius: "8px",
                        border: "1px solid #3D2B1F",
                        background: addedStates[p.id] ? "#3D2B1F" : "transparent",
                        color: addedStates[p.id] ? "#FAF7F4" : "#3D2B1F",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "14px",
                        fontWeight: 500,
                        cursor: "pointer",
                        transition:
                          "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                        transform: "scale(1)",
                      }}
                      onMouseEnter={(e) => {
                        if (!addedStates[p.id]) {
                          (e.currentTarget as HTMLElement).style.background = "#3D2B1F";
                          (e.currentTarget as HTMLElement).style.color = "#FAF7F4";
                          (e.currentTarget as HTMLElement).style.transform = "scale(1.02)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!addedStates[p.id]) {
                          (e.currentTarget as HTMLElement).style.background = "transparent";
                          (e.currentTarget as HTMLElement).style.color = "#3D2B1F";
                          (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                        }
                      }}
                      onMouseDown={(e) => {
                        (e.currentTarget as HTMLElement).style.transform = "scale(0.98)";
                      }}
                      onMouseUp={(e) => {
                        (e.currentTarget as HTMLElement).style.transform = "scale(1.02)";
                      }}
                    >
                      {addedStates[p.id] ? "Added ✓" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer
        style={{
          background: "#F0EBE5",
          width: "100%",
          paddingTop: "64px",
          paddingBottom: "32px",
          borderTop: "1px solid #E3DDD8",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "32px",
            padding: "0 48px",
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: "span 1" }}>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "#3D2B1F",
                marginBottom: "16px",
              }}
            >
              Brew Bean
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "15px",
                color: "#6B6460",
                lineHeight: 1.6,
              }}
            >
              Crafted for the intentional palate.
            </p>
          </div>

          {/* Links */}
          <div>
            {[
              { label: "Shipping", path: "/" },
              { label: "FAQs", path: "/" },
              { label: "Contact", path: "/" },
              { label: "Privacy Policy", path: "/" },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => router.push(link.path)}
                style={{
                  display: "block",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "#6B6460",
                  marginBottom: "12px",
                  padding: 0,
                  textAlign: "left",
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#3D2B1F";
                  (e.currentTarget as HTMLElement).style.textDecoration = "underline";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#6B6460";
                  (e.currentTarget as HTMLElement).style.textDecoration = "none";
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            maxWidth: "1280px",
            margin: "64px auto 0",
            padding: "32px 48px 0",
            borderTop: "1px solid rgba(227,221,216,0.3)",
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              color: "#6B6460",
            }}
          >
            © 2024 Brew Bean Roasters. Crafted for the intentional palate.
          </p>
        </div>
      </footer>
    </div>
  );
}