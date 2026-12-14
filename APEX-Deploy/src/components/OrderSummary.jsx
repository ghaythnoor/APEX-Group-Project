import Icon from "./Icon.jsx";

function OrderSummary({ cart, children }) {
  return (
    <aside className="panel h-fit">
      <h2 className="text-xl font-bold mb-5">Order Summary</h2>
      <div className="space-y-4 text-sm">
        <div className="flex justify-between"><span>Subtotal ({cart.count} items)</span><span>${cart.subtotal.toFixed(2)}</span></div>
        <div className="flex justify-between"><span>Shipping</span><span>{cart.shipping === 0 ? "Free" : "$" + cart.shipping.toFixed(2)}</span></div>
        <div className="border-t border-surface-container pt-4 flex justify-between items-center font-bold text-lg"><span>Total</span><span className="text-primary">${cart.total.toFixed(2)}</span></div>
      </div>
      <div className="mt-6">{children}</div>
      <p className="text-xs text-on-surface-variant text-center mt-4"><Icon name="local_shipping" /> Free shipping on orders of $150 or more</p>
      <p className="text-xs text-on-surface-variant text-center mt-3">Demo checkout · No real payments</p>
    </aside>
  );
}

export default OrderSummary;
