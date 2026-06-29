import { useOutletContext } from "react-router";
import CartItem from "../../components/CartItem/CartItem";

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart } = useOutletContext();
  return (
    <div>
      {Object.values(cart).map((cartItem) => (
        <CartItem
          key={cartItem.id}
          product = {cartItem}
          updateCartQuantity={updateCartQuantity}
          removeFromCart={removeFromCart}
        />
      ))}
    </div>
  );
}
