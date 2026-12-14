import { useLocation, useNavigate } from "react-router-dom";

const paths = {
  "shopping-cart": "/shopping-cart",
  "checkout": "/checkout",
  "my-orders": "/my-orders"
};

export default function usePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const page = Object.keys(paths).find(name => paths[name] === location.pathname) || "shopping-cart";

  function setPage(name) {
    navigate(paths[name] || paths["shopping-cart"]);
  }

  return [page, setPage];
}
