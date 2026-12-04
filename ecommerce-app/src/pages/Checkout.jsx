
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  paymentMethod: "COD",
};

export default function Checkout() {
  const navigate = useNavigate();

  const { cart, cartTotal, clearCart } = useCart();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const deliveryCharge = cartTotal >= 1999 ? 0 : 99;
  const totalPayable = cartTotal + deliveryCharge;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (form.address.trim().length < 10) {
      newErrors.address = "Enter a complete shipping address.";
    }

    if (!form.city.trim()) {
      newErrors.city = "City is required.";
    }

    if (!form.state.trim()) {
      newErrors.state = "State is required.";
    }

    if (!/^\d{6}$/.test(form.pincode)) {
      newErrors.pincode = "Enter a valid 6-digit PIN code.";
    }

    return newErrors;
  };

  const placeOrder = (event) => {
    event.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsPlacingOrder(true);

    setTimeout(() => {
      const order = {
        orderId: `ORD-${Date.now()}`,
        items: cart,
        shippingDetails: form,
        subtotal: cartTotal,
        deliveryCharge,
        totalPaid: totalPayable,
        orderedAt: new Date().toISOString(),
      };

      localStorage.setItem("lastOrder", JSON.stringify(order));

      clearCart();

      void navigate("/order-confirmation");
    }, 1000);
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your Cart is Empty</h1>
        <p>You need at least one product to checkout.</p>

        <Link to="/products" className="btn primary">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <section>
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <form
          className="checkout-form"
          onSubmit={placeOrder}
          noValidate
        >
          <h2>Shipping Information</h2>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="fullName">Full Name</label>

              <input
                id="fullName"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
              />

              {errors.fullName && (
                <p className="error">{errors.fullName}</p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="email">Email</label>

              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />

              {errors.email && (
                <p className="error">{errors.email}</p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="phone">Mobile Number</label>

              <input
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter 10-digit mobile number"
              />

              {errors.phone && (
                <p className="error">{errors.phone}</p>
              )}
            </div>

            <div className="form-field full-width">
              <label htmlFor="address">Address</label>

              <textarea
                id="address"
                name="address"
                rows="3"
                value={form.address}
                onChange={handleChange}
                placeholder="House no, street, area"
              />

              {errors.address && (
                <p className="error">{errors.address}</p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="city">City</label>

              <input
                id="city"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Enter your city"
              />

              {errors.city && (
                <p className="error">{errors.city}</p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="state">State</label>

              <input
                id="state"
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="Enter your state"
              />

              {errors.state && (
                <p className="error">{errors.state}</p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="pincode">PIN Code</label>

              <input
                id="pincode"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                placeholder="Enter 6-digit PIN code"
              />

              {errors.pincode && (
                <p className="error">{errors.pincode}</p>
              )}
            </div>
          </div>

          <h2>Payment Method</h2>

          <div className="payment-options">
            <label>
              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={form.paymentMethod === "COD"}
                onChange={handleChange}
              /> Cash on Delivery (COD)
            </label>

            <label>
              <input
                type="radio"
                name="paymentMethod"
                value="UPI"
                checked={form.paymentMethod === "UPI"}
                onChange={handleChange}
              />UPI
            </label>
          </div>

          <button
            type="submit"
            className="btn primary full-width"
            disabled={isPlacingOrder}
          >
            {isPlacingOrder ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div key={item.id} className="summary-row">
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </span>
            </div>
          ))}

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{cartTotal.toLocaleString("en-IN")}</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>

            <span>
              {deliveryCharge === 0 ? "Free" : `₹${deliveryCharge}`}
            </span>
          </div>

          <div className="summary-row total">
            <span>Total Payable</span>

            <span>
              ₹{totalPayable.toLocaleString("en-IN")}
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
