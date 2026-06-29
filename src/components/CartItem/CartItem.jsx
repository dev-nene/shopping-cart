import { useState } from "react";

const CartItem = ({ product, updateCartQuantity, removeFromCart }) => {
  const [quantity, setQuantity] = useState(product.quantity);

  return (
    <div>
      <img src={product.image} />
      <p>{product.title}</p>
      <p>{product.description}</p>
      <p>{product.quantity}</p>
      <input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <button onClick={() => updateCartQuantity(product.id, Number(quantity))}>
        Update Quantity
      </button>
      <button onClick={() => removeFromCart(product.id)}>
        Remove From Cart
      </button>
    </div>
  );
};

export default CartItem;
