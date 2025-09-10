import { Link, useLocation } from "react-router-dom";
export default function CustomLink() {
  const location = useLocation();
  const isValid = location.pathname === "/home-page";   
  return (
    <div>
      {isValid ? (
        <Link to="/home-page">Go to HomePage</Link>
      ) : (
        <Link to="/not-found">Go to NotFound</Link>
      )}
    </div>
  );
}
