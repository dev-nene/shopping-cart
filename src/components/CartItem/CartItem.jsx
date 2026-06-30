import { useState } from "react";
import styles from "./CartItem.module.css";

const CartItem = ({ product, updateCartQuantity, removeFromCart }) => {
  const [quantity, setQuantity] = useState(product.quantity);

  return (
    <div className={styles.container}>
      <img src={product.image} alt={product.title} className={styles.image} />

      <div className={styles.info}>
        <p className={styles.title}>{product.title}</p>
        <p className={styles.description}>{product.description}</p>
        <p className={styles.price}>${product.price}</p>
      </div>

      <div className={styles.controls}>
        <input
          type="number"
          className={styles.input}
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button
          className={styles.updateBtn}
          onClick={() => updateCartQuantity(product.id, Number(quantity))}
        >
          Update
        </button>
        <button
          className={styles.removeBtn}
          onClick={() => removeFromCart(product.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
