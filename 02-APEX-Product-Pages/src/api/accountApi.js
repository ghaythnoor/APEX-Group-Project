const API = "/api/users";

export async function findUser(email) {
  const response = await fetch(API + "?email=" + encodeURIComponent(email.trim().toLowerCase()));
  if (!response.ok) throw new Error("Could not load users.");
  const users = await response.json();
  return users[0];
}

export async function createUser(user) {
  const response = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
  if (!response.ok) throw new Error("Could not create account.");
  return response.json();
}

export async function updateUser(id, details) {
  const response = await fetch(API + "/" + id, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(details)
  });
  if (!response.ok) throw new Error("Could not save profile.");
  return response.json();
}
