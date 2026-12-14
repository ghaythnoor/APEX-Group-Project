import { useLocation, useNavigate } from "react-router-dom";

const paths = {
  "home": "/",
  "all-products": "/products",
  "categories": "/categories"
};

export default function usePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const page = Object.keys(paths).find(name => paths[name] === location.pathname) || "home";

  function setPage(name) {
    navigate(paths[name] || paths["home"]);
  }

  return [page, setPage];
}
