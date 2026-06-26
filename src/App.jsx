import { useState } from "react";
import "./App.css";
import NavBar from "./components/NavBar/NavBar";
import { Outlet } from "react-router";

function App() {
  const [cart, setCart] = useState({});

  function addToCart(product, quantity) {
    const id = product.id;
    if (cart[id]) {
      setCart({
        ...cart,
        [id]: { ...cart[id], quantity },
      });
    } else {
      setCart({
        ...cart,
        [id]: { ...product, quantity },
      });
    }
  }
  return (
    <>
      <NavBar cart={cart} />
      <Outlet context={{ addToCart, cart }} />
    </>
  );
}

export default App;
