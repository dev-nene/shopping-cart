import { useEffect, useState } from "react";
import ShopItem from "../../components/ShopItem/ShopItem";
import { useOutletContext } from "react-router";
import styles from "./ShopPage.module.css";

export default function ShopPage() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);
  const { addToCart } = useOutletContext();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const resp = await fetch("https://fakestoreapi.com/products");
        const data = await resp.json();
        console.log(data);
        setItems(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <>
      <h2>Shop Page</h2>
      <div className={styles.shopItemContainer}>
        {items.map((item) => {
          return (
            <ShopItem
              key={item.id}
              product={item}
              addToCart={addToCart}
            />
          );
        })}
      </div>
    </>
  );
}
