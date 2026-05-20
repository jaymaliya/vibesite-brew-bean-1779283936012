"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [badgeAnimate, setBadgeAnimate] = useState(false);
  const prevTotalRef = useRef(totalItems);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (prevTotalRef.current !== totalItems && totalItems > 0) {
      setBadgeAnimate(true);
      const t = setTimeout(() => setBadgeAnimate(false), 350);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(t);
    }
    prevTotalRef.current = totalItems;
  }, [totalItems]);

  const navLinks: { label: string; path: string }[] = [
    { label: "Shop", path: "/shop" },
    { label: "Our Story", path: "/story" },
    { label: "Brewing Guide", path: "/brewing-guide" },
  ];

  const linkStyle: React.CSSProperties = {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "0.875rem",
    fontWeight: 500,
    letterSpacing: "0.04em",
    color: "#4e453b",
    fontFamily: "'Merriweather', Georgia, serif",
    padding: "0.25rem 0",
    transition: "color 0.2s ease, opacity 0.2s ease",
  };

  const mobileLinkStyle: React.CSSProperties = {
    ...linkStyle,
    fontSize: "1rem",
    padding: "0.75rem 1.5rem",
    width: "100%",
    textAlign: "left",
    display: "block",
    borderBottom: "1px solid rgba(112, 87, 49, 0.08)",
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: "rgba(255, 248, 244, 0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(112, 87, 49, 0.10)",
        boxShadow: scrolled
          ? "0 2px 12px rgba(0,0,0,0.08), 0 4px 24px rgba(0,0,0,0.06)"
          : "none",
        transition: "box-shadow 0.3s ease",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: "4rem",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => router.push("/")}
          aria-label="Brew Bean — go to homepage"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "1.375rem",
            fontWeight: 700,
            color: "#705731",
            letterSpacing: "-0.01em",
            lineHeight: 1,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.opacity = "0.82";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.opacity = "1";
          }}
        >
          Brew Bean
        </button>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex"
          style={{ display: "none", alignItems: "center", gap: "2.5rem" }}
        >
          <button
            onClick={() => router.push("/shop")}
            style={linkStyle}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#705731";
              (e.currentTarget as HTMLButtonElement).style.opacity = "0.85";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#4e453b";
              (e.currentTarget as HTMLButtonElement).style.opacity = "1";
            }}
          >
            Shop
          </button>
          <button
            onClick={() => router.push("/story")}
            style={linkStyle}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#705731";
              (e.currentTarget as HTMLButtonElement).style.opacity = "0.85";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#4e453b";
              (e.currentTarget as HTMLButtonElement).style.opacity = "1";
            }}
          >
            Our Story
          </button>
          <button
            onClick={() => router.push("/brewing-guide")}
            style={linkStyle}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#705731";
              (e.currentTarget as HTMLButtonElement).style.opacity = "0.85";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#4e453b";
              (e.currentTarget as HTMLButtonElement).style.opacity = "1";
            }}
          >
            Brewing Guide
          </button>
        </nav>

        {/* Desktop icon controls hidden on mobile — use Tailwind class approach */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          {/* Search */}
          <button
            aria-label="Search products"
            onClick={() => router.push("/search")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#705731",
              padding: "0.375rem",
              borderRadius: "0.25rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "opacity 0.2s ease, transform 0.15s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "0.7";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "1";
            }}
            onMouseDown={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(0.95)";
            }}
            onMouseUp={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1)";
            }}
            className="hidden md:flex"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          {/* Account */}
          <button
            aria-label="My account"
            onClick={() => router.push("/account")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#705731",
              padding: "0.375rem",
              borderRadius: "0.25rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "opacity 0.2s ease, transform 0.15s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "0.7";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "1";
            }}
            onMouseDown={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(0.95)";
            }}
            onMouseUp={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1)";
            }}
            className="hidden md:flex"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>

          {/* Cart */}
          <button
            aria-label={`Shopping cart, ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
            onClick={() => router.push("/cart")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#705731",
              padding: "0.375rem",
              borderRadius: "0.25rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              transition: "opacity 0.2s ease, transform 0.15s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "0.7";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "1";
            }}
            onMouseDown={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(0.95)";
            }}
            onMouseUp={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1)";
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {totalItems > 0 && (
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-2px",
                  right: "-2px",
                  backgroundColor: "#c0392b",
                  color: "#ffffff",
                  borderRadius: "9999px",
                  minWidth: "18px",
                  height: "18px",
                  fontSize: "0.625rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 3px",
                  fontFamily: "'Merriweather', Georgia, serif",
                  transform: badgeAnimate ? "scale(1.35)" : "scale(1)",
                  transition:
                    "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
                }}
              >
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </button>

          {/* Hamburger — mobile only */}
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#705731",
              padding: "0.375rem",
              borderRadius: "0.25rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "5px",
              width: "36px",
              height: "36px",
              transition: "opacity 0.2s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "0.7";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "1";
            }}
            className="md:hidden"
          >
            <span
              style={{
                display: "block",
                width: "20px",
                height: "2px",
                backgroundColor: "#705731",
                borderRadius: "2px",
                transform: menuOpen
                  ? "translateY(7px) rotate(45deg)"
                  : "none",
                transition:
                  "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
            />
            <span
              style={{
                display: "block",
                width: "20px",
                height: "2px",
                backgroundColor: "#705731",
                borderRadius: "2px",
                opacity: menuOpen ? 0 : 1,
                transition:
                  "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
            />
            <span
              style={{
                display: "block",
                width: "20px",
                height: "2px",
                backgroundColor: "#705731",
                borderRadius: "2px",
                transform: menuOpen
                  ? "translateY(-7px) rotate(-45deg)"
                  : "none",
                transition:
                  "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
            />
          </button>
        </div>
      </div>

      {/* Desktop Nav — rendered as proper flex container */}
      <div
        className="hidden md:block"
        style={{ display: "none" }}
        aria-hidden="true"
      >
        {/* intentionally empty — desktop nav is inline above */}
      </div>

      {/* Mobile Menu */}
      <div
        role="navigation"
        aria-label="Mobile navigation"
        style={{
          overflow: "hidden",
          maxHeight: menuOpen ? "400px" : "0px",
          transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)",
          backgroundColor: "rgba(255, 248, 244, 0.98)",
          borderTop: menuOpen ? "1px solid rgba(112, 87, 49, 0.10)" : "none",
        }}
      >
        <div style={{ padding: "0.5rem 0 1rem" }}>
          <button
            onClick={() => {
              router.push("/shop");
              setMenuOpen(false);
            }}
            style={mobileLinkStyle}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#705731";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "rgba(112, 87, 49, 0.04)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#4e453b";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "transparent";
            }}
          >
            Shop
          </button>
          <button
            onClick={() => {
              router.push("/story");
              setMenuOpen(false);
            }}
            style={mobileLinkStyle}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#705731";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "rgba(112, 87, 49, 0.04)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#4e453b";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "transparent";
            }}
          >
            Our Story
          </button>
          <button
            onClick={() => {
              router.push("/brewing-guide");
              setMenuOpen(false);
            }}
            style={mobileLinkStyle}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#705731";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "rgba(112, 87, 49, 0.04)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#4e453b";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "transparent";
            }}
          >
            Brewing Guide
          </button>
          <button
            onClick={() => {
              router.push("/account");
              setMenuOpen(false);
            }}
            style={{ ...mobileLinkStyle, borderBottom: "none" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#705731";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "rgba(112, 87, 49, 0.04)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#4e453b";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "transparent";
            }}
          >
            My Account
          </button>
        </div>
      </div>
    </header>
  );
}