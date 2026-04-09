const Events = () => {
  const events = [
    {
      id: 1,
      title: "Modern Art Exhibition",
      date: "October 15, 2025",
      location: "New York Art Center",
      description:
        "A showcase of modern and contemporary artists pushing the boundaries of creativity.",
      image: "https://picsum.photos/600/400?random=1",
    },
    {
      id: 2,
      title: "Impressionist Masters",
      date: "November 3, 2025",
      location: "Paris Fine Arts Museum",
      description:
        "Step into the world of Monet, Renoir, and Degas with an immersive experience.",
      image: "https://picsum.photos/600/400?random=2",
    },
    {
      id: 3,
      title: "Local Artists Showcase",
      date: "December 1, 2025",
      location: "Community Gallery Hall",
      description:
        "Discover the hidden talents of upcoming artists from your local community.",
      image: "https://picsum.photos/600/400?random=3",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f9fafb, #eef2f3)",
        padding: "40px 20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "30px",
          fontSize: "2rem",
          color: "#333",
        }}
      >
        Upcoming Events
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {events.map((event) => (
          <div
            key={event.id}
            style={{
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              height: "260px",
              backgroundImage: `url(${event.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "20px",
              color: "white",
              textShadow: "1px 1px 4px rgba(0,0,0,0.7)",
            }}
          >
            <h3
              style={{
                marginBottom: "5px",
                fontSize: "1.3rem",
                color: "#f8f1a1", // 🌟 soft light yellow for title
              }}
            >
              {event.title}
            </h3>
            <p style={{ margin: "2px 0", fontWeight: "500" }}>📅 {event.date}</p>
            <p style={{ margin: "2px 0", fontWeight: "500" }}>📍 {event.location}</p>
            <p style={{ marginTop: "5px", fontSize: "0.9rem" }}>{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
