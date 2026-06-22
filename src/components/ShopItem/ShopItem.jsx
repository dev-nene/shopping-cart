const ShopItem = ({product, addToCart}) => {

  return (
    <div>
      <img src={product.image} alt="product image" />
      <h3>{product.title}</h3>
      <p>{product.category}</p>
      <p>{product.description}</p>
      <p>${product.price}</p>
      <div>
        <p>{product.rating.rate}</p>
        <p>{product.rating.count}</p>
      </div>
    </div>
  )
}

export default ShopItem;
