const API = "/api/orders";

export async function getOrders(userId) {
  const response = await fetch(API + "?userId=" + userId);
  if (!response.ok) throw new Error("Could not load orders.");
  return response.json();
}

export async function createOrder(order) {
  const response = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order)
  });
  if (!response.ok) throw new Error("Could not place order.");
  return response.json();
}
