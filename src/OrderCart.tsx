import { colors } from "./components/colors";

interface Order {
  name: string;
  price: string;
  category: string;
}

interface OrderCartProps {
  orders: Order[];
  onClose: () => void;
  onRemove: (index: number) => void;
  onPlaceOrder: () => void;
}

export default function OrderCart({
  orders,
  onClose,
  onRemove,
  onPlaceOrder,
}: OrderCartProps) {
  const total = orders.reduce((sum, item) => {
    const price = Number(item.price.replace(/[^\d]/g, ""));
    return sum + price;
  }, 0);

  return (
    <div className="signin-overlay">
      <div
        className="signin-box"
        style={{
          maxWidth: 650,
          width: "95%",
        }}
      >
        {/* Header */}
        <button className="signin-close" onClick={onClose}>
          ✕
        </button>

        <h2
          style={{
            color: colors.gold,
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          🛒 Your Order Cart
        </h2>

        {orders.length === 0 ? (
          <p
            style={{
              textAlign: "center",
              color: colors.muted,
              padding: 40,
            }}
          >
            Your cart is empty.
          </p>
        ) : (
          <>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 15,
                maxHeight: 350,
                overflowY: "auto",
                marginBottom: 20,
              }}
            >
              {orders.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(201,168,76,.15)",
                    padding: "15px",
                    borderRadius: 8,
                  }}
                >
                  <div>
                    <h4
                      style={{
                        color: colors.cream,
                        margin: 0,
                      }}
                    >
                      {item.name}
                    </h4>

                    <p
                      style={{
                        color: colors.muted,
                        margin: "4px 0",
                        fontSize: 13,
                      }}
                    >
                      {item.category}
                    </p>

                    <strong
                      style={{
                        color: colors.gold,
                      }}
                    >
                      {item.price}
                    </strong>
                  </div>

                  <button
                    onClick={() => onRemove(index)}
                    style={{
                      background: "#8B0000",
                      color: "#fff",
                      border: "none",
                      padding: "8px 12px",
                      cursor: "pointer",
                      borderRadius: 5,
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Total */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 22,
                fontWeight: "bold",
                color: colors.gold,
                marginBottom: 25,
              }}
            >
              <span>Total</span>
              <span>Rs. {total}</span>
            </div>

            {/* Buttons */}
            <button
              className="btn-primary"
              style={{
                width: "100%",
                marginBottom: 10,
              }}
              onClick={onPlaceOrder}
            >
              ✅ Place Order
            </button>

            <button
              className="btn-outline"
              style={{
                width: "100%",
              }}
              onClick={onClose}
            >
              Continue Shopping
            </button>
          </>
        )}
      </div>
    </div>
  );
}