import { useState } from "react";
import { findUser, createUser, updateUser } from "../api/accountApi.js";

function useAuth() {
  const [user, setUser] = useState(null);

  async function login(email, password) {
    const account = await findUser(email);
    if (!account || account.password !== password) {
      throw new Error("Incorrect email or password.");
    }
    setUser(account);
  }

  async function register(details) {
    const account = await findUser(details.email);
    if (account) {
      throw new Error("This email is already registered.");
    }
    const newUser = await createUser(details);
    setUser(newUser);
  }

  async function saveProfile(details) {
    const updatedUser = await updateUser(user.id, details);
    setUser(updatedUser);
  }

  function logout() {
    setUser(null);
  }

  return { user, login, register, saveProfile, logout };
}

export default useAuth;
