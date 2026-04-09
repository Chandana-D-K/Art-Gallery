import { artworks } from '../data/artworks';
import ArtCard from '../components/ArtCard';

const Home = () => {
  // Take first 6 artworks as "featured"
  const featured = artworks.slice(0, 6);

  return (
    <div className="home">
      {/* Hero Section with background */}
      <section className="hero">
        <div className="hero-overlay">
          <h2>Welcome to the Online Art Gallery</h2>
          <p>Explore amazing artworks from world-renowned artists</p>
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="featured-artworks" style={{ padding: '40px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Featured Artworks</h3>
        <div
          className="art-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '20px',
          }}
        >
          {featured.map((art, idx) => (
            <ArtCard key={idx} {...art} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
