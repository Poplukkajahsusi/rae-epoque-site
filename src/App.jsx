import { useState, useEffect, useRef } from "react";

const COLORS = {
  maroon: "#5C0A14",
  rose: "#F2C4CE",
  cream: "#FDF6EC",
  gold: "#C9A84C",
  beige: "#F5ECD7",
  brown: "#3D1F10",
};

const products = [
  { id: 1, name: "Crochet Headscarf", category: "Headwear", price: "₹1,299", image: "/images/Headscarf.jpg", desc: "Elegant hand-crocheted headscarf with delicate flower and bead details" },
  { id: 2, name: "Crochet Frock Top", category: "Apparel", price: "₹2,199", image: "/images/Frock.jpg", desc: "Beautifully textured maroon crochet top with a sweet puff sleeve" },
  { id: 3, name: "Boho Crossbody Mesh Bag", category: "Bags", price: "₹1,599", image: "/images/Boho.jpg", desc: "Airy cotton mesh bag featuring handmade sea-themed charms" },
  { id: 4, name: "Crochet Rose Rakhi", category: "Festive", price: "₹249", image: "/images/Rakhi.jpg", desc: "Handmade maroon rose rakhi to celebrate your precious bonds" },
  { id: 5, name: "Flower Bookmark", category: "Accessories", price: "₹349", image: "/images/Bookmark.jpg", desc: "Handcrafted floral bookmark, the perfect companion for your reads" },
  { id: 6, name: "Donut Crossbody Bag", category: "Bags", price: "₹1,299", image: "/images/Donutbag.jpg", desc: "Hand-crocheted in soft cotton yarn, shaped like a sweet donut" },
];

const testimonials = [
  { name: "Aanya S.", city: "Mumbai", review: "The bag I ordered was even more beautiful in person. Rahema puts so much love into every stitch. Already ordered again!", stars: 5 },
  { name: "Priya M.", city: "Delhi", review: "I gifted the crochet rakhi set to my brothers — everyone absolutely loved them. So unique, so heartfelt.", stars: 5 },
  { name: "Sana K.", city: "Bangalore", review: "My flower bookmarks arrived so beautifully packaged. This brand feels like a warm hug. Will definitely recommend!", stars: 5 },
  { name: "Riya T.", city: "Pune", review: "Ordered a custom bag and it was exactly what I imagined, even better! The craftsmanship is seriously next level.", stars: 5 },
];

const feedItems = [
  { type: "process", label: "Late nights & yarn 🌙", bg: "#F2C4CE" },
  { type: "product", label: "New drop ✨", bg: "#FDF6EC" },
  { type: "packaging", label: "Wrapped with love 🎀", bg: "#F5ECD7" },
  { type: "behind", label: "Making magic 🌟", bg: "#F2C4CE" },
  { type: "product", label: "Donut bag drop 🍩", bg: "#FDF6EC" },
  { type: "customer", label: "Your smiles 🥰", bg: "#F5ECD7" },
];

function StarRating({ count }) {
  return (
    <div style={{ color: COLORS.gold, fontSize: 14, letterSpacing: 1 }}>
      {"★".repeat(count)}
    </div>
  );
}

function FloatingYarn({ style }) {
  return (
    <div style={{
      position: "absolute",
      width: 60,
      height: 60,
      borderRadius: "50%",
      border: `3px solid ${COLORS.rose}`,
      opacity: 0.25,
      animation: "float 6s ease-in-out infinite",
      ...style
    }} />
  );
}

