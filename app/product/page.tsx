"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ProductContent() {
  const router = useRouter();
  const { addItem, totalItems } = useCart();
  const searchParams = useSearchParams();
  const paramImg = searchParams.get('img') ? decodeURIComponent(searchParams.get('img')!) : null;
  const paramName = searchParams.get('name') ? decodeURIComponent(searchParams.get('name')!) : null;
  const paramPrice = searchParams.get('price') ? Number(searchParams.get('price')) : null;

  const displayImg = paramImg ?? "https://lh3.googleusercontent.com/aida-public/AB6AXuCf0byAO7ns1S5sBSGsh0UvWKYJSao2oAGlmP9Q1r-MOW70fRHhsvZdmCUCFxmMZWc0vGGfO_KQZyaeyllyX5Ii5WaiCMFqoPOI2WrbL9j89Dn8UxoYhzLFMB-cv6Ug8lM9YBf_Rw2p3kCU5lkOM3ovjpAGxiOYxTUSmGe40ZC2vSAlgSd8ZyYcwhcf9SVMCC-dcvqUhaMVfBSL_yRERszspdR_6DdveulZM7xyVwfxmYfDAIY9UQWK2Syw-CuLl3n4KAZNpITuoIk";
  const displayName = paramName ?? "Brew Bean Hand-Roasted Single Origin Coffee";
  const displayPrice = paramPrice ?? 1299;

  const [grind, setGrind] = useState("Whole Bean");
  const [quantityOption, setQuantityOption] = useState("250g");
  const [amount, setAmount] = useState(1);
  const [cartAdded, setCartAdded] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [accordionOpen, setAccordionOpen] = useState<{ [key: string]: boolean }>({ desc: true, roasting: false, brewing: false });

  const img2 = "https://lh3.googleusercontent.com/aida-public/AB6AXuCRJkqBhVsKqFw1nI3Vw7LKRyLogFamQaqXyyPVG9vt4rstYht_FahOJfl5O0pK1hgRVDC-oCkTNOWZYifPGlsYn9zgJZk15-l2Ah-nSCnbbspqspKE9IjSFOzrLXjz1fc22L5I75Arze5NHEBzmFSvZQMuLWiJFZht11cEjZ1FXR52_6rwpGp3xan_qla7Dg5IeXUa9EejmZ5GTfeHqeWmBdzxEplbtvlUurVcnjXet0cxhlB6scZJsuR7htEWgGAw_BVU0Wx8Vdw";
  const img3 = "https://lh3.googleusercontent.com/aida-public/AB6AXuB4LfJyyhPr6z-Dwtr0qD95YQJIzdCoQtH9WqgmFXcahkd2SeIhRzx9qcYg3A1IS_VqNg6LIku_4-vU-8rRNHhB6ztrJJHP_mgJ8FXbXFc1X2gH__VhAkKDkl-Z6AA-tX2gtZ4l8yy6nrsrwOirkJ8ItExwrZgSwCCCct5pFdjX2WbTy5YIH6xvq1GAzBG18dfZ1X0N--TUUpe4TwC1j518Pam4NzHOxrs-bTnfOzgGD1B_n5IDp9UaPiaYPwgCc3mtRra9RGC47rw";

  const showThumbnails = !paramImg;

  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    document.body.appendChild(s);
    return () => { if (document.body.contains(s)) document.body.removeChild(s); };
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    els.forEach(el => el.classList.add('is-hidden'));
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.remove('is-hidden');
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleAddToCart = () => {
    addItem({
      id: "product-1",
      name: displayName,
      price: displayPrice,
      quantity: amount,
      image: displayImg,
    });
    setCartAdded(true);
    setTimeout(() => setCartAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addItem({
      id: "product-1",
      name: displayName,
      price: displayPrice,
      quantity: amount,
      image: displayImg,
    });
    router.push('/checkout');
  };

  const toggleAccordion = (key: string) => {
    setAccordionOpen(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div style={{ background: "#FAFAF8", color: "#1C1B19", minHeight: "100vh", display: "flex", flexDirection: "column", fontFamily: "sans-serif" }}>
      <style>{`
        .is-hidden { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.4,0,0.2,1); }
        .visible { opacity: 1; transform: translateY(0); }
        .btn-lift:hover { transform: scale(1.02); box-shadow: 0 4px 16px rgba(0,0,0,0.18); }
        .btn-lift:active { transform: scale(0.98); }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 8px 32px rgba(0,0,0,0.13); }
        .img-zoom:hover img { transform: scale(1.05); }
        .thumb-hover:hover { transform: translateY(-2px); box-shadow: 0 4px 16px rgba(0,0,0,0.12), 0 16px 40px rgba(0,0,0,0.12); }
        .material-symbols-outlined { font-family: 'Material Symbols Outlined'; font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; font-size: 24px; line-height: 1; display: inline-block; }
        .fill-icon { font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        @media (max-width: 768px) { .sticky-bar { display: flex !important; } }
      `}</style>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />

      {/* TOP NAV */}
      <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 50, background: "rgba(250,250,248,0.92)", backdropFilter: "blur(12px)", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div
            style={{ fontWeight: 700, fontSize: 22, color: "#8B6914", letterSpacing: "-0.5px", cursor: "pointer" }}
            onClick={() => router.push('/')}
          >
            Brew Bean
          </div>
          <div style={{ display: "none", gap: 32 }} className="md-nav">
            <style>{`.md-nav { display: none; } @media(min-width:768px){ .md-nav { display: flex !important; } }`}</style>
            <span
              style={{ color: "#8B6914", borderBottom: "2px solid #8B6914", paddingBottom: 4, fontWeight: 500, fontSize: 14, cursor: "pointer" }}
              onClick={() => router.push('/shop')}
            >Shop</span>
            <span
              style={{ color: "#4A4541", fontWeight: 500, fontSize: 14, cursor: "pointer" }}
              onClick={() => router.push('/')}
            >Story</span>
            <span
              style={{ color: "#4A4541", fontWeight: 500, fontSize: 14, cursor: "pointer" }}
              onClick={() => router.push('/')}
            >Brewing Guide</span>
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <button aria-label="search" style={{ color: "#8B6914", background: "none", border: "none", cursor: "pointer", padding: 4 }} onClick={() => router.push('/shop')}>
              <span className="material-symbols-outlined">search</span>
            </button>
            <button aria-label="person" style={{ color: "#8B6914", background: "none", border: "none", cursor: "pointer", padding: 4 }} onClick={() => router.push('/')}>
              <span className="material-symbols-outlined">person</span>
            </button>
            <button aria-label="shopping_bag" style={{ color: "#8B6914", background: "none", border: "none", cursor: "pointer", padding: 4, position: "relative" }} onClick={() => setCartOpen(true)}>
              <span className="material-symbols-outlined">shopping_bag</span>
              {totalItems > 0 && (
                <span style={{ position: "absolute", top: 0, right: 0, background: "#2E7D32", color: "#fff", borderRadius: "50%", width: 16, height: 16, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>{totalItems}</span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* MAIN */}
      <main style={{ flexGrow: 1, maxWidth: 1280, margin: "0 auto", padding: "96px 32px 48px", width: "100%" }}>

        {/* PRODUCT MAIN SECTION */}
        <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: 32, marginBottom: 64 }}>

          {/* LEFT: Image Gallery 60% */}
          <div style={{ flex: "1 1 55%", minWidth: 280, display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              className="img-zoom"
              style={{ width: "100%", aspectRatio: "4/3", borderRadius: 12, overflow: "hidden", position: "relative", boxShadow: "0 2px 8px rgba(0,0,0,0.06),0 8px 20px rgba(0,0,0,0.08)", background: "#EDE8E0", transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), box-shadow 0.25s cubic-bezier(0.4,0,0.2,1)" }}
            >
              <div style={{ position: "absolute", top: 16, left: 16, background: "#8B6914", color: "#fff", padding: "4px 12px", borderRadius: 999, fontSize: 13, fontWeight: 500, zIndex: 10 }}>
                Ethiopia Yirgacheffe
              </div>
              <img
                alt="Main product image"
                src={displayImg}
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)" }}
              />
            </div>

            {showThumbnails && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div
                  className="thumb-hover"
                  style={{ width: "100%", aspectRatio: "4/3", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06),0 8px 20px rgba(0,0,0,0.08)", background: "#EDE8E0", cursor: "pointer", transition: "all 0.3s" }}
                >
                  <img alt="Thumbnail 1" src={img2} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div
                  className="thumb-hover"
                  style={{ width: "100%", aspectRatio: "4/3", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06),0 8px 20px rgba(0,0,0,0.08)", background: "#EDE8E0", cursor: "pointer", transition: "all 0.3s" }}
                >
                  <img alt="Thumbnail 2" src={img3} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Info Panel 40% */}
          <div style={{ flex: "1 1 35%", minWidth: 280, display: "flex", flexDirection: "column", gap: 24 }}>
            <div>
              <h1 style={{ fontWeight: 700, fontSize: 28, color: "#1C1B19", marginBottom: 8, lineHeight: 1.25 }}>
                {displayName}
              </h1>
              <div style={{ fontWeight: 700, fontSize: 24, color: "#2E7D32" }}>₹{displayPrice}</div>
              <p style={{ fontSize: 14, color: "#4A4541", marginTop: 8, lineHeight: 1.6 }}>
                Experience the bright, floral notes and delicate citrus finish of our meticulously sourced Ethiopian beans. Roasted to order for ultimate freshness.
              </p>
            </div>

            {/* Selectors */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <label htmlFor="grind" style={{ fontSize: 14, fontWeight: 500, color: "#1C1B19" }}>Grind Size</label>
                <select
                  id="grind"
                  value={grind}
                  onChange={e => setGrind(e.target.value)}
                  style={{ width: "100%", borderRadius: 8, border: "1px solid #E0D9D0", background: "#FFFFFF", color: "#1C1B19", padding: "12px 16px", fontSize: 14, outline: "none" }}
                >
                  <option>Whole Bean</option>
                  <option>Espresso (Fine)</option>
                  <option>Filter (Medium)</option>
                  <option>French Press (Coarse)</option>
                </select>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <label htmlFor="quantity" style={{ fontSize: 14, fontWeight: 500, color: "#1C1B19" }}>Quantity</label>
                <select
                  id="quantity"
                  value={quantityOption}
                  onChange={e => setQuantityOption(e.target.value)}
                  style={{ width: "100%", borderRadius: 8, border: "1px solid #E0D9D0", background: "#FFFFFF", color: "#1C1B19", padding: "12px 16px", fontSize: 14, outline: "none" }}
                >
                  <option>250g</option>
                  <option>500g (Save 10%)</option>
                  <option>1kg (Save 20%)</option>
                </select>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <label style={{ fontSize: 14, fontWeight: 500, color: "#1C1B19" }}>Amount</label>
                <div style={{ display: "flex", alignItems: "center", borderRadius: 8, border: "1px solid #E0D9D0", background: "#FFFFFF", width: "fit-content" }}>
                  <button
                    aria-label="Decrease quantity"
                    onClick={() => setAmount(a => Math.max(1, a - 1))}
                    style={{ padding: "8px 16px", color: "#4A4541", background: "none", border: "none", cursor: "pointer", fontSize: 20, transition: "color 0.2s" }}
                  >
                    <span className="material-symbols-outlined">remove</span>
                  </button>
                  <span style={{ padding: "8px 16px", fontWeight: 700, fontSize: 14, color: "#1C1B19" }}>{amount}</span>
                  <button
                    aria-label="Increase quantity"
                    onClick={() => setAmount(a => a + 1)}
                    style={{ padding: "8px 16px", color: "#4A4541", background: "none", border: "none", cursor: "pointer", fontSize: 20, transition: "color 0.2s" }}
                  >
                    <span className="material-symbols-outlined">add</span>
                  </button>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 8 }}>
              <button
                className="btn-lift"
                onClick={handleAddToCart}
                style={{ width: "100%", background: "#C9A55A", color: "#FFFFFF", borderRadius: 999, padding: "16px", fontSize: 14, fontWeight: 500, border: "none", cursor: "pointer", transition: "all 0.2s" }}
              >
                {cartAdded ? "Added to Cart ✓" : "Add to Cart"}
              </button>
              <button
                className="btn-lift"
                onClick={handleBuyNow}
                style={{ width: "100%", background: "#2E7D32", color: "#FFFFFF", borderRadius: 999, padding: "16px", fontSize: 14, fontWeight: 500, border: "none", cursor: "pointer", transition: "all 0.2s" }}
              >
                Buy Now
              </button>
            </div>

            {/* Flavor Profile Icons */}
            <div style={{ display: "flex", alignItems: "center", gap: 32, paddingTop: 16, borderTop: "1px solid #E0D9D0" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 32, color: "#8B6914" }}>local_florist</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: "#4A4541" }}>Floral</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 32, color: "#8B6914" }}>light_mode</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: "#4A4541" }}>Bright</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 32, color: "#8B6914" }}>water_drop</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: "#4A4541" }}>Juicy</span>
              </div>
            </div>
          </div>
        </div>

        {/* ACCORDION SECTION */}
        <div className="reveal" style={{ width: "100%", maxWidth: 768, margin: "0 auto 64px" }}>
          {/* Accordion 1 */}
          <div style={{ borderBottom: "1px solid #E0D9D0" }}>
            <button
              onClick={() => toggleAccordion("desc")}
              style={{ width: "100%", padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left", background: "none", border: "none", cursor: "pointer" }}
            >
              <span style={{ fontSize: 20, fontWeight: 600, color: "#1C1B19" }}>Description &amp; Tasting Notes</span>
              <span className="material-symbols-outlined" style={{ color: "#8B6914" }}>{accordionOpen.desc ? "remove" : "add"}</span>
            </button>
            {accordionOpen.desc && (
              <div style={{ paddingBottom: 24, fontSize: 14, color: "#4A4541", lineHeight: 1.7 }}>
                <p>Sourced from the lush highlands of Yirgacheffe, this heirloom varietal embodies the pristine clarity and complex floral characteristics the region is celebrated for. Our light roast profile carefully preserves delicate notes of jasmine, bergamot, and ripe peach, finishing with a crisp, tea-like body.</p>
              </div>
            )}
          </div>

          {/* Accordion 2 */}
          <div style={{ borderBottom: "1px solid #E0D9D0" }}>
            <button
              onClick={() => toggleAccordion("roasting")}
              style={{ width: "100%", padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left", background: "none", border: "none", cursor: "pointer" }}
            >
              <span style={{ fontSize: 20, fontWeight: 600, color: "#1C1B19" }}>Roasting Process</span>
              <span className="material-symbols-outlined" style={{ color: "#8B6914" }}>{accordionOpen.roasting ? "remove" : "add"}</span>
            </button>
            {accordionOpen.roasting && (
              <div style={{ paddingBottom: 24, fontSize: 14, color: "#4A4541", lineHeight: 1.7 }}>
                <p>We employ a delicate, fast-roasting technique on our vintage Probat roaster to highlight the bean's intrinsic brightness. Small batches ensure meticulous temperature control, resulting in a consistent, omni-roast suitable for both precision pour-overs and vibrant espresso extractions.</p>
              </div>
            )}
          </div>

          {/* Accordion 3 */}
          <div style={{ borderBottom: "1px solid #E0D9D0" }}>
            <button
              onClick={() => toggleAccordion("brewing")}
              style={{ width: "100%", padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left", background: "none", border: "none", cursor: "pointer" }}
            >
              <span style={{ fontSize: 20, fontWeight: 600, color: "#1C1B19" }}>Brewing Guide</span>
              <span className="material-symbols-outlined" style={{ color: "#8B6914" }}>{accordionOpen.brewing ? "remove" : "add"}</span>
            </button>
            {accordionOpen.brewing && (
              <div style={{ paddingBottom: 24, fontSize: 14, color: "#4A4541", lineHeight: 1.7 }}>
                <p><strong>V60 Pour Over:</strong><br />Dose: 15g<br />Water: 250g at 93°C<br />Time: 2:30 - 2:45<br />Bloom for 45 seconds with 45g of water for optimal extraction of floral aromatics.</p>
              </div>
            )}
          </div>
        </div>

        {/* REVIEWS SECTION */}
        <div className="reveal" style={{ marginBottom: 64 }}>
          <h2 style={{ fontWeight: 700, fontSize: 28, color: "#1C1B19", textAlign: "center", marginBottom: 40 }}>Community Impressions</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {/* Review Card 1 */}
            <div
              className="card-hover"
              style={{ background: "#FFFFFF", borderRadius: 12, padding: 32, boxShadow: "0 2px 8px rgba(0,0,0,0.06),0 8px 20px rgba(0,0,0,0.08)", transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), box-shadow 0.25s cubic-bezier(0.4,0,0.2,1)" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 16, color: "#8B6914" }}>
                <span className="material-symbols-outlined fill-icon">star</span>
                <span className="material-symbols-outlined fill-icon">star</span>
                <span className="material-symbols-outlined fill-icon">star</span>
                <span className="material-symbols-outlined fill-icon">star</span>
                <span className="material-symbols-outlined fill-icon">star</span>
              </div>
              <h3 style={{ fontWeight: 600, fontSize: 18, color: "#1C1B19", marginBottom: 8 }}>Exceptional Clarity</h3>
              <p style={{ fontSize: 14, color: "#4A4541", marginBottom: 16, lineHeight: 1.6 }}>"The jasmine notes are unmistakable. Brewed on a Chemex, it's incredibly clean and vibrant. One of the best single origins I've had this year."</p>
              <p style={{ fontSize: 13, fontWeight: 500, color: "#1C1B19" }}>- Sarah J.</p>
            </div>

            {/* Review Card 2 */}
            <div
              className="card-hover"
              style={{ background: "#FFFFFF", borderRadius: 12, padding: 32, boxShadow: "0 2px 8px rgba(0,0,0,0.06),0 8px 20px rgba(0,0,0,0.08)", transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), box-shadow 0.25s cubic-bezier(0.4,0,0.2,1)" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 16, color: "#8B6914" }}>
                <span className="material-symbols-outlined fill-icon">star</span>
                <span className="material-symbols-outlined fill-icon">star</span>
                <span className="material-symbols-outlined fill-icon">star</span>
                <span className="material-symbols-outlined fill-icon">star</span>
                <span className="material-symbols-outlined fill-icon">star_half</span>
              </div>
              <h3 style={{ fontWeight: 600, fontSize: 18, color: "#1C1B19", marginBottom: 8 }}>Bright &amp; Beautiful</h3>
              <p style={{ fontSize: 14, color: "#4A4541", marginBottom: 16, lineHeight: 1.6 }}>"Perfect light roast. The acidity is present but beautifully balanced by the peach-like sweetness. Makes my morning routine feel like a luxury."</p>
              <p style={{ fontSize: 13, fontWeight: 500, color: "#1C1B19" }}>- Mark D.</p>
            </div>

            {/* Review Card 3 (quality addition) */}
            <div
              className="card-hover"
              style={{ background: "#FFFFFF", borderRadius: 12, padding: 32, boxShadow: "0 2px 8px rgba(0,0,0,0.06),0 8px 20px rgba(0,0,0,0.08)", transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), box-shadow 0.25s cubic-bezier(0.4,0,0.2,1)" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 16, color: "#8B6914" }}>
                <span className="material-symbols-outlined fill-icon">star</span>
                <span className="material-symbols-outlined fill-icon">star</span>
                <span className="material-symbols-outlined fill-icon">star</span>
                <span className="material-symbols-outlined fill-icon">star</span>
                <span className="material-symbols-outlined fill-icon">star</span>
              </div>
              <h3 style={{ fontWeight: 600, fontSize: 18, color: "#1C1B19", marginBottom: 8 }}>Roasted to Perfection</h3>
              <p style={{ fontSize: 14, color: "#4A4541", marginBottom: 16, lineHeight: 1.6 }}>"You can taste the intentionality in every sip. The citrus finish is delightful, and the freshness is unmatched. Will keep reordering."</p>
              <p style={{ fontSize: 13, fontWeight: 500, color: "#1C1B19" }}>- Priya M.</p>
            </div>
          </div>
        </div>

      </main>

      {/* STICKY MOBILE CART BAR */}
      <div style={{ display: "none", position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 40, background: "#FAFAF8", borderTop: "1px solid #E0D9D0", padding: "12px 24px", alignItems: "center", justifyContent: "space-between", boxShadow: "0 -2px 12px rgba(0,0,0,0.08)" }} className="sticky-bar">
        <span style={{ fontWeight: 700, fontSize: 18, color: "#2E7D32" }}>₹{displayPrice}</span>
        <button
          className="btn-lift"
          onClick={handleAddToCart}
          style={{ background: "#C9A55A", color: "#fff", borderRadius: 999, padding: "12px 32px", fontSize: 14, fontWeight: 500, border: "none", cursor: "pointer" }}
        >
          {cartAdded ? "Added ✓" : "Add to Cart"}
        </button>
      </div>

      {/* SIDE CART DRAWER */}
      <div
        style={{
          position: "fixed", right: 0, top: 0, height: "100%", width: "100%", maxWidth: 448, zIndex: 100,
          background: "#FAFAF8", boxShadow: "-4px 0 24px rgba(0,0,0,0.12)",
          transform: cartOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease-in-out",
          display: "flex", flexDirection: "column", padding: 24
        }}
      >
        <button
          aria-label="Close cart"
          onClick={() => setCartOpen(false)}
          style={{ position: "absolute", top: 16, right: 16, color: "#4A4541", background: "none", border: "none", cursor: "pointer", padding: 8 }}
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <div style={{ marginBottom: 32, marginTop: 32 }}>
          <h2 style={{ fontWeight: 700, fontSize: 22, color: "#8B6914" }}>Your Selection</h2>
          <p style={{ fontSize: 14, color: "#4A4541", marginTop: 4 }}>₹450 away from free shipping</p>
        </div>
        <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: 8, overflowY: "auto" }}>
          <div
            style={{ display: "flex", alignItems: "center", gap: 16, background: "#C9A55A", color: "#1C1B19", borderRadius: 8, padding: 16, cursor: "pointer", transition: "transform 0.2s" }}
            onClick={() => router.push('/checkout')}
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            <span style={{ fontSize: 14, fontWeight: 500 }}>Cart Items</span>
          </div>
          <div
            style={{ display: "flex", alignItems: "center", gap: 16, color: "#4A4541", borderRadius: 8, padding: 16, cursor: "pointer", transition: "transform 0.2s" }}
            onClick={() => router.push('/checkout')}
          >
            <span className="material-symbols-outlined">local_shipping</span>
            <span style={{ fontSize: 14, fontWeight: 500 }}>Shipping Info</span>
          </div>
          <div
            style={{ display: "flex", alignItems: "center", gap: 16, color: "#4A4541", borderRadius: 8, padding: 16, cursor: "pointer", transition: "transform 0.2s" }}
            onClick={() => router.push('/checkout')}
          >
            <span className="material-symbols-outlined">payments</span>
            <span style={{ fontSize: 14, fontWeight: 500 }}>Payment</span>
          </div>
          <div
            style={{ display: "flex", alignItems: "center", gap: 16, color: "#4A4541", borderRadius: 8, padding: 16, cursor: "pointer", transition: "transform 0.2s" }}
            onClick={() => router.push('/checkout')}
          >
            <span className="material-symbols-outlined">fact_check</span>
            <span style={{ fontSize: 14, fontWeight: 500 }}>Review</span>
          </div>
        </div>
        <div style={{ paddingTop: 16, borderTop: "1px solid #E0D9D0", marginTop: "auto" }}>
          <button
            className="btn-lift"
            onClick={() => { setCartOpen(false); router.push('/checkout'); }}
            style={{ width: "100%", background: "#C9A55A", color: "#FFFFFF", borderRadius: 999, padding: "16px", fontSize: 14, fontWeight: 500, border: "none", cursor: "pointer", transition: "all 0.2s" }}
          >
            Checkout Now
          </button>
        </div>
      </div>

      {/* CART OVERLAY */}
      {cartOpen && (
        <div
          onClick={() => setCartOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 99 }}
        />
      )}

      {/* FOOTER */}
      <footer style={{ width: "100%", paddingTop: 64, paddingBottom: 32, background: "#F3EDE4", borderTop: "1px solid #E0D9D0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32, padding: "0 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ gridColumn: "span 2" }}>
            <div style={{ fontWeight: 700, fontSize: 20, color: "#8B6914", marginBottom: 16, cursor: "pointer" }} onClick={() => router.push('/')}>
              Brew Bean
            </div>
            <p style={{ fontSize: 14, color: "#4A4541", marginBottom: 24, maxWidth: 400, lineHeight: 1.7 }}>
              Dedicated to the craft of exceptional coffee. We source sustainably, roast meticulously, and brew with intention.
            </p>
            <p style={{ fontSize: 13, color: "#4A4541" }}>© 2024 Brew Bean Roasters. Crafted for the intentional palate.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span style={{ fontSize: 14, color: "#4A4541", cursor: "pointer" }} onClick={() => router.push('/shop')}>Shipping</span>
            <span style={{ fontSize: 14, color: "#4A4541", cursor: "pointer" }} onClick={() => router.push('/shop')}>FAQs</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span style={{ fontSize: 14, color: "#4A4541", cursor: "pointer" }} onClick={() => router.push('/')}>Contact</span>
            <span style={{ fontSize: 14, color: "#4A4541", cursor: "pointer" }} onClick={() => router.push('/')}>Privacy Policy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#FAFAF8" }} />}>
      <ProductContent />
    </Suspense>
  );
}