import "./App.css";
import logo from "./assets/netflix-logo.png";
import bg from "./assets/netflix-bg.jpg";

function App() {
  return (
    <div
      className="hero"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="overlay">

        <nav className="navbar">
          <img src={logo} alt="Netflix Logo" className="logo" />

          <button className="signin">
            Sign In
          </button>
        </nav>

        <div className="content">

          <h1>
            Unlimited movies, TV shows,
            <br />
            and more.
          </h1>

          <h2>Starts at Rs. 250. Cancel anytime.</h2>

          <p>
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          <div className="email-area">

            <input
              type="email"
              placeholder="Email address"
            />

            <button>
              Get Started &gt;
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default App;