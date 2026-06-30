import { NavLink } from "react-router";

import styles from "./NavBar.module.css";

function NavBar({ cart }) {
  const numberOfItems = Object.values(cart).reduce(
    (acc, curr) => acc + curr.quantity,
    0,
  );
  return (
    <nav>
      <div>
        <NavLink className={styles.navlink} to="/">
          Home
        </NavLink>
        <NavLink className={styles.navlink} to="/shop">
          Shop
        </NavLink>
        <NavLink className={styles.navlink} to="/cart">
          Cart
        </NavLink>
      </div>
      <div className={styles.cart}> {numberOfItems}</div>
    </nav>
  );
}

export default NavBar;
