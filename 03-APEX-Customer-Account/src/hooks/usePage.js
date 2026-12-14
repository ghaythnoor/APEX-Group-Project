import { useLocation, useNavigate } from "react-router-dom";

const paths = {
  "login": "/login",
  "register": "/register",
  "my-profile": "/my-profile"
};

export default function usePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const page = Object.keys(paths).find(name => paths[name] === location.pathname) || "login";

  function setPage(name) {
    navigate(paths[name] || paths["login"]);
  }

  return [page, setPage];
}
