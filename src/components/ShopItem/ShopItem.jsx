import { useState } from "react";
import styles from "./ShopItem.module.css"

const ShopItem = ({ product, addToCart }) => {
  const [quantity, setQuantity] = useState(0);

  return (
    <div className={styles.container}>
      <img src={product.image} alt="product image" />
      <h3>{product.title}</h3>
      <p>{product.category}</p>
      <p>{product.description}</p>
      <p>${product.price}</p>
      <div>
        <p>{product.rating.rate}</p>
        <p>{product.rating.count}</p>
      </div>

      <div>
        <input
          type="number"
          name="quantity"
          id="quantity"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          min="1"
        />
        <button onClick={() => setQuantity((p) => p + 1)}>+</button>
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
      </div>
      <button onClick={() => addToCart(product, quantity)}>Add to Cart</button>
    </div>
  );
};

export default ShopItem;
