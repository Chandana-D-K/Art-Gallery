function About() {
  return (
    <div className="about-page" style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#2c3e50" }}>
        About Our Online Art Gallery
      </h2>

      {/* Mission */}
      <section 
        className="about-section" 
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "15px",
          marginBottom: "25px",
          padding: "20px",
          borderRadius: "12px",
          backgroundColor: "#fdfdfd",
          transition: "transform 0.3s, box-shadow 0.3s",
        }}
      >
        <img 
          src="https://cdn-icons-png.flaticon.com/512/2910/2910764.png" 
          alt="Mission Icon" 
          style={{ width: "50px", height: "50px" }}
        />
        <div>
          <h3>Our Mission</h3>
          <p>
            At <strong>Art Gallery</strong>, we believe art has the power to inspire, connect, and transform lives. 
            Our mission is to bring beautiful artworks from talented artists worldwide directly to your screen, 
            making art accessible and enjoyable for everyone.
          </p>
        </div>
      </section>

      {/* What We Offer */}
      <section 
        className="about-section" 
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "15px",
          marginBottom: "25px",
          padding: "20px",
          borderRadius: "12px",
          backgroundColor: "#f9f9ff",
          transition: "transform 0.3s, box-shadow 0.3s",
        }}
      >
        <img 
          src="https://cdn-icons-png.flaticon.com/512/2965/2965269.png" 
          alt="Gallery Icon" 
          style={{ width: "50px", height: "50px" }}
        />
        <div>
          <h3>What We Offer</h3>
          <p>
            Explore a wide variety of artworks, from contemporary paintings to digital illustrations. 
            Our platform allows you to:
          </p>
          <ul>
            <li>Discover unique pieces curated from emerging and established artists</li>
            <li>Add artworks to your collection via our simple cart system</li>
            <li>Learn about the artists and their inspiration behind each piece</li>
            <li>Enjoy a smooth, interactive browsing experience</li>
          </ul>
        </div>
      </section>

      {/* Meet Our Artists */}
      <section 
        className="about-section" 
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "15px",
          padding: "20px",
          borderRadius: "12px",
          backgroundColor: "#f0fdf4",
          transition: "transform 0.3s, box-shadow 0.3s",
        }}
      >
        <img 
          src="https://cdn-icons-png.flaticon.com/512/616/616408.png" 
          alt="Artist Icon" 
          style={{ width: "50px", height: "50px" }}
        />

        <div>
          <h3>Meet Our Artists</h3>
          <p>
            We collaborate with passionate artists from all over the globe. Each artwork tells a story, 
            whether it's a serene landscape, a vibrant abstract, or a digital masterpiece. Our artists bring 
            creativity, emotion, and skill to every piece, ensuring our gallery is full of inspiration for every visitor.
          </p>
        </div>
      </section>

      {/* Quote */}
      <section style={{ marginTop: "30px", fontStyle: "italic", textAlign: "center" }}>
        <p>“Art enables us to find ourselves and lose ourselves at the same time.” – Thomas Merton</p>
      </section>

      {/* Inline hover effect */}
      <style>
        {`
          .about-section:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
          }
          .about-page h3 {
            color: #2c3e50;
          }
          .about-page p, .about-page li {
            color: #555;
          }
        `}
      </style>
    </div>
  );
}

export default About;
