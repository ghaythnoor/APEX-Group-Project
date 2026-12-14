import { useLocation, useNavigate } from "react-router-dom";

const paths = {
  "gaming-pcs": "/gaming-pcs",
  "gaming-accessories": "/gaming-accessories",
  "product-details": "/product-details"
};

export default function usePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const page = Object.keys(paths).find(name => paths[name] === location.pathname) || "gaming-pcs";

  function setPage(name) {
    navigate(paths[name] || paths["gaming-pcs"]);
  }

  return [page, setPage];
}
