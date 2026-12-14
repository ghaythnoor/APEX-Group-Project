import { useState, useEffect } from "react";
import { getOrders } from "../api/orderApi.js";
import Icon from "../components/Icon.jsx";

function MyOrders({ user, onNavigate, newOrder }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    async function loadOrders() {
      try {
        const data = await getOrders(user.id);
        setOrders(data.reverse());
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }
    loadOrders();
  }, [user.id]);

  const visibleOrders = filter === "All" ? orders : orders.filter(order => order.status === filter);

  return (
    <>
      <div className="mb-7">
        <p className="eyebrow">CUSTOMER ACCOUNT</p>
        <h1 className="page-title">My Orders</h1>
        <p className="text-on-surface-variant mt-2">View your order history and hardware delivery status.</p>
      </div>
      {newOrder && <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 text-green-800"><Icon name="check_circle" /> Order #{newOrder.id} placed successfully!</div>}
      <div className="bg-on-surface text-white rounded-xl p-6 mb-6 flex flex-wrap gap-8 items-center justify-between">
        <div><p className="text-xs text-primary-fixed font-bold uppercase tracking-wider">APEX Customer</p><h2 className="text-2xl font-bold mt-2">{user.name}</h2><p className="text-sm text-surface-container-high mt-1">{user.email}</p></div>
        <div><p className="text-sm text-surface-container-high">Total Orders</p><p className="text-3xl font-bold">{orders.length}</p></div>
      </div>
      <div className="grid lg:grid-cols-4 gap-6 items-start">
        <aside className="panel">
          <h2 className="font-bold mb-4">Account Workspace</h2>
          <div className="bg-primary text-white rounded-lg p-3 text-sm font-semibold"><Icon name="inventory_2" /> My Orders</div>
          <button onClick={() => onNavigate("cart")} className="text-primary text-sm p-3"><Icon name="shopping_cart" /> Shopping Cart</button>
        </aside>
        <section className="lg:col-span-3 space-y-4">
          <div className="panel flex flex-wrap gap-3 items-center justify-between">
            <h2 className="text-xl font-bold">Order History</h2>
            <label className="text-sm">Status <select className="ml-2 bg-surface-container-low p-2 rounded-lg" value={filter} onChange={e => setFilter(e.target.value)}><option>All</option><option>Processing</option><option>Shipped</option><option>Delivered</option></select></label>
          </div>
          {loading && <p className="panel">Loading orders...</p>}
          {error && <p role="alert" className="panel text-red-700">{error}</p>}
          {!loading && !error && visibleOrders.length === 0 && <div className="panel text-center py-10"><p>No orders found.</p><button className="secondary-button mt-4" onClick={() => onNavigate("cart")}>Go to Cart</button></div>}
          {visibleOrders.map(order => (
            <article className="panel" key={order.id}>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-surface-container pb-4">
                <div><p className="text-xs text-on-surface-variant">ORDER NUMBER</p><h3 className="font-bold text-lg">APX-{order.id}</h3></div>
                <div><p className="text-xs text-on-surface-variant">DATE PLACED</p><p className="text-sm font-semibold">{order.date}</p></div>
                <div><p className="text-xs text-on-surface-variant">TOTAL</p><p className="font-bold text-primary">${order.total.toFixed(2)}</p></div>
                <span className={order.status === "Delivered" ? "bg-green-100 text-green-800 rounded-full px-3 py-1 text-xs font-semibold" : "bg-secondary-container text-secondary rounded-full px-3 py-1 text-xs font-semibold"}>{order.status}</span>
              </div>
              {order.items.map(item => <div className="flex items-center gap-4 mt-4" key={item.id}><div className="product-image small-product">{item.image ? <img src={item.image} alt={item.name} className="w-full h-full object-contain rounded-lg" onError={event => { if (!event.currentTarget.src.endsWith("/unavailable.svg")) event.currentTarget.src = "/product-images/unavailable.svg"; }} /> : <Icon name={item.icon || "shopping_bag"} />}</div><div className="flex-1"><p className="font-semibold text-sm">{item.name}</p><p className="text-xs text-on-surface-variant">Quantity: {item.quantity}</p></div><span className="text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</span></div>)}
              {selectedId === order.id && <div className="mt-4 bg-surface-container-low rounded-lg p-4 text-sm space-y-2"><p><strong>Delivery address:</strong> {order.address}</p><p><strong>Payment:</strong> {order.payment}</p><p><strong>Shipping:</strong> ${order.shipping.toFixed(2)}</p><p><strong>Status:</strong> {order.status} (demo)</p></div>}
              <button onClick={() => setSelectedId(selectedId === order.id ? null : order.id)} className="secondary-button mt-5">{selectedId === order.id ? "Hide Details" : "View Order Details"}</button>
            </article>
          ))}
        </section>
      </div>
    </>
  );
}

export default MyOrders;
