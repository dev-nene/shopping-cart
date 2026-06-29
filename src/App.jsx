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

  function updateCartQuantity(id, newQuantity) {
    setCart({
      ...cart,
      [id]: { ...cart[id], quantity: newQuantity },
    });
  }

  function removeFromCart(id) {
    const { [id]: removed, ...rest } = cart;
    setCart(rest);
  }

  return (
    <>
      <NavBar cart={cart} />
      <Outlet
        context={{ addToCart, cart, updateCartQuantity, removeFromCart }}
      />
    </>
  );
}

export default App;
