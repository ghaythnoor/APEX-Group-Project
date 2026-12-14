import { useLocation, useNavigate } from "react-router-dom";

const paths = {
  "home": "/",
  "all-products": "/products",
  "categories": "/categories",
  "gaming-pcs": "/gaming-pcs",
  "gaming-accessories": "/gaming-accessories",
  "product-details": "/product-details",
  "login": "/login",
  "register": "/register",
  "my-profile": "/my-profile",
  "shopping-cart": "/shopping-cart",
  "checkout": "/checkout",
  "my-orders": "/my-orders",
  "wishlist": "/wishlist",
  "about-us": "/about-us",
  "contact-us": "/contact-us"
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
