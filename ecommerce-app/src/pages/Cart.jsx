import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cart,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your Cart is Empty</h1>
        <p>Add products to continue shopping.</p>
        <Link to="/products" className="btn primary">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <section>
      <h1>Shopping Cart</h1>
      <p>{cartCount} item(s) in your cart</p>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <Link to={`/products/${item.id}`}>
                  {item.name}
                </Link>

                <p className="product-price">
                  ₹{item.price.toLocaleString("en-IN")}
                </p>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="cart-item-right">
                <p className="item-total">
                  ₹
                  {(item.price * item.quantity).toLocaleString("en-IN")}
                </p>

                <button
                  className="btn danger"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <button className="btn secondary" onClick={clearCart}>
            Clear Cart
          </button>
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Total Items</span>
            <span>{cartCount}</span>
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{cartTotal.toLocaleString("en-IN")}</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span>
              {cartTotal >= 1999 ? "Free" : "₹99"}
            </span>
          </div>

          <div className="summary-row total">
            <span>Total Payable</span>
            <span>
              ₹
              {(cartTotal + (cartTotal >= 1999 ? 0 : 99)).toLocaleString(
                "en-IN"
              )}
            </span>
          </div>

          <Link to="/checkout" className="btn primary full-width">
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </section>
  );
}