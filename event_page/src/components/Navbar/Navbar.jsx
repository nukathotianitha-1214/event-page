import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>LearnHub</h2>

      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/events">Events</a></li>
        <li><a href="/courses">Courses</a></li>
  
        <li><a href="/user-login">User Login</a></li>
        <li><a href="/create-account">Create Account</a></li>
      </ul>

      <div>
        <button className="btn">Sign Up</button>
        <button className="btn login">Login</button>
      </div>
    </nav>
  );
}

export default Navbar;