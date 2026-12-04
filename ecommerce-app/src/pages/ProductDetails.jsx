import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    setError("");
    setProduct(null);

    const timer = setTimeout(() => {
      try {
        const foundProduct = products.find(
          (item) => String(item.id) === String(productId)
        );

        if (!foundProduct) {
          setError("Product not found.");
        } else {
          setProduct(foundProduct);
        }
      } catch {
        setError("Something went wrong while loading the product.");
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [productId]);

  if (loading) {
    return <p>Loading product details...</p>;
  }

  if (error) {
    return (
      <div>
        <h2>{error}</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <section className="product-details">
      <img src={product.image} alt={product.name} />

      <div>
        <p className="product-category">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="product-price">
          ₹{product.price.toLocaleString("en-IN")}
        </p>
        <p>Rating: {product.rating} / 5</p>
        <p>{product.description}</p>
        <button className="btn primary" onClick={() => addToCart(product)}>
            Add to Cart
        </button>

        <Link to="/products" className="back-link">
          ← Back to Products
        </Link>
      </div>
    </section>
  );
}