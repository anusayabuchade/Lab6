import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function OrderConfirmation() {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedOrder = localStorage.getItem("lastOrder");

      if (savedOrder) {
        setOrder(JSON.parse(savedOrder));
      }
    } catch {
      setOrder(null);
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return <p>Loading order details...</p>;
  }

  if (!order) {
    return (
      <div className="empty-cart">
        <h1>No Recent Order Found</h1>
        <p>Place an order to see its confirmation.</p>
        <Link to="/products" className="btn primary">
          Start Shopping
        </Link>
      </div>
    );
  }

  const {
    orderId,
    items,
    shippingDetails,
    subtotal,
    deliveryCharge,
    totalPaid,
    orderedAt,
  } = order;

  return (
    <section className="confirmation">
      <div className="confirmation-card">
        <h1>Order Confirmed 🎉</h1>
        <p className="order-id">Order ID: {orderId}</p>

        <p>
          Thank you, {shippingDetails.fullName}. Your order has been placed
          successfully.
        </p>

        <h2>Ordered Products</h2>

        {items.map((item) => (
          <div key={item.id} className="summary-row">
            <span>
              {item.name} × {item.quantity}
            </span>
            <span>
              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
            </span>
          </div>
        ))}

        <h2>Shipping Details</h2>

        <p>
          {shippingDetails.fullName}
          <br />
          {shippingDetails.address}
          <br />
          {shippingDetails.city}, {shippingDetails.state} -{" "}
          {shippingDetails.pincode}
          <br />
          Mobile: {shippingDetails.phone}
          <br />
          Email: {shippingDetails.email}
        </p>

        <h2>Payment Summary</h2>

        <div className="summary-row">
          <span>Payment Method</span>
          <span>{shippingDetails.paymentMethod}</span>
        </div>

        <div className="summary-row">
          <span>Subtotal</span>
          <span>₹{subtotal.toLocaleString("en-IN")}</span>
        </div>

        <div className="summary-row">
          <span>Delivery</span>
          <span>
            {deliveryCharge === 0 ? "Free" : `₹${deliveryCharge}`}
          </span>
        </div>

        <div className="summary-row total">
          <span>Total Paid</span>
          <span>₹{totalPaid.toLocaleString("en-IN")}</span>
        </div>

        <p className="order-date">
          Order placed on: {new Date(orderedAt).toLocaleString()}
        </p>

        <Link to="/products" className="btn primary">
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}