import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { createItem, getList } from "../api/api";

const AuthContext = createContext(null);

function withoutPassword(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage("jotter-user", null);

  async function login(username, password) {
    const matches = await getList("users", { username });
    const found = matches[0];
    if (!found || found.password !== password) return null;
    setUser(withoutPassword(found));
    return found;
  }

  async function isUsernameTaken(username) {
    const matches = await getList("users", { username });
    return matches.length > 0;
  }

  async function signUp(newUser) {
    const created = await createItem("users", newUser);
    setUser(withoutPassword(created));
    return created;
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, signUp, isUsernameTaken, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
