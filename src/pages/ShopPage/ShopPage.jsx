import { useEffect, useState } from "react";
import ShopItem from "../../components/ShopItem/ShopItem";

export default function ShopPage() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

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
      {items.map((item) => {
        return <ShopItem key={item.id} product={item} addToCart={null} />;
      })}
    </>
  );
}
