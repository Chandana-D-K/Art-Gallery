import { useState } from 'react';
import { artworks } from '../data/artworks'; // Import all artworks
import ArtCard from '../components/ArtCard';

const Gallery = () => {
  const [search, setSearch] = useState(''); // For search input

  // Filter artworks based on search input
  const filteredArtworks = artworks.filter(
    art =>
      art.title.toLowerCase().includes(search.toLowerCase()) ||
      art.artist.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center' }}>Art Gallery</h2>

      {/* Search Input */}
      <div style={{ textAlign: 'center', margin: '20px 0' }}>
        <input
          type="text"
          placeholder="Search by title or artist..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            padding: '10px',
            width: '300px',
            borderRadius: '5px',
            border: '1px solid #ccc',
          }}
        />
      </div>

      {/* Artworks Grid */}
      <div
        className="art-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '20px',
        }}
      >
        {filteredArtworks.map((art, idx) => (
          <ArtCard key={idx} {...art} />
        ))}
      </div>

      {/* No results message */}
      {filteredArtworks.length === 0 && (
        <p style={{ textAlign: 'center', marginTop: '50px' }}>
          No artworks found.
        </p>
      )}
    </div>
  );
};

export default Gallery;
