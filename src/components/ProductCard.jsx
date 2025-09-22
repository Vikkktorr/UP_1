
import { useState } from 'react';
import './ProductCard.css';

const ProductCard = (props) => { 
  const [quantity, setQuantity] = useState(0);

  const handleAddToCart = () => {
    setQuantity(prevQuantity => prevQuantity + 1);
  };

  return (
    <div className="product-card">
      <img 
        src={props.image} 
        alt={props.name}  
        className="product-image"
      />
      <div className="product-info">
        <h3 className="product-name">{props.name}</h3> 
        <p className="product-price">{props.price} руб.</p> 
        <div className="cart-controls">
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            Добавить в корзину
          </button>
          {quantity > 0 && (
            <span className="quantity-badge">
              {quantity}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;