import { NavLink } from "react-router-dom";
export default function Header() {
  return (
    <nav className="navbar">
      <NavLink 
        to="/" 
        end
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Home
      </NavLink>
      <NavLink 
        to="/product"
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Product
      </NavLink>
      <NavLink 
        to="/detail"
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Detail
      </NavLink>
    </nav>
  );
}
