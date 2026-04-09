import { Link } from 'react-router-dom';

const ArtCard = ({ title, artist, image }) => (
  <Link to={`/artwork/${encodeURIComponent(title)}`}>
    <div className="art-card">
      <img src={image} alt={title} />
      <h4>{title}</h4>
      <p>{artist}</p>
    </div>
  </Link>
);

export default ArtCard;
