import { useState } from "react";

const product = {
  _id: "69b27be27b592b138e3c821f",
  name: "Blue Cotton T-Shirt",
  slug: "blue-cotton-tshirt",
  shortDescription: "Comfortable everyday tshirt",
  description: "Full product description here",
  brand: "Vedanshi",
  category: "Womens",
  subCategory: "T-shirts",
  images: [
    { url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80", alt: "Blue T-Shirt Front", isPrimary: true, sortOrder: 1 },
    { url: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80", alt: "Blue T-Shirt Back", isPrimary: false, sortOrder: 2 },
    { url: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80", alt: "Blue T-Shirt Side", isPrimary: false, sortOrder: 3 },
  ],
  variants: [
    { sku: "BLU-TSHIRT-M-BLU", size: "M", colour: "Blue", hex: "#1a6fd4", mrp: 999, price: 799, stockQty: 50, status: "active" },
    { sku: "BLU-TSHIRT-L-BLU", size: "L", colour: "Blue", hex: "#1a6fd4", mrp: 999, price: 799, stockQty: 30, status: "active" },
    { sku: "BLU-TSHIRT-XL-BLU", size: "XL", colour: "Blue", hex: "#1a6fd4", mrp: 999, price: 849, stockQty: 0, status: "active" },
    { sku: "BLU-TSHIRT-S-BLU", size: "S", colour: "Blue", hex: "#1a6fd4", mrp: 999, price: 799, stockQty: 20, status: "active" },
  ],
  minPrice: 799,
  maxPrice: 849,
  mrp: 999,
  availableColours: ["Blue"],
  availableSizes: ["S", "M", "L", "XL"],
  totalStock: 80,
  tags: ["cotton", "summer", "casual"],
  clothDetails: {
    material: "100% Cotton",
    fit: "Regular",
    sleeve: "Half",
    washCare: "Machine wash cold",
    sizeChartImage: "https://yourcdn.com/sizechart.png",
  },
  isFeatured: false,
  badges: ["New"],
  visibility: "public",
  status: "active",
  seoTitle: "Blue Cotton T-Shirt | vedastrams",
};

const discount = Math.round(((product.mrp - product.minPrice) / product.mrp) * 100);

export default function ProductDetail() {
  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [wishlist, setWishlist] = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const [pincode, setPincode] = useState("");
  const [pincodeMsg, setPincodeMsg] = useState("");

  const checkDelivery = () => {
    if (pincode.length === 6) {
      setPincodeMsg("Delivery available by Tomorrow, Free shipping!");
    } else {
      setPincodeMsg("Enter a valid 6-digit pincode");
    }
  };

  const selectedVariant = selectedSize
    ? product.variants.find((v) => v.size === selectedSize)
    : null;

  const outOfStock = selectedVariant ? selectedVariant.stockQty === 0 : false;

  return (
    <div style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif", background: "#f5f5f6", minHeight: "100vh", padding: "16px" }}>

      {/* Breadcrumb */}
      <div style={{ fontSize: "12px", color: "#777", marginBottom: "12px", letterSpacing: "0.3px" }}>
        Home &nbsp;/&nbsp; {product.category} &nbsp;/&nbsp; {product.subCategory} &nbsp;/&nbsp;
        <span style={{ color: "#333" }}> {product.name}</span>
      </div>

      {/* Main layout */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", maxWidth: "1100px", margin: "0 auto" }}>

        {/* LEFT — Images */}
        <div style={{ display: "flex", gap: "10px" }}>
          {/* Thumbnails */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {product.images.map((img, i) => (
              <div
                key={i}
                onClick={() => setActiveImg(i)}
                style={{
                  width: "64px", height: "80px", borderRadius: "4px", overflow: "hidden",
                  border: activeImg === i ? "2px solid #ff3f6c" : "1.5px solid #ddd",
                  cursor: "pointer", flexShrink: 0,
                }}
              >
                <img src={img.url} alt={img.alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>

          {/* Main image */}
          <div style={{ flex: 1, borderRadius: "8px", overflow: "hidden", position: "relative", background: "#fff" }}>
            <img
              src={product.images[activeImg].url}
              alt={product.images[activeImg].alt}
              style={{ width: "100%", height: "480px", objectFit: "cover", display: "block" }}
            />
            {/* Badges */}
            <div style={{ position: "absolute", top: "12px", left: "12px", display: "flex", flexDirection: "column", gap: "6px" }}>
              {product.badges.map((b, i) => (
                <span key={i} style={{
                  background: "#ff3f6c", color: "#fff", fontSize: "10px",
                  fontWeight: 700, padding: "3px 8px", borderRadius: "3px", letterSpacing: "0.5px",
                }}>
                  {b.toUpperCase()}
                </span>
              ))}
            </div>
            {/* Wishlist */}
            <button
              onClick={() => setWishlist(!wishlist)}
              style={{
                position: "absolute", top: "12px", right: "12px",
                background: "#fff", border: "1px solid #ddd", borderRadius: "50%",
                width: "36px", height: "36px", cursor: "pointer", fontSize: "16px",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              {wishlist ? "❤️" : "🤍"}
            </button>
          </div>
        </div>

        {/* RIGHT — Product Info */}
        <div style={{ background: "#fff", borderRadius: "8px", padding: "24px 28px" }}>

          {/* Brand & Name */}
          <p style={{ fontSize: "20px", fontWeight: 700, color: "#333", margin: "0 0 4px", letterSpacing: "0.5px" }}>
            {product.brand.toUpperCase()}
          </p>
          <p style={{ fontSize: "15px", color: "#777", margin: "0 0 14px" }}>
            {product.name}
          </p>

          {/* Rating placeholder */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <span style={{
              background: "#14958f", color: "#fff", fontSize: "12px", fontWeight: 700,
              padding: "2px 8px", borderRadius: "3px",
            }}>4.2 ★</span>
            <span style={{ fontSize: "12px", color: "#777" }}>1,234 Ratings &nbsp;|&nbsp; 256 Reviews</span>
          </div>

          <hr style={{ border: "none", borderTop: "1px solid #eee", margin: "0 0 16px" }} />

          {/* Price */}
          <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "20px" }}>
            <span style={{ fontSize: "22px", fontWeight: 700, color: "#333" }}>
              ₹{product.minPrice}
            </span>
            <span style={{ fontSize: "15px", color: "#999", textDecoration: "line-through" }}>
              ₹{product.mrp}
            </span>
            <span style={{ fontSize: "14px", fontWeight: 600, color: "#ff3f6c" }}>
              ({discount}% OFF)
            </span>
          </div>
          <p style={{ fontSize: "12px", color: "#03a685", fontWeight: 600, margin: "-12px 0 20px" }}>
            inclusive of all taxes
          </p>

          {/* Colour */}
          <div style={{ marginBottom: "20px" }}>
            <p style={{ fontSize: "13px", fontWeight: 600, color: "#333", marginBottom: "10px" }}>
              COLOUR: <span style={{ fontWeight: 400, color: "#666" }}>{product.availableColours[0]}</span>
            </p>
            <div style={{ display: "flex", gap: "8px" }}>
              {product.availableColours.map((col, i) => (
                <div key={i} style={{
                  width: "28px", height: "28px", borderRadius: "50%",
                  background: product.variants.find(v => v.colour === col)?.hex || "#ccc",
                  border: "2px solid #ff3f6c", cursor: "pointer",
                }} />
              ))}
            </div>
          </div>

          {/* Size selector */}
          <div style={{ marginBottom: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
              <p style={{ fontSize: "13px", fontWeight: 600, color: "#333", margin: 0 }}>
                SELECT SIZE
              </p>
              <span style={{ fontSize: "12px", color: "#ff3f6c", cursor: "pointer", fontWeight: 600 }}>
                SIZE CHART
              </span>
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {product.availableSizes.map((size) => {
                const variant = product.variants.find(v => v.size === size);
                const oos = variant?.stockQty === 0;
                return (
                  <div
                    key={size}
                    onClick={() => !oos && setSelectedSize(size)}
                    style={{
                      width: "44px", height: "44px", borderRadius: "50%",
                      border: selectedSize === size ? "2px solid #ff3f6c" : "1.5px solid #ddd",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "13px", fontWeight: 600,
                      color: oos ? "#ccc" : selectedSize === size ? "#ff3f6c" : "#333",
                      cursor: oos ? "not-allowed" : "pointer",
                      position: "relative",
                      textDecoration: oos ? "line-through" : "none",
                      background: "#fff",
                    }}
                  >
                    {size}
                  </div>
                );
              })}
            </div>
            {!selectedSize && (
              <p style={{ fontSize: "12px", color: "#f16565", marginTop: "8px" }}>Please select a size</p>
            )}
          </div>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
            <button style={{
              flex: 1, padding: "14px", background: outOfStock ? "#ccc" : "#ff3f6c",
              color: "#fff", border: "none", borderRadius: "4px",
              fontSize: "14px", fontWeight: 700, letterSpacing: "1px",
              cursor: outOfStock ? "not-allowed" : "pointer",
            }}>
              {outOfStock ? "OUT OF STOCK" : "🛍  ADD TO BAG"}
            </button>
            <button style={{
              flex: 1, padding: "14px", background: "#fff",
              color: "#ff3f6c", border: "2px solid #ff3f6c", borderRadius: "4px",
              fontSize: "14px", fontWeight: 700, letterSpacing: "1px", cursor: "pointer",
            }}>
              ❤  WISHLIST
            </button>
          </div>

          {/* Delivery check */}
          <div style={{
            border: "1px solid #eee", borderRadius: "6px", padding: "14px 16px", marginBottom: "20px",
          }}>
            <p style={{ fontSize: "13px", fontWeight: 600, color: "#333", margin: "0 0 10px" }}>DELIVERY OPTIONS</p>
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                type="text"
                maxLength={6}
                placeholder="Enter Pincode"
                value={pincode}
                onChange={(e) => { setPincode(e.target.value); setPincodeMsg(""); }}
                style={{
                  flex: 1, padding: "8px 12px", border: "1px solid #ddd",
                  borderRadius: "4px", fontSize: "13px", outline: "none",
                }}
              />
              <button
                onClick={checkDelivery}
                style={{
                  padding: "8px 16px", background: "transparent", border: "none",
                  color: "#ff3f6c", fontSize: "13px", fontWeight: 700, cursor: "pointer",
                }}
              >
                CHECK
              </button>
            </div>
            {pincodeMsg && (
              <p style={{ fontSize: "12px", color: pincodeMsg.includes("available") ? "#03a685" : "#f16565", margin: "6px 0 0" }}>
                {pincodeMsg}
              </p>
            )}
          </div>

          {/* Tags */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {product.tags.map((tag, i) => (
              <span key={i} style={{
                fontSize: "11px", color: "#888", border: "1px solid #ddd",
                borderRadius: "12px", padding: "3px 10px",
              }}>
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom tabs — Product Details */}
      <div style={{ maxWidth: "1100px", margin: "16px auto 0", background: "#fff", borderRadius: "8px", overflow: "hidden" }}>
        <div style={{ display: "flex", borderBottom: "1px solid #eee" }}>
          {["details", "specs", "reviews"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                flex: 1, padding: "14px", border: "none", background: "transparent",
                fontSize: "13px", fontWeight: 700, letterSpacing: "0.8px",
                color: activeTab === tab ? "#ff3f6c" : "#777",
                borderBottom: activeTab === tab ? "2px solid #ff3f6c" : "2px solid transparent",
                cursor: "pointer", textTransform: "uppercase",
              }}
            >
              {tab === "details" ? "Product Details" : tab === "specs" ? "Specifications" : "Ratings & Reviews"}
            </button>
          ))}
        </div>

        <div style={{ padding: "24px 28px" }}>
          {activeTab === "details" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 40px" }}>
              {[
                ["Brand", product.brand],
                ["Category", `${product.category} › ${product.subCategory}`],
                ["Short Description", product.shortDescription],
                ["Total Stock", `${product.totalStock} units`],
                ["Visibility", product.visibility],
                ["Status", product.status],
              ].map(([label, value], i) => (
                <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start", padding: "8px 0", borderBottom: "1px solid #f5f5f6" }}>
                  <span style={{ fontSize: "13px", color: "#999", minWidth: "130px" }}>{label}</span>
                  <span style={{ fontSize: "13px", color: "#333", fontWeight: 500 }}>{value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "specs" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 40px" }}>
              {[
                ["Material", product.clothDetails.material],
                ["Fit", product.clothDetails.fit],
                ["Sleeve", product.clothDetails.sleeve],
                ["Wash Care", product.clothDetails.washCare],
                ["Available Sizes", product.availableSizes.join(", ")],
                ["Available Colours", product.availableColours.join(", ")],
              ].map(([label, value], i) => (
                <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start", padding: "8px 0", borderBottom: "1px solid #f5f5f6" }}>
                  <span style={{ fontSize: "13px", color: "#999", minWidth: "130px" }}>{label}</span>
                  <span style={{ fontSize: "13px", color: "#333", fontWeight: 500 }}>{value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "reviews" && (
            <div style={{ textAlign: "center", padding: "40px", color: "#aaa", fontSize: "14px" }}>
              No reviews yet. Be the first to review this product!
            </div>
          )}
        </div>
      </div>

    </div>
  );
}