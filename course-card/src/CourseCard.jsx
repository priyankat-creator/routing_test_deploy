function ProductCard() {
  return (
    <div className="card">

      {/* Image */}
      <img
        src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
        alt="headphones"
        width="120px"
        height="120px"
      />

      {/* Title */}
      <h2>Wireless Headphones</h2>

      {/* Price */}
      <p style={{ color: "green", fontSize: "20px" }}>
        ₹2,499
      </p>

      {/* Description */}
      <p>
        High-quality sound with noise cancellation and long battery life.
      </p>

      {/* Button */}
      <button>
        Add to Cart 🛒
      </button>

    </div>
  );
}

export default ProductCard;