import Icon from "./Icon.jsx";

function CartItem({ item, onQuantity, onRemove }) {
  return (
    <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 py-5 border-b border-surface-container">
      <div className="product-image">{item.image ? <img src={item.image} alt={item.name} className="w-full h-full object-contain rounded-lg" onError={event => { if (!event.currentTarget.src.endsWith("/unavailable.svg")) event.currentTarget.src = "/product-images/unavailable.svg"; }} /> : <Icon name={item.icon || "shopping_bag"} />}</div>
      <div className="flex-1 min-w-[145px]">
        <p className="text-xs text-primary font-semibold uppercase">APEX Hardware</p>
        <h3 className="font-bold mt-1">{item.name}</h3>
        <p className="text-sm text-on-surface-variant mt-1">{item.description}</p>
        <p className="text-xs text-green-700 mt-2">In stock · Ready to ship</p>
        <button onClick={() => onRemove(item.id)} className="text-sm text-primary mt-3"><Icon name="delete" /> Remove</button>
      </div>
      <div>
        <p className="text-xs text-on-surface-variant mb-1">Quantity</p>
        <div className="flex items-center border border-outline-variant rounded-lg overflow-hidden">
          <button aria-label="Decrease quantity" disabled={item.quantity === 1} className="quantity-button" onClick={() => onQuantity(item.id, item.quantity - 1)}>−</button>
          <span className="w-8 text-center">{item.quantity}</span>
          <button aria-label="Increase quantity" disabled={item.quantity === 10} className="quantity-button" onClick={() => onQuantity(item.id, item.quantity + 1)}>+</button>
        </div>
      </div>
      <div className="sm:w-24 text-right">
        <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
        <p className="text-xs text-on-surface-variant">${item.price.toFixed(2)} each</p>
      </div>
    </div>
  );
}

export default CartItem;
