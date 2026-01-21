import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../components/master.css";

function Master() {
  const location = useLocation();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const handleBtnclick = () => {
    navigate("/home", {
      state: { course: message }
    });
  };

  return (
    <div className="container">
      <div className="navbar">
        <Link to="/" state={{ course: message }}>Main</Link>
        <Link to="/home" state={{ course: message }}>Home</Link>
        <Link to="/about" state={{ course: message }}>About</Link>
        <Link to="/contact" state={{ course: message }}>Contact</Link>
      </div>

      <div className="card">
        <h1>Welcome to the Main Page 🚀</h1>

        <input
          type="text"
          placeholder="Enter your message here..."
          className="input-box"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            localStorage.setItem("msg", e.target.value);
          }}
        />

        <div>
          <button onClick={handleBtnclick} className="glass-btn">
            Go to home
          </button>
        </div>

        <p className="output">
          I'm belongs to — <span>{location.state?.course || "Nothing yet"}</span>
        </p>
      </div>
    </div>
  );
}

export default Master;
