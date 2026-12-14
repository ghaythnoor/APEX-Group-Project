import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import usePage from "./hooks/usePage.js";
import useAuth from "./hooks/useAuth.js";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import MyProfile from "./pages/MyProfile.jsx";

export default function App() {
  const auth = useAuth();
  const [page, setPage] = usePage();
  function navigate(nextPage) { setPage(nextPage); window.scrollTo(0, 0); }
  function logout() { auth.logout(); setPage("login"); }
  return <>
    <Header page={page} user={auth.user} onNavigate={navigate} onLogout={logout} />
    <main className="container-page min-h-[65vh] py-8"><Routes>
          <Route path="/login" element={auth.user ? <Navigate to="/my-profile" replace /> : <Login onLogin={auth.login} onNavigate={navigate} />} />
          <Route path="/register" element={auth.user ? <Navigate to="/my-profile" replace /> : <Register onRegister={auth.register} onNavigate={navigate} />} />
          <Route path="/my-profile" element={auth.user ? <MyProfile key={auth.user.id} user={auth.user} onSave={auth.saveProfile} onLogout={logout} /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes></main>
    <Footer onNavigate={navigate} />
  </>;
}
