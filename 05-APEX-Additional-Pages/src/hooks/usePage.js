import { useLocation, useNavigate } from "react-router-dom";

const paths = {
  "wishlist": "/wishlist",
  "about-us": "/about-us",
  "contact-us": "/contact-us"
};

export default function usePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const page = Object.keys(paths).find(name => paths[name] === location.pathname) || "wishlist";

  function setPage(name) {
    navigate(paths[name] || paths["wishlist"]);
  }

  return [page, setPage];
}
