import CartItem from "../components/CartItem.jsx";
import OrderSummary from "../components/OrderSummary.jsx";
import Icon from "../components/Icon.jsx";

function ShoppingCart({ cart, onNavigate }) {
  return (
    <>
      <div className="mb-7">
        <p className="eyebrow">GEAR UP. GAME ON.</p>
        <h1 className="page-title">Shopping Cart</h1>
        <p className="text-on-surface-variant mt-2">Review your gaming hardware before checkout.</p>
      </div>
      <div className="grid lg:grid-cols-3 gap-6 items-start">
        <section className="panel lg:col-span-2">
          <div className="flex justify-between items-center border-b border-surface-container pb-4">
            <h2 className="text-xl font-bold">Your Cart ({cart.count})</h2>
            {cart.count > 0 && <button onClick={cart.clearCart} className="text-sm text-primary">Clear cart</button>}
          </div>
          {cart.items.length === 0 ? (
            <div className="text-center py-14">
              <div className="text-primary mb-4"><Icon name="shopping_cart" /></div>
              <h2 className="text-xl font-bold">Your cart is empty</h2>
              <p className="text-sm text-on-surface-variant mt-2 mb-5">Restore the sample products to try the shopping demo again.</p>
              <button onClick={() => onNavigate("all-products")} className="secondary-button">Browse products</button>
            </div>
          ) : cart.items.map(item => <CartItem key={item.id} item={item} onQuantity={cart.changeQuantity} onRemove={cart.removeItem} />)}
          <div className="flex flex-wrap gap-4 items-center justify-between pt-5">
            <button onClick={() => onNavigate("orders")} className="text-primary text-sm font-semibold"><Icon name="inventory_2" /> View my orders</button>
            <span className="text-xs text-on-surface-variant">Prices in USD</span>
          </div>
        </section>
        <OrderSummary cart={cart}>
          <button disabled={cart.count === 0} onClick={() => onNavigate("checkout")} className="primary-button">Proceed to Checkout <Icon name="arrow_forward" /></button>
        </OrderSummary>
      </div>
      <div className="grid sm:grid-cols-3 gap-4 mt-6 text-sm">
        <div className="panel"><Icon name="local_shipping" /> Free Express Shipping</div>
        <div className="panel"><Icon name="shield" /> 2-Year Hardware Warranty</div>
        <div className="panel"><Icon name="headset_mic" /> 24/7 Gamer Support</div>
      </div>
    </>
  );
}

export default ShoppingCart;
