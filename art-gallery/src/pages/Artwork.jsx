import { useParams, useNavigate } from 'react-router-dom';
import { artworks } from '../data/artworks';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';


const Artwork = () => {
  const { title } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const art = artworks.find(a => a.title === decodeURIComponent(title));

  if (!art) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Artwork not found.</p>;

  return (
    <div className="artwork-detail" style={{ padding: '20px', textAlign: 'center' }}>
      <img src={art.image} alt={art.title} style={{ maxWidth: '400px', width: '100%', borderRadius: '10px' }} />
      <h2>{art.title}</h2>
      <p><strong>Artist:</strong> {art.artist}</p>
      <p>{art.description}</p>
      <p><strong>Price:</strong> ${art.price}</p>
      <button
        onClick={() => {
          addToCart(art);
          alert("Added successfully!");
        }}
        style={{ padding: '10px 15px', margin: '10px', cursor: 'pointer' }}
      >
        🛒 Add to Cart
      </button>

      <button onClick={() => navigate(-1)} style={{ padding: '10px 15px', margin: '10px', cursor: 'pointer' }}>Back</button>
    </div>
  );
};

export default Artwork;
