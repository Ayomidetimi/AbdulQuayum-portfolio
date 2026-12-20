import './Navbar.css';

function Navbar() {
  return (
    <nav>
      <div className="logo">
        AA<span>.</span>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-button">
        Let's Talk ↗
      </a>
    </nav>
  );
}

export default Navbar;
