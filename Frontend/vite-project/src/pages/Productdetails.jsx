import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const Productdetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`http://localhost:8000/api/s1/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        // ✅ backend லிருந்து வரும் object சரியாக எடுக்க
        const item = data.productid || data.product || data;
        setProduct(item);
        console.log("Fetched Product:", item);
      })
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  const increaseQty = () => setQuantity((prev) => prev + 1);
  const decreaseQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  if (!product) {
    return (
      <div className="container text-center mt-5">
        <h4>Loading product details...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Left Side: Image */}
        <div className="col-md-6 text-center">
          {product.images && product.images.length > 0 && (
            <img
              // ✅ absolute URL க்கு மாற்றம்
              src={`http://localhost:8000/${product.images[0].image}`}
              alt={product.name}
              className="img-fluid rounded"
              style={{ maxHeight: "400px", objectFit: "contain" }}
            />
          )}
        </div>

        {/* Right Side: Details */}
        <div className="col-md-6">
          <h2>{product.name}</h2>
          <h5 className="text-muted">{product.category}</h5>
          <p>{product.description}</p>
          <h4 className="fw-bold text-success">₹ {product.price}</h4>

          {/* Quantity Selector */}
          <div className="d-flex align-items-center mb-3">
            <button className="btn btn-outline-secondary" onClick={decreaseQty}>
              −
            </button>
            <span className="mx-3 fs-5">{quantity}</span>
            <button className="btn btn-outline-secondary" onClick={increaseQty}>
              +
            </button>
          </div>

          {/* Total Price */}
          <h5>Total: ₹ {product.price * quantity}</h5>

          {/* Buy Now Button */}
          <Link
            to="/checkout"
            state={{ product, quantity }}
            className="btn btn-primary btn-lg"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Productdetails;
