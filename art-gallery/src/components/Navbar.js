import { Link } from "react-router-dom";
import "../stylee.css"; // make sure CSS is imported

function Navbar() {
  return (
    <nav>
      <div className="logo">Art Gallery</div>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/gallery">Gallery</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/cart">Cart</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/events">Events</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
