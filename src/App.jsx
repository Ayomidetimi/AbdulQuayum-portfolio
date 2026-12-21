import './App.css';
import Navbar from './components/Navbar';
import ThreeBackground from './components/ThreeBackground';
import Terminal from './components/terminal';

function App() {
  return (
    <>
      <Navbar />

      <main id="home">

        <div className="three-background">
          <ThreeBackground />
        </div>


        <div className="hero-content">
          <div className="hero-intro">
            <p className="hero-label">
              HELLO, I'M
            </p>

            <h1>Abdulquayum Alimi</h1>

            <p className="hero-description">
              Software Developer | Cybersecurity Enthusiast
            </p>
          </div>

          <Terminal />
        </div>

      </main>
    </>
  );
}

export default App;
