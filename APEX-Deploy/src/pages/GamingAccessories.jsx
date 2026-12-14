import ProductCard from "../components/ProductCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

function GamingAccessories({ products, onViewDetails, onAddToCart, onToggleWishlist, hasWishlisted }) {
  const accessories = products.filter((product) => product.category !== "Gaming PCs");

  return (
    <div>
      <SectionTitle eyebrow="Product Page" title="Gaming Accessories" description="This page combines mice, keyboards, headsets, chairs, mousepads and other accessories." />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {accessories.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onViewDetails={onViewDetails}
            onToggleWishlist={onToggleWishlist}
            isWishlisted={hasWishlisted(product.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default GamingAccessories;
