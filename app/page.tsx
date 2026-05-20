"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../components/CartContext";
import { useState, useEffect, useRef, Suspense } from "react";

export default function Home() {
  const router = useRouter();
  const { addItem } = useCart();

  const [navHovered, setNavHovered] = useState<string | null>(null);
  const [shopHovered, setShopHovered] = useState(false);
  const [storyHovered, setStoryHovered] = useState(false);
  const [brewHovered, setBrewHovered] = useState(false);
  const [searchHovered, setSearchHovered] = useState(false);
  const [personHovered, setPersonHovered] = useState(false);
  const [bagHovered, setBagHovered] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [imgHovered, setImgHovered] = useState(false);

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

  return (
    <div
      className="page-enter"
      style={{
        background: "#faf7f4",
        color: "#1c1b1a",
        fontFamily: "'Georgia', serif",
        overflowX: "hidden",
        minHeight: "100vh",
      }}
    >
      {/* Inline global styles for reveal animations and helpers */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          .is-hidden { opacity: 0; transform: translateY(28px); transition: opacity 0.7s cubic-bezier(0.4,0,0.2,1), transform 0.7s cubic-bezier(0.4,0,0.2,1); }
          .visible { opacity: 1 !important; transform: translateY(0) !important; }
          .page-enter { animation: pageFadeIn 0.6s ease both; }
          @keyframes pageFadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
          .btn-lift { transition: transform 0.18s cubic-bezier(0.4,0,0.2,1), box-shadow 0.18s cubic-bezier(0.4,0,0.2,1); }
          .btn-lift:hover { transform: translateY(-2px) scale(1.03); box-shadow: 0 8px 24px rgba(0,0,0,0.13); }
          .btn-lift:active { transform: scale(0.97); }
          .card-hover { transition: transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1); }
          .card-hover:hover { transform: translateY(-4px); box-shadow: 0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.07); }
          .hide-scrollbar::-webkit-scrollbar { display: none; }
          .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `,
        }}
      />

      {/* ── TopNavBar ── */}
      <nav
        style={{
          background: "rgba(250, 247, 244, 0.92)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          boxShadow: "0 1px 0 rgba(0,0,0,0.06)",
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 50,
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
              fontFamily: "'Georgia', serif",
              fontSize: "22px",
              fontWeight: 700,
              color: "#7c4a1e",
              letterSpacing: "-0.02em",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Brew Bean
          </button>

          {/* Nav Links */}
          <div
            style={{
              display: "flex",
              gap: "32px",
              alignItems: "center",
            }}
            className="hidden md:flex"
          >
            {[
              { label: "Shop", path: "/shop" },
              { label: "Story", path: "/story" },
              { label: "Brewing Guide", path: "/brewing-guide" },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => router.push(item.path)}
                onMouseEnter={() => setNavHovered(item.label)}
                onMouseLeave={() => setNavHovered(null)}
                style={{
                  fontFamily: "'Helvetica Neue', Arial, sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
                  color:
                    navHovered === item.label ? "#7c4a1e" : "#6b6560",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  transition: "color 0.25s ease, opacity 0.25s ease",
                  opacity: navHovered === item.label ? 0.85 : 1,
                  padding: 0,
                  letterSpacing: "0.01em",
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Icons */}
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            {[
              {
                icon: "search",
                label: "search",
                hovered: searchHovered,
                setHovered: setSearchHovered,
                action: () => router.push("/shop"),
              },
              {
                icon: "person",
                label: "person",
                hovered: personHovered,
                setHovered: setPersonHovered,
                action: () => router.push("/account"),
              },
              {
                icon: "shopping_bag",
                label: "shopping_bag",
                hovered: bagHovered,
                setHovered: setBagHovered,
                action: () => router.push("/checkout"),
              },
            ].map((btn) => (
              <button
                key={btn.label}
                aria-label={btn.label}
                onClick={btn.action}
                onMouseEnter={() => btn.setHovered(true)}
                onMouseLeave={() => btn.setHovered(false)}
                style={{
                  color: "#7c4a1e",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px",
                  opacity: btn.hovered ? 0.7 : 1,
                  transition: "opacity 0.25s ease, transform 0.15s ease",
                  transform: btn.hovered ? "scale(0.95)" : "scale(1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "22px" }}
                >
                  {btn.icon}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Mobile nav */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            alignItems: "center",
            padding: "8px 24px 12px",
            borderTop: "1px solid rgba(0,0,0,0.06)",
          }}
          className="flex md:hidden"
        >
          {[
            { label: "Shop", path: "/shop" },
            { label: "Story", path: "/story" },
            { label: "Brewing Guide", path: "/brewing-guide" },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => router.push(item.path)}
              style={{
                fontFamily: "'Helvetica Neue', Arial, sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                color: "#6b6560",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Trust Strip ── */}
      <div
        style={{
          background: "#7c4a1e",
          color: "#fff8f4",
          textAlign: "center",
          padding: "10px 24px",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          fontSize: "12px",
          letterSpacing: "0.08em",
          fontWeight: 500,
          position: "relative",
          zIndex: 40,
          marginTop: "64px",
        }}
      >
        ★★★★★ 4.8 &nbsp;|&nbsp; 10,000+ customers &nbsp;|&nbsp; Free Shipping
        &nbsp;|&nbsp; Made in India
      </div>

      {/* ── Hero Section ── */}
      <section
        className="reveal"
        style={{
          position: "relative",
          height: "100vh",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "80px",
          marginTop: "-44px",
        }}
      >
        {/* Background image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
          }}
        >
          <img
            alt="Hero Background"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCl0JK3vIgzjggPVkcyQCzVgodZGgWl0_NNmp1gbwfPYHQNXC_XGlZfzisVNQpjdjeLDJnkTK1HIVgCg9JUlo6PjrUPwBSW3zH-QuAeBgb3iCMnVEhWSJka9t328q1NinnMpvLhxGZUU-eSA1An6HBENZtbtGWcOA1LiEQ6i-5Wb9qUUYsjv_d6xKyyZ0XtSJ5_YW_UYtj4ZZi18k3xmhck2RaS2Il9yDaCMp-vJZzRJty-pDF1FMWZXiFQObr2uSruEUXL8YhwNrw"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
          {/* Overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(44, 24, 16, 0.20)",
            }}
          />
        </div>

        {/* Hero Content */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "0 24px",
            maxWidth: "768px",
          }}
        >
          {/* Desktop headline */}
          <h1
            className="hidden md:block"
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "clamp(48px, 7vw, 80px)",
              fontWeight: 700,
              color: "#fdfaf8",
              marginBottom: "20px",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              textShadow: "0 2px 20px rgba(44,24,16,0.25)",
            }}
          >
            Experience Brew Bean
          </h1>
          {/* Mobile headline */}
          <h1
            className="block md:hidden"
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "40px",
              fontWeight: 700,
              color: "#fdfaf8",
              marginBottom: "20px",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              textShadow: "0 2px 16px rgba(44,24,16,0.3)",
            }}
          >
            Experience Brew Bean
          </h1>

          <p
            style={{
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontSize: "18px",
              fontWeight: 400,
              color: "rgba(253,250,248,0.88)",
              marginBottom: "36px",
              letterSpacing: "0.01em",
              textShadow: "0 1px 8px rgba(44,24,16,0.2)",
            }}
          >
            Rooted in Earth, Elevated in Taste
          </p>

          <button
            className="btn-lift"
            onClick={() => router.push("/shop")}
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
            style={{
              background: ctaHovered ? "#a0622a" : "#8b5523",
              color: "#fff8f4",
              padding: "16px 32px",
              borderRadius: "9999px",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontSize: "15px",
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
              marginBottom: "20px",
              letterSpacing: "0.03em",
              transition:
                "background 0.25s ease, transform 0.18s cubic-bezier(0.4,0,0.2,1), box-shadow 0.18s cubic-bezier(0.4,0,0.2,1)",
            }}
          >
            Shop Our Coffee
          </button>

          <p
            style={{
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontSize: "12px",
              fontWeight: 500,
              color: "rgba(250,247,244,0.75)",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginTop: "32px",
            }}
          >
            Artisanally Made in India
          </p>
        </div>
      </section>

      {/* ── Story Section ── */}
      <section
        className="reveal"
        style={{
          padding: "96px 48px",
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "80px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Image */}
          <div
            style={{
              flex: "0 0 45%",
              minWidth: "280px",
              overflow: "hidden",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06), 0 8px 20px rgba(0,0,0,0.08)",
            }}
          >
            <img
              alt="Our Story"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLpC52wwEEBO8gum8L-AN8OGDsRzALu0KA1qi6X5AmdZbs2BoRucSVM8wXiaLTnEBAGFKR4muGmKsm6DAkKRUZ3QPoO2bUmzJf0V0doXodoFxlhPQ2XKoDBtNQZVhegWwEAnA2rHXV9MwmjLcB7VJKJBfe2oR0_c5uEAku53MoZUPS0x8VCSGB2DLYTgjHPTNHrUglrrNOW5LUhPL1D2eEPlJwWaQrKHjxmRVJSqaM9bhR-dU6wuAT2nDAyCyARlvVhHCs1WS8ngg"
              onMouseEnter={() => setImgHovered(true)}
              onMouseLeave={() => setImgHovered(false)}
              style={{
                width: "100%",
                height: "600px",
                objectFit: "cover",
                display: "block",
                transform: imgHovered ? "scale(1.05)" : "scale(1)",
                transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
              }}
            />
          </div>

          {/* Text */}
          <div
            style={{
              flex: "1 1 0%",
              minWidth: "280px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            {/* Desktop heading */}
            <h2
              className="hidden md:block"
              style={{
                fontFamily: "'Georgia', serif",
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 700,
                color: "#1c1b1a",
                marginBottom: "24px",
                lineHeight: 1.15,
                letterSpacing: "-0.015em",
              }}
            >
              Our Story
            </h2>
            {/* Mobile heading */}
            <h2
              className="block md:hidden"
              style={{
                fontFamily: "'Georgia', serif",
                fontSize: "30px",
                fontWeight: 700,
                color: "#1c1b1a",
                marginBottom: "24px",
                lineHeight: 1.2,
                letterSpacing: "-0.01em",
              }}
            >
              Our Story
            </h2>

            <div
              style={{
                fontFamily: "'Helvetica Neue', Arial, sans-serif",
                fontSize: "16px",
                lineHeight: 1.75,
                color: "#6b6560",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              <p>
                From the misty hills of Coorg to your cup, our journey is
                defined by a relentless pursuit of the perfect roast. We believe
                that coffee is more than a beverage; it's a narrative of origin,
                terroir, and the hands that nurtured it.
              </p>
              <p>
                Every bean is meticulously sourced from sustainable estates,
                ensuring that our craft honors both the environment and the rich
                heritage of Indian coffee farming. We don't just roast coffee;
                we curate experiences for the intentional palate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        style={{
          background: "#f0ebe5",
          width: "100%",
          paddingTop: "80px",
          paddingBottom: "40px",
          borderTop: "1px solid rgba(0,0,0,0.08)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "32px",
            padding: "0 48px",
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: "span 1" }}>
            <h3
              style={{
                fontFamily: "'Georgia', serif",
                fontSize: "20px",
                fontWeight: 700,
                color: "#7c4a1e",
                marginBottom: "16px",
                letterSpacing: "-0.01em",
              }}
            >
              Brew Bean
            </h3>
            <p
              style={{
                fontFamily: "'Helvetica Neue', Arial, sans-serif",
                fontSize: "14px",
                color: "#6b6560",
                lineHeight: 1.65,
              }}
            >
              © 2024 Brew Bean Roasters.
              <br />
              Crafted for the intentional palate.
            </p>
          </div>

          {/* Empty spacer col */}
          <div style={{ gridColumn: "span 1" }} />

          {/* Links */}
          <div
            style={{
              gridColumn: "span 2",
              display: "flex",
              flexDirection: "row",
              gap: "64px",
              justifyContent: "flex-end",
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { label: "Shipping", path: "/shipping" },
                { label: "FAQs", path: "/faqs" },
              ].map((link) => (
                <button
                  key={link.label}
                  onClick={() => router.push(link.path)}
                  style={{
                    fontFamily: "'Helvetica Neue', Arial, sans-serif",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#6b6560",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    textAlign: "left",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#7c4a1e")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#6b6560")
                  }
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { label: "Contact", path: "/contact" },
                { label: "Privacy Policy", path: "/privacy" },
              ].map((link) => (
                <button
                  key={link.label}
                  onClick={() => router.push(link.path)}
                  style={{
                    fontFamily: "'Helvetica Neue', Arial, sans-serif",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#6b6560",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    textAlign: "left",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#7c4a1e")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#6b6560")
                  }
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}