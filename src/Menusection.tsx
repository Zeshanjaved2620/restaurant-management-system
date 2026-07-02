import { colors } from "./components/colors";
import { MENU_CATEGORIES } from "./MenueItems";

interface MenuSectionProps {
  activeMenuCat: number;
  setActiveMenuCat: (i: number) => void;
  addedItems: Record<string, boolean>;
  addToCart: (name: string) => void;
  onOrderClick: () => void;

  // NEW
  onOrder: (item: any) => void;
}

export default function MenuSection({
  activeMenuCat,
  setActiveMenuCat,
  addedItems,
  addToCart,
  onOrderClick,
  onOrder,
}: MenuSectionProps) {
  return (
    <section
      id="menu"
      className="section-pad"
      style={{
        padding: "100px 24px",
        background: `
          radial-gradient(circle at top right, rgba(201,168,76,0.08), transparent 40%),
          radial-gradient(circle at bottom left, rgba(107,26,43,0.25), transparent 50%),
          linear-gradient(180deg, #0E0C0A 0%, #1A0A0E 100%)
        `,
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Heading */}
        <div
          className="menu-grid"
          style={{ textAlign: "center", marginBottom: 48 }}
        >
          <span className="section-tag">Our Offerings</span>

          <h2 className="section-title" style={{ color: colors.cream }}>
            The Menu
          </h2>

          <div className="gold-line center" />

          <p
            style={{
              color: colors.muted,
              maxWidth: 480,
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            From slow-cooked Nihari to flame-kissed BBQ — every dish is a love
            letter to Pakistani cuisine.
          </p>
        </div>

        {/* Tabs */}
        <div
          className="menu-tabs"
          style={{
            overflowX: "auto",
            display: "flex",
            gap: 4,
            borderBottom: "1px solid rgba(201,168,76,0.15)",
            marginBottom: 48,
          }}
        >
          {MENU_CATEGORIES.map((c, i) => (
            <button
              key={i}
              className={`menu-tab ${activeMenuCat === i ? "active" : ""}`}
              onClick={() => setActiveMenuCat(i)}
            >
              {c.icon} {c.name}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div
          className="grid-2 menu-items-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
          }}
        >
          {MENU_CATEGORIES[activeMenuCat].items.map((item, i) => (
            <div
              key={i}
              className="menu-card"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                padding: 24,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 20,
                transition: "border-color .3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor =
                  "rgba(201,168,76,0.3)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor =
                  "rgba(255,255,255,0.06)")
              }
            >
              {/* Left */}
              <div
                className="menu-left"
                style={{
                  flex: 1,
                  marginRight: 20,
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 6,
                    flexWrap: "wrap",
                  }}
                >
                  <h4
                    className="font-display"
                    style={{
                      color: colors.cream,
                      fontSize: 17,
                    }}
                  >
                    {item.name}
                  </h4>

                  {item.badge && (
                    <span
                      className="badge"
                      style={{
                        background:
                          item.badge === "Vegetarian"
                            ? "#2E8B57"
                            : item.badge === "Signature"
                            ? "#6B1A2B"
                            : "rgba(201,168,76,0.2)",

                        color:
                          item.badge === "Vegetarian"
                            ? "#fff"
                            : item.badge === "Signature"
                            ? "#E5C96E"
                            : colors.gold,

                        border: `1px solid ${
                          item.badge === "Vegetarian"
                            ? "#2E8B57"
                            : colors.gold
                        }33`,
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>

                <p
                  style={{
                    color: colors.muted,
                    fontSize: 13,
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </p>
              </div>

              {/* Right */}
              <div
                className="menu-right"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: 12,
                  flexShrink: 0,
                  minWidth: 100,
                }}
              >
                <span
                  className="font-display"
                  style={{
                    color: colors.gold,
                    fontSize: 17,
                    fontWeight: 700,
                  }}
                >
                  {item.price}
                </span>

                <button
  onClick={() => {
    addToCart(item.name);

    onOrder({
      name: item.name,
      price: item.price,
      category: MENU_CATEGORIES[activeMenuCat].name,
    });
  }}
                  style={{
                    background: addedItems[item.name]
                      ? "#2E8B57"
                      : "transparent",
                    border: `1px solid ${
                      addedItems[item.name]
                        ? "#2E8B57"
                        : "rgba(201,168,76,0.4)"
                    }`,
                    color: addedItems[item.name]
                      ? "#fff"
                      : colors.gold,
                    padding: "6px 14px",
                    fontSize: 11,
                    letterSpacing: 1,
                    cursor: "pointer",
                    transition: "all .3s",
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 700,
                  }}
                >
                  {addedItems[item.name] ? "✓ Added" : "+ Order"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          style={{
            textAlign: "center",
            marginTop: 40,
          }}
        >
          <button
            className="btn-outline"
            onClick={onOrderClick}
          >
            View Full Menu & Order Online
          </button>
        </div>
      </div>
    </section>
  );
}