import { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      setSuccess("⚠️ Please fill out all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setSuccess("⚠️ Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setSuccess("");

    // simulate sending message
    setTimeout(() => {
      setLoading(false);
      setSuccess(`✅ Thank you, ${name}! Your message has been sent.`);
      setName("");
      setEmail("");
      setMessage("");
    }, 1500);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setSuccess("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f9fafb, #eef2f3)", // soft light gray gradient
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          maxWidth: "550px",
          width: "100%",
          background: "#e6f2ff", // 🌟 soft light blue
          borderRadius: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: "30px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#004080" }}>
          Contact Us
        </h2>

        {success && (
          <p
            style={{
              background: success.startsWith("✅") ? "#d4edda" : "#fff3cd",
              color: success.startsWith("✅") ? "#155724" : "#856404",
              padding: "10px",
              borderRadius: "8px",
              marginBottom: "15px",
              textAlign: "center",
            }}
          >
            {success}
          </p>
        )}

        {loading && (
          <p style={{ textAlign: "center", color: "#333" }}>
            ⏳ Sending your message...
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "500" }}>
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                outline: "none",
                background: "white",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "500" }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                outline: "none",
                background: "white",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "500" }}>
              Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                minHeight: "100px",
                outline: "none",
                background: "white",
              }}
              maxLength="500"
            />
            <small style={{ color: "#555" }}>{message.length}/500</small>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              type="submit"
              style={{
                flex: 1,
                padding: "12px",
                background: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              style={{
                flex: 1,
                padding: "12px",
                background: "#6c757d",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
