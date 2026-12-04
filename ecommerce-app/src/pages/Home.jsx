import { Link } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function Home() {
  const { addToCart } = useCart();

  const featuredProducts = products.slice(0, 4);

  return (
    <>
      <section className="hero">
        <div>
          <p className="tagline">New Season Sale</p>
          <h1>Shop Smarter, Faster & Easier</h1>
          <p>
            Discover electronics, fashion, and home essentials with a smooth
            single-page shopping experience.
          </p>

          <Link to="/products" className="btn primary large">
            Shop Now
          </Link>
        </div>
      </section>

      <section>
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/products" className="view-all">
            View All →
          </Link>
        </div>

        <div className="product-grid">
          {featuredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <Link to={`/products/${product.id}`}>
                <img src={product.image} alt={product.name} />
              </Link>

              <div className="product-info">
                <p className="product-category">{product.category}</p>

                <Link to={`/products/${product.id}`}>
                  <h3>{product.name}</h3>
                </Link>

                <p className="product-price">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>

                <button
                  className="btn primary"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="promotions">
        <div className="promo-card">
          <h3>🚚 Free Delivery</h3>
          <p>Get free delivery on orders above ₹1,999.</p>
        </div>

        <div className="promo-card">
          <h3>💵 Cash on Delivery</h3>
          <p>Pay securely when your order is delivered.</p>
        </div>

        <div className="promo-card">
          <h3>↩️ Easy Returns</h3>
          <p>Enjoy a 7-day hassle-free return policy.</p>
        </div>

        <div className="promo-card">
          <h3>🎁 Special Offers</h3>
          <p>Explore discounts on selected products.</p>
        </div>
      </section>
    </>
  );
}