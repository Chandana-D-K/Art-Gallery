import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);

  if (cartItems.length === 0) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Your cart is empty.</p>;

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ width: '90%', maxWidth: '800px', margin: '40px auto' }}>
      <h2>Your Cart</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {cartItems.map((item, idx) => (
          <li key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: '15px', background: '#fff', padding: '10px', borderRadius: '8px' }}>
            <img src={item.image} alt={item.title} style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '5px', marginRight: '15px' }} />
            <div style={{ flex: 1 }}>
              <h4>{item.title}</h4>
              <p>{item.artist}</p>
            </div>
            <p>${item.price}</p>
            <button onClick={() => removeFromCart(item.title)} style={{ marginLeft: '15px', backgroundColor: '#f44336', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '5px' }}>Remove</button>
          </li>
        ))}
      </ul>
      <h3>Total: ${total}</h3>
    </div>
  );
};

export default Cart;
