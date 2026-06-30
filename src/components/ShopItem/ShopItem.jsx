import { useState } from "react";
import styles from "./ShopItem.module.css";

const ShopItem = ({ product, addToCart }) => {
  const [quantity, setQuantity] = useState(0);

  return (
    <div className={styles.container}>
      <img src={product.image} alt="product image" />
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.category}>{product.category}</p>
      <p className={styles.description}>{product.description}</p>
      <p className={styles.price}>${product.price}</p>
      <div className={styles.rating}>
        <p>⭐ {product.rating.rate}</p>
        <p>({product.rating.count})</p>
      </div>

      <div className={styles.quantityRow}>
        <button
          onClick={() =>
            setQuantity((p) => {
              if (p > 0) return p - 1;
              return p;
            })
          }
        >
          -
        </button>
        <input
          type="number"
          name="quantity"
          id="quantity"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          min="1"
        />
        <button onClick={() => setQuantity((p) => p + 1)}>+</button>
      </div>

      <button
        className={styles.addToCart}
        onClick={() => addToCart(product, quantity)}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ShopItem;
