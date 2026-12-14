import ProductCard from "../components/ProductCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

function GamingPCs({ products, onViewDetails, onAddToCart, onToggleWishlist, hasWishlisted }) {
  const gamingPCs = products.filter((product) => product.category === "Gaming PCs");

  return (
    <div>
      <SectionTitle eyebrow="Product Page" title="Gaming PCs" description="Explore powerful gaming desktops for competitive play, streaming and everyday gaming." />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {gamingPCs.map((product) => (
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

export default GamingPCs;
