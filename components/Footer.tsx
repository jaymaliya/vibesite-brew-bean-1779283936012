"use client";

import React, { useState } from "react";

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const currentYear = new Date().getFullYear();

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  }

  const socialLinks = [
    {
      label: "Follow Brew Bean on Instagram",
      href: "https://instagram.com",
      icon: <InstagramIcon />,
    },
    {
      label: "Follow Brew Bean on Twitter",
      href: "https://twitter.com",
      icon: <TwitterIcon />,
    },
    {
      label: "Chat with Brew Bean on WhatsApp",
      href: "https://wa.me/",
      icon: <WhatsAppIcon />,
    },
  ];

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Our Story", href: "/story" },
    { label: "Brewing Guide", href: "/brewing-guide" },
  ];

  const supportLinks = [
    { label: "Shipping & Delivery", href: "/shipping" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
  ];

  const footerLinkStyle: React.CSSProperties = {
    fontFamily: "'Merriweather', Georgia, serif",
    fontSize: "0.875rem",
    color: "#4e453b",
    textDecoration: "none",
    lineHeight: "1.6",
    transition: "color 0.2s ease",
    display: "inline-block",
  };

  return (
    <footer
      style={{
        backgroundColor: "#f5ede4",
        borderTop: "1px solid rgba(112, 87, 49, 0.15)",
        width: "100%",
      }}
    >
      {/* Main Footer Content */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "4rem 1.5rem 2.5rem",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(1, 1fr)",
            gap: "2.5rem",
          }}
          className="md:grid-cols-4"
        >
          {/* Brand Column */}
          <div
            style={{ gridColumn: "span 1" }}
            className="md:col-span-1"
          >
            <h3
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "1.375rem",
                fontWeight: 700,
                color: "#705731",
                marginBottom: "0.75rem",
                letterSpacing: "-0.01em",
              }}
            >
              Brew Bean
            </h3>
            <p
              style={{
                fontFamily: "'Merriweather', Georgia, serif",
                fontSize: "0.875rem",
                color: "#4e453b",
                lineHeight: "1.75",
                marginBottom: "1.25rem",
                maxWidth: "220px",
              }}
            >
              Premium hand-roasted coffee from the misty hills of Coorg,
              Karnataka. Crafted for the intentional palate.
            </p>

            {/* Social Icons */}
            <div
              role="list"
              aria-label="Social media links"
              style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}
            >
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="listitem"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    border: "1.5px solid rgba(112, 87, 49, 0.3)",
                    color: "#705731",
                    transition:
                      "color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, transform 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.backgroundColor = "#705731";
                    el.style.color = "#fff8f4";
                    el.style.borderColor = "#705731";
                    el.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.backgroundColor = "transparent";
                    el.style.color = "#705731";
                    el.style.borderColor = "rgba(112, 87, 49, 0.3)";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Spacer — hidden on mobile */}
          <div className="hidden md:block" style={{ display: "none" }} />

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "1rem",
                fontWeight: 600,
                color: "#1e1b18",
                marginBottom: "1rem",
                letterSpacing: "0.01em",
              }}
            >
              Explore
            </h4>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "0.6rem",
              }}
            >
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    style={footerLinkStyle}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color =
                        "#705731";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color =
                        "#4e453b";
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "1rem",
                fontWeight: 600,
                color: "#1e1b18",
                marginBottom: "1rem",
                letterSpacing: "0.01em",
              }}
            >
              Support
            </h4>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "0.6rem",
              }}
            >
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    style={footerLinkStyle}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color =
                        "#705731";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color =
                        "#4e453b";
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div
          style={{
            marginTop: "3rem",
            paddingTop: "2.5rem",
            borderTop: "1px solid rgba(112, 87, 49, 0.12)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.25rem",
              maxWidth: "480px",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "1.125rem",
                  fontWeight: 600,
                  color: "#1e1b18",
                  marginBottom: "0.375rem",
                }}
              >
                Join the Brew Bean Circle
              </p>
              <p
                style={{
                  fontFamily: "'Merriweather', Georgia, serif",
                  fontSize: "0.8125rem",
                  color: "#4e453b",
                  lineHeight: "1.6",
                }}
              >
                Seasonal harvests, roasting notes, and early access to new
                blends — delivered to your inbox.
              </p>
            </div>

            {subscribed ? (
              <div
                role="status"
                aria-live="polite"
                style={{
                  fontFamily: "'Merriweather', Georgia, serif",
                  fontSize: "0.875rem",
                  color: "#45664a",
                  fontWeight: 500,
                  padding: "0.875rem 1.25rem",
                  backgroundColor: "rgba(69, 102, 74, 0.08)",
                  border: "1px solid rgba(69, 102, 74, 0.2)",
                  borderRadius: "0.25rem",
                }}
              >
                Thank you for subscribing! Your first brewing tip is on its way.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                aria-label="Newsletter subscription"
                style={{
                  display: "flex",
                  gap: "0",
                  flexWrap: "wrap",
                  maxWidth: "100%",
                }}
              >
                <label
                  htmlFor="newsletter-email"
                  style={{
                    position: "absolute",
                    width: "1px",
                    height: "1px",
                    padding: 0,
                    margin: "-1px",
                    overflow: "hidden",
                    clip: "rect(0,0,0,0)",
                    whiteSpace: "nowrap",
                    borderWidth: 0,
                  }}
                >
                  Email address for newsletter
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setInputFocused(true)}
                  onBlur={() => setInputFocused(false)}
                  placeholder="your@email.com"
                  required
                  autoComplete="email"
                  style={{
                    flex: "1 1 200px",
                    minWidth: "0",
                    padding: "0.75rem 1rem",
                    fontFamily: "'Merriweather', Georgia, serif",
                    fontSize: "0.875rem",
                    color: "#1e1b18",
                    backgroundColor: "#fff8f4",
                    border: inputFocused
                      ? "1.5px solid #705731"
                      : "1.5px solid rgba(112, 87, 49, 0.25)",
                    borderRadius: "0.25rem 0 0 0.25rem",
                    outline: "none",
                    transition: "border-color 0.2s ease",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    padding: "0.75rem 1.375rem",
                    backgroundColor: "#705731",
                    color: "#fff8f4",
                    fontFamily: "'Merriweather', Georgia, serif",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    border: "1.5px solid #705731",
                    borderLeft: "none",
                    borderRadius: "0 0.25rem 0.25rem 0",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    letterSpacing: "0.02em",
                    transition:
                      "background-color 0.2s ease, transform 0.15s ease",
                    boxShadow:
                      "0 4px 16px rgba(0,0,0,0.08), 0 16px 40px rgba(0,0,0,0.12)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                      "#5c4426";
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "#5c4426";
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(1.02)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                      "#705731";
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "#705731";
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(1)";
                  }}
                  onMouseDown={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(0.98)";
                  }}
                  onMouseUp={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(1.02)";
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline =
                      "2px solid #705731";
                    (e.currentTarget as HTMLButtonElement).style.outlineOffset =
                      "2px";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline =
                      "none";
                  }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Trust Signals Bar */}
        <div
          style={{
            marginTop: "2.5rem",
            paddingTop: "1.75rem",
            borderTop: "1px solid rgba(112, 87, 49, 0.10)",
            display: "flex",
            flexWrap: "wrap",
            gap: "1.5rem",
            justifyContent: "center",
          }}
        >
          {[
            "Hand-Roasted in Small Batches",
            "Sourced from Coorg, Karnataka",
            "Ships Across India via Razorpay Checkout",
            "100% Arabica Beans",
          ].map((trust) => (
            <span
              key={trust}
              style={{
                fontFamily: "'Merriweather', Georgia, serif",
                fontSize: "0.6875rem",
                color: "#4e453b",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                fontWeight: 500,
                opacity: 0.75,
              }}
            >
              {trust}
            </span>
          ))}
        </div>

        {/* Copyright */}
        <div
          style={{
            marginTop: "1.75rem",
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'Merriweather', Georgia, serif",
              fontSize: "0.8125rem",
              color: "#4e453b",
              opacity: 0.7,
              lineHeight: "1.5",
            }}
          >
            &copy; {currentYear} Brew Bean Roasters. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: "'Merriweather', Georgia, serif",
              fontSize: "0.8125rem",
              color: "#4e453b",
              opacity: 0.6,
            }}
          >
            Made with care in India
          </p>
        </div>
      </div>
    </footer>
  );
}