function NavBar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: scrolled ? "rgba(253,246,236,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? `1px solid ${COLORS.rose}` : "none",
      transition: "all 0.4s ease",
      padding: "0 1.25rem",
    }}>
      <div style={{
        maxWidth: 480,
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 60,
      }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: COLORS.maroon, fontWeight: 600, letterSpacing: 2 }}>
          rae.epoque
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}
          aria-label="Menu"
        >
          <div style={{ width: 22, height: 2, background: COLORS.maroon, marginBottom: 5, borderRadius: 2 }} />
          <div style={{ width: 16, height: 2, background: COLORS.maroon, marginBottom: 5, borderRadius: 2 }} />
          <div style={{ width: 22, height: 2, background: COLORS.maroon, borderRadius: 2 }} />
        </button>
      </div>

      {menuOpen && (
        <div style={{
          position: "absolute",
          top: 60,
          left: 0,
          right: 0,
          background: COLORS.cream,
          borderBottom: `2px solid ${COLORS.rose}`,
          padding: "1.5rem",
          animation: "fadeIn 0.2s ease",
        }}>
          {["hero", "about", "shop", "feed", "custom", "contact"].map((s, i) => (
            <div
              key={s}
              onClick={() => scrollTo(s)}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 20,
                color: COLORS.maroon,
                padding: "0.75rem 0",
                borderBottom: i < 5 ? `1px solid ${COLORS.rose}40` : "none",
                cursor: "pointer",
                letterSpacing: 1,
              }}
            >
              {s === "hero" ? "Home" : s === "about" ? "Our Story" : s === "shop" ? "Shop" : s === "feed" ? "Gallery" : s === "custom" ? "Custom Orders" : "Contact"}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  return (
    <section id="hero" style={{
      minHeight: "100vh",
      background: `linear-gradient(160deg, ${COLORS.cream} 0%, #F7E8D8 40%, ${COLORS.rose}55 100%)`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
      padding: "5rem 1.5rem 3rem",
      textAlign: "center",
    }}>
      <FloatingYarn style={{ top: "8%", left: "5%", width: 80, height: 80, animationDelay: "0s" }} />
      <FloatingYarn style={{ top: "15%", right: "8%", width: 50, height: 50, animationDelay: "2s" }} />
      <FloatingYarn style={{ bottom: "20%", left: "10%", width: 40, height: 40, animationDelay: "4s" }} />
      <FloatingYarn style={{ bottom: "30%", right: "5%", width: 70, height: 70, animationDelay: "1s" }} />

      <div style={{
        position: "absolute",
        top: "20%",
        left: "50%",
        transform: "translateX(-50%)",
        width: 300,
        height: 300,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${COLORS.rose}30 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 2, maxWidth: 420 }}>
        <div style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: 14,
          color: COLORS.gold,
          letterSpacing: 3,
          marginBottom: "1rem",
          textTransform: "uppercase",
        }}>
          Handcrafted with love
        </div>

        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 58,
          fontWeight: 600,
          color: COLORS.maroon,
          lineHeight: 1.05,
          marginBottom: "0.5rem",
          letterSpacing: 2,
        }}>
          rae
        </div>
        <div style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: 28,
          color: COLORS.gold,
          marginBottom: "0.25rem",
          letterSpacing: 1,
        }}>
          .epoque
        </div>

        <div style={{
          width: 60,
          height: 1.5,
          background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
          margin: "1rem auto",
        }} />

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 19,
          color: COLORS.brown,
          marginBottom: "2rem",
          fontStyle: "italic",
          lineHeight: 1.6,
          opacity: 0.85,
        }}>
          Timeless Handcrafted Crochet Pieces
        </p>

        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              background: COLORS.maroon,
              color: COLORS.cream,
              border: "none",
              padding: "0.9rem 2rem",
              borderRadius: 50,
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 16,
              letterSpacing: 1.5,
              cursor: "pointer",
              boxShadow: `0 8px 30px ${COLORS.maroon}40`,
              transition: "all 0.3s ease",
            }}
          >
            Shop Now
          </button>
          <button
            onClick={() => document.getElementById("custom")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              background: "transparent",
              color: COLORS.maroon,
              border: `1.5px solid ${COLORS.maroon}`,
              padding: "0.9rem 2rem",
              borderRadius: 50,
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 16,
              letterSpacing: 1.5,
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          >
            Custom Orders
          </button>
        </div>

        <div style={{
          marginTop: "3rem",
          display: "flex",
          justifyContent: "center",
          gap: "1.5rem",
        }}>
          {["🧶 100% Handmade", "🇮🇳 PAN India", "💌 Custom Orders"].map(tag => (
            <div key={tag} style={{
              fontSize: 11,
              color: COLORS.brown,
              opacity: 0.7,
              fontFamily: "Georgia, serif",
              letterSpacing: 0.5,
            }}>
              {tag}
            </div>
          ))}
        </div>
      </div>

      <div style={{
        position: "absolute",
        bottom: 30,
        left: "50%",
        transform: "translateX(-50%)",
        animation: "bounce 2s ease-in-out infinite",
      }}>
        <div style={{ width: 1, height: 40, background: `linear-gradient(to bottom, ${COLORS.gold}, transparent)`, margin: "0 auto" }} />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" style={{
      background: COLORS.cream,
      padding: "5rem 1.5rem",
      maxWidth: 480,
      margin: "0 auto",
    }}>
      <div style={{
        fontFamily: "'Dancing Script', cursive",
        fontSize: 14,
        color: COLORS.gold,
        letterSpacing: 3,
        textTransform: "uppercase",
        textAlign: "center",
        marginBottom: "0.5rem",
      }}>
        The story behind
      </div>

      <h2 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 38,
        color: COLORS.maroon,
        textAlign: "center",
        fontWeight: 600,
        marginBottom: "0.5rem",
        letterSpacing: 1,
      }}>
        Made with hands,<br />woven with heart
      </h2>

      <div style={{
        width: 50,
        height: 1.5,
        background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
        margin: "1.5rem auto 2.5rem",
      }} />

      <div style={{
        background: `linear-gradient(135deg, ${COLORS.rose}25 0%, ${COLORS.beige} 100%)`,
        borderRadius: 24,
        padding: "2rem 1.5rem",
        marginBottom: "2rem",
        border: `1px solid ${COLORS.rose}60`,
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute",
          top: -20,
          right: -20,
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: `${COLORS.rose}30`,
        }} />

        <div style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: 48,
          color: COLORS.gold,
          opacity: 0.4,
          position: "absolute",
          top: 10,
          left: 15,
          lineHeight: 1,
        }}>
          "
        </div>

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 18,
          color: COLORS.brown,
          lineHeight: 1.9,
          fontStyle: "italic",
          paddingTop: "1.5rem",
          position: "relative",
          zIndex: 1,
        }}>
          Every piece I make carries a little piece of my heart. I began crocheting during quiet evenings, finding peace in every loop and stitch. What started as a hobby became a love language — a way to create beauty with my own two hands.
        </p>

        <div style={{
          marginTop: "1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          position: "relative",
          zIndex: 1,
        }}>
          <div style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${COLORS.maroon}, #8B1A24)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: COLORS.cream,
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 18,
            fontWeight: 600,
          }}>
            R
          </div>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, color: COLORS.maroon, fontWeight: 600 }}>
              Rahema Naqvi
            </div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 12, color: COLORS.brown, opacity: 0.7 }}>
              Founder & Artisan, rae.epoque
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        {[
          { icon: "🧶", title: "100% Handmade", desc: "Every stitch by hand, no machine shortcuts" },
          { icon: "💛", title: "Made with Love", desc: "Each piece carries warmth and intention" },
          { icon: "✨", title: "Custom Made", desc: "Tailored to your vision and heart" },
          { icon: "🇮🇳", title: "PAN India Delivery", desc: "Your crochet love, delivered everywhere" },
        ].map(item => (
          <div key={item.title} style={{
            background: COLORS.cream,
            border: `1px solid ${COLORS.rose}60`,
            borderRadius: 16,
            padding: "1.25rem 1rem",
            textAlign: "center",
          }}>
            <div style={{ fontSize: 24, marginBottom: "0.5rem" }}>{item.icon}</div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15, color: COLORS.maroon, fontWeight: 600, marginBottom: "0.25rem" }}>
              {item.title}
            </div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 11, color: COLORS.brown, opacity: 0.7, lineHeight: 1.5 }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ShopSection() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="shop" style={{
      background: `linear-gradient(180deg, ${COLORS.cream} 0%, #F4E0D0 100%)`,
      padding: "5rem 1.25rem",
    }}>
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <div style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: 14,
          color: COLORS.gold,
          letterSpacing: 3,
          textTransform: "uppercase",
          textAlign: "center",
          marginBottom: "0.5rem",
        }}>
          The Collection
        </div>

        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 38,
          color: COLORS.maroon,
          textAlign: "center",
          fontWeight: 600,
          marginBottom: "0.5rem",
          letterSpacing: 1,
        }}>
          Shop the Edit
        </h2>

        <div style={{
          width: 50,
          height: 1.5,
          background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
          margin: "1.5rem auto 3rem",
        }} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {products.map(p => (
            <div
              key={p.id}
              onMouseEnter={() => setHoveredId(p.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                background: COLORS.cream,
                borderRadius: 20,
                overflow: "hidden",
                border: `1px solid ${hoveredId === p.id ? COLORS.gold : COLORS.rose}60`,
                boxShadow: hoveredId === p.id ? `0 12px 40px ${COLORS.maroon}15` : "0 2px 12px rgba(0,0,0,0.05)",
                transition: "all 0.35s ease",
                transform: hoveredId === p.id ? "translateY(-4px)" : "none",
                cursor: "pointer",
              }}
            >
              <div style={{
                height: 140,
                position: "relative",
                overflow: "hidden",
              }}>
                <img 
                  src={p.image} 
                  alt={p.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                <div style={{
                  position: "absolute",
                  bottom: 8,
                  right: 8,
                  background: COLORS.maroon,
                  color: COLORS.cream,
                  fontSize: 9,
                  padding: "2px 8px",
                  borderRadius: 20,
                  fontFamily: "Georgia, serif",
                  letterSpacing: 0.5,
                }}>
                  {p.category}
                </div>
              </div>

              <div style={{ padding: "1rem" }}>
                <div style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 15,
                  color: COLORS.maroon,
                  fontWeight: 600,
                  marginBottom: "0.25rem",
                  lineHeight: 1.3,
                }}>
                  {p.name}
                </div>
                <div style={{
                  fontFamily: "Georgia, serif",
                  fontSize: 10,
                  color: COLORS.brown,
                  opacity: 0.65,
                  marginBottom: "0.75rem",
                  lineHeight: 1.4,
                }}>
                  {p.desc}
                </div>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}>
                  <div style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 17,
                    color: COLORS.gold,
                    fontWeight: 700,
                  }}>
                    {p.price}
                  </div>
                  <a
                    href={`https://wa.me/919266613096?text=Hi! I'd love to order the ${p.name}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      background: COLORS.maroon,
                      color: COLORS.cream,
                      border: "none",
                      padding: "0.4rem 0.9rem",
                      borderRadius: 20,
                      fontSize: 11,
                      fontFamily: "Georgia, serif",
                      cursor: "pointer",
                      textDecoration: "none",
                      letterSpacing: 0.5,
                    }}
                  >
                    Order
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 15,
            color: COLORS.brown,
            opacity: 0.7,
            marginBottom: "1rem",
            fontStyle: "italic",
          }}>
            Don't see what you love? Let's create it together.
          </p>
          <button
            onClick={() => document.getElementById("custom")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              background: "transparent",
              color: COLORS.maroon,
              border: `1.5px solid ${COLORS.maroon}`,
              padding: "0.75rem 2rem",
              borderRadius: 50,
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 15,
              letterSpacing: 1,
              cursor: "pointer",
            }}
          >
            Request Custom Piece →
          </button>
        </div>
      </div>
    </section>
  );
}

function FeedSection() {
  return (
    <section id="feed" style={{
      background: COLORS.cream,
      padding: "5rem 1.25rem",
    }}>
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <div style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: 14,
            color: COLORS.gold,
            letterSpacing: 3,
            textTransform: "uppercase",
            marginBottom: "0.5rem",
          }}>
            Behind the Stitches
          </div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 38,
            color: COLORS.maroon,
            fontWeight: 600,
            letterSpacing: 1,
          }}>
            Life at rae.epoque
          </h2>
          <div style={{
            width: 50,
            height: 1.5,
            background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
            margin: "1.5rem auto 0",
          }} />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "0.5rem",
          marginBottom: "1.5rem",
        }}>
          {feedItems.map((item, i) => (
            <div
              key={i}
              style={{
                aspectRatio: "1",
                borderRadius: i === 1 ? 24 : 12,
                background: `linear-gradient(135deg, ${item.bg}, ${COLORS.beige})`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                border: `1px solid ${COLORS.rose}50`,
                overflow: "hidden",
                position: "relative",
                cursor: "pointer",
                transform: i % 3 === 1 ? "scale(1.03)" : "scale(1)",
              }}
            >
              <div style={{ fontSize: i === 0 ? 30 : i === 1 ? 36 : 28 }}>
              {["🧶", "✨", "🎀", "🌟", "🍩", "🥰"][i]}
              </div>
              <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                background: `linear-gradient(to top, ${COLORS.maroon}70, transparent)`,
                padding: "0.5rem 0.4rem 0.4rem",
              }}>
                <div style={{
                  fontFamily: "Georgia, serif",
                  fontSize: 8,
                  color: "#fff",
                  textAlign: "center",
                  lineHeight: 1.3,
                }}>
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <a
            href="https://instagram.com/rae.epoque"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: `linear-gradient(135deg, ${COLORS.maroon}, #8B1A24)`,
              color: COLORS.cream,
              padding: "0.85rem 2rem",
              borderRadius: 50,
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 16,
              textDecoration: "none",
              letterSpacing: 1,
              boxShadow: `0 8px 25px ${COLORS.maroon}35`,
            }}
          >
            📸 Follow @rae.epoque
          </a>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActiveIdx(i => (i + 1) % testimonials.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" style={{
      background: `linear-gradient(160deg, ${COLORS.rose}30 0%, ${COLORS.cream} 100%)`,
      padding: "5rem 1.5rem",
    }}>
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <div style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: 14,
            color: COLORS.gold,
            letterSpacing: 3,
            textTransform: "uppercase",
            marginBottom: "0.5rem",
          }}>
            From Our Community
          </div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 38,
            color: COLORS.maroon,
            fontWeight: 600,
            letterSpacing: 1,
          }}>
            Love Notes
          </h2>
        </div>

        <div style={{
          background: COLORS.cream,
          borderRadius: 24,
          padding: "2rem 1.5rem",
          border: `1px solid ${COLORS.rose}60`,
          boxShadow: `0 16px 50px ${COLORS.maroon}10`,
          minHeight: 180,
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: 60,
            color: COLORS.gold,
            opacity: 0.2,
            position: "absolute",
            top: -5,
            left: 15,
            lineHeight: 1,
          }}>
            "
          </div>
          <StarRating count={testimonials[activeIdx].stars} />
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 18,
            color: COLORS.brown,
            lineHeight: 1.8,
            fontStyle: "italic",
            margin: "0.75rem 0 1.25rem",
          }}>
            {testimonials[activeIdx].review}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.maroon}50)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 16,
              color: COLORS.maroon,
              fontWeight: 700,
            }}>
              {testimonials[activeIdx].name[0]}
            </div>
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15, color: COLORS.maroon, fontWeight: 600 }}>
                {testimonials[activeIdx].name}
              </div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 11, color: COLORS.brown, opacity: 0.6 }}>
                {testimonials[activeIdx].city}
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "1.5rem" }}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              style={{
                width: i === activeIdx ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: i === activeIdx ? COLORS.maroon : COLORS.rose,
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
                padding: 0,
              }}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CustomSection() {
  const [form, setForm] = useState({ name: "", contact: "", item: "", qty: "1", notes: "" });

  const handleSubmit = () => {
    const msg = `Hi Rahema! I'd like to place a custom order.\n\nName: ${form.name}\nContact: ${form.contact}\nItem: ${form.item}\nQuantity: ${form.qty}\nNotes: ${form.notes}`;
    window.open(`https://wa.me/919266613096?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section id="custom" style={{
      background: COLORS.cream,
      padding: "5rem 1.5rem",
    }}>
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <div style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: 14,
            color: COLORS.gold,
            letterSpacing: 3,
            textTransform: "uppercase",
            marginBottom: "0.5rem",
          }}>
            Made Just for You
          </div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 38,
            color: COLORS.maroon,
            fontWeight: 600,
            letterSpacing: 1,
          }}>
            Custom & Bulk Orders
          </h2>
          <div style={{
            width: 50,
            height: 1.5,
            background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
            margin: "1.5rem auto 0.75rem",
          }} />
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 16,
            color: COLORS.brown,
            opacity: 0.75,
            fontStyle: "italic",
            lineHeight: 1.7,
          }}>
            Have something special in mind? From personalized gifts to bulk orders for events & businesses — let's create it together.
          </p>
        </div>

        <div style={{
          background: `linear-gradient(135deg, ${COLORS.rose}20 0%, ${COLORS.cream} 100%)`,
          borderRadius: 24,
          padding: "2rem 1.5rem",
          border: `1px solid ${COLORS.rose}60`,
        }}>
          {[
            { key: "name", label: "Your Name", placeholder: "e.g. Priya Sharma", type: "text" },
            { key: "contact", label: "WhatsApp / Email", placeholder: "Your contact details", type: "text" },
            { key: "item", label: "What would you like?", placeholder: "e.g. Crochet bag in dusty rose, keychain set...", type: "text" },
          ].map(f => (
            <div key={f.key} style={{ marginBottom: "1.25rem" }}>
              <label style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 14,
                color: COLORS.maroon,
                display: "block",
                marginBottom: "0.4rem",
                letterSpacing: 0.5,
              }}>
                {f.label}
              </label>
              <input
                type={f.type}
                value={form[f.key]}
                onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                placeholder={f.placeholder}
                style={{
                  width: "100%",
                  padding: "0.75rem 1rem",
                  borderRadius: 12,
                  border: `1.5px solid ${COLORS.rose}80`,
                  background: COLORS.cream,
                  fontFamily: "Georgia, serif",
                  fontSize: 14,
                  color: COLORS.brown,
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>
          ))}

          <div style={{ marginBottom: "1.25rem" }}>
            <label style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 14,
              color: COLORS.maroon,
              display: "block",
              marginBottom: "0.4rem",
            }}>
              Quantity
            </label>
            <select
              value={form.qty}
              onChange={e => setForm(prev => ({ ...prev, qty: e.target.value }))}
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: 12,
                border: `1.5px solid ${COLORS.rose}80`,
                background: COLORS.cream,
                fontFamily: "Georgia, serif",
                fontSize: 14,
                color: COLORS.brown,
                outline: "none",
              }}
            >
              {["1", "2–5", "5–10", "10–20", "20+ (Bulk)"].map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "1.75rem" }}>
            <label style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 14,
              color: COLORS.maroon,
              display: "block",
              marginBottom: "0.4rem",
            }}>
              Special Requests / Notes
            </label>
            <textarea
              value={form.notes}
              onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Colors, references, occasion, deadline..."
              rows={4}
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: 12,
                border: `1.5px solid ${COLORS.rose}80`,
                background: COLORS.cream,
                fontFamily: "Georgia, serif",
                fontSize: 14,
                color: COLORS.brown,
                outline: "none",
                resize: "vertical",
                boxSizing: "border-box",
              }}
            />
          </div>

          <button
            onClick={handleSubmit}
            style={{
              width: "100%",
              background: `linear-gradient(135deg, ${COLORS.maroon}, #8B1A24)`,
              color: COLORS.cream,
              border: "none",
              padding: "1rem",
              borderRadius: 50,
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 17,
              letterSpacing: 1.5,
              cursor: "pointer",
              boxShadow: `0 10px 30px ${COLORS.maroon}40`,
            }}
          >
            💬 Send via WhatsApp
          </button>

          <p style={{
            textAlign: "center",
            fontFamily: "Georgia, serif",
            fontSize: 11,
            color: COLORS.brown,
            opacity: 0.55,
            marginTop: "1rem",
          }}>
            We typically respond within 24 hours 🌸
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const footerLinks = [
    { 
      label: "Instagram", 
      href: "https://instagram.com/rae.epoque", 
      sub: "@rae.epoque",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      )
    },
    { 
      label: "YouTube", 
      href: "https://youtube.com/@behind_raepoque", 
      sub: "behind_raepoque",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
        </svg>
      )
    },
    { 
      label: "WhatsApp", 
      href: "https://wa.me/919266613096", 
      sub: "Chat with us",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      )
    },
    { 
      label: "Delivery", 
      href: "#", 
      sub: "PAN India",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="3" width="15" height="13"></rect>
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
          <circle cx="5.5" cy="18.5" r="2.5"></circle>
          <circle cx="18.5" cy="18.5" r="2.5"></circle>
        </svg>
      )
    },
  ];

  return (
    <footer style={{
      background: COLORS.maroon,
      color: COLORS.cream,
      padding: "3rem 1.5rem 2rem",
    }}>
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 32,
            fontWeight: 600,
            letterSpacing: 3,
            marginBottom: "0.25rem",
          }}>
            rae.epoque
          </div>
          <div style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: 15,
            color: COLORS.gold,
            marginBottom: "0.5rem",
          }}>
            Timeless Handcrafted Crochet Pieces
          </div>
          <div style={{
            fontFamily: "Georgia, serif",
            fontSize: 11,
            opacity: 0.6,
            letterSpacing: 0.5,
          }}>
            by Rahema Naqvi · Handmade in India
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem",
          marginBottom: "2rem",
        }}>
          {footerLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href !== "#" ? "_blank" : undefined}
              rel="noreferrer"
              style={{
                display: "block",
                background: `${COLORS.cream}10`,
                border: `1px solid ${COLORS.cream}20`,
                borderRadius: 14,
                padding: "1rem",
                textAlign: "center",
                textDecoration: "none",
              }}
            >
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 15,
                color: COLORS.cream,
                marginBottom: "0.4rem",
              }}>
                {link.icon}
                {link.label}
              </div>
              <div style={{
                fontFamily: "Georgia, serif",
                fontSize: 10,
                color: COLORS.gold,
                opacity: 0.85,
              }}>
                {link.sub}
              </div>
            </a>
          ))}
        </div>

        <div style={{
          borderTop: `1px solid ${COLORS.cream}20`,
          paddingTop: "1.5rem",
          textAlign: "center",
        }}>
          <p style={{
            fontFamily: "Georgia, serif",
            fontSize: 10,
            opacity: 0.5,
            lineHeight: 1.8,
          }}>
            © 2025 rae.epoque · All pieces handcrafted with love<br />
            Every stitch tells a story 🧶
          </p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFAB() {
  return (
    <a
      href="https://wa.me/919266613096?text=Hi! I found rae.epoque and would love to know more about your crochet pieces 🧶"
      target="_blank"
      rel="noreferrer"
      style={{
        position: "fixed",
        bottom: 24,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "#25D366",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 26,
        boxShadow: "0 8px 25px rgba(37,211,102,0.45)",
        zIndex: 200,
        textDecoration: "none",
        animation: "pulse 3s ease-in-out infinite",
      }}
      aria-label="Chat on WhatsApp"
    >
      💬
    </a>
  );
}

export default function RaeEpoque() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = "https://fonts.googleapis.com";
    document.head.appendChild(link);

    const link2 = document.createElement("link");
    link2.rel = "stylesheet";
    link2.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Dancing+Script:wght@500;700&display=swap";
    document.head.appendChild(link2);

    const style = document.createElement("style");
    style.textContent = `
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html { scroll-behavior: smooth; }
      body { background: #FDF6EC; overflow-x: hidden; }
      @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        33% { transform: translateY(-12px) rotate(3deg); }
        66% { transform: translateY(-6px) rotate(-2deg); }
      }
      @keyframes bounce {
        0%, 100% { transform: translateX(-50%) translateY(0); }
        50% { transform: translateX(-50%) translateY(8px); }
      }
      @keyframes pulse {
        0%, 100% { box-shadow: 0 8px 25px rgba(37,211,102,0.45); }
        50% { box-shadow: 0 8px 35px rgba(37,211,102,0.7); transform: scale(1.05); }
      }
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-8px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }, []);

  return (
    <div style={{ fontFamily: "Georgia, serif", background: COLORS.cream }}>
      <NavBar />
      <HeroSection />
      <AboutSection />
      <ShopSection />
      <FeedSection />
      <TestimonialsSection />
      <CustomSection />
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}