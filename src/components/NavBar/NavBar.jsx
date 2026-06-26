import { NavLink } from "react-router";

function NavBar({ cart }) {
  const numberOfItems = Object.values(cart)
    .reduce((acc, curr) => acc + curr.quantity, 0);
  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/shop">Shop</NavLink>
      <NavLink to="/cart">Cart</NavLink>
      <div>{numberOfItems}</div>
    </nav>
  );
}

export default NavBar;
