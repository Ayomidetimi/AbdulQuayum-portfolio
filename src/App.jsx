import { useState } from 'react';
import './App.css';
import { useCallback } from 'react';
import ThreeBackground from './components/ThreeBackground';
import Terminal from './components/terminal';

function App() {
  const [systemReady, setSystemReady] = useState(false);
  const [activeWindow, setActiveWindow] = useState('about');

  const handleBootComplete = useCallback(() => {
  setSystemReady(true);
}, []);

  return (
    <main>
      <div className="three-background">
        <ThreeBackground />
      </div>

      {!systemReady ? (
        <div className="boot-screen">
          <Terminal onComplete={handleBootComplete} />
        </div>
      ) : (
        <div className="desktop">
          <header className="desktop-header">
            <p className="system-name">QUAYUM.OS</p>
            <p className="system-status">SYSTEM ONLINE</p>
          </header>

          <section className="desktop-content">
            <div className="welcome">
              <p>PERSONAL PORTFOLIO SYSTEM</p>
              <h1>Welcome, I'm Abdulquayum.</h1>
              <p>
                Software Developer | Cybersecurity Enthusiast
              </p>
            </div>

            <div className="desktop-icons">
              {['about', 'projects', 'skills', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveWindow(item)}
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="desktop-window">
              <div className="window-header">
                <span>{activeWindow.toUpperCase()}</span>
                <span>QUAYUM.OS</span>
              </div>

              <div className="window-content">
                <h2>{activeWindow}</h2>
                <p>
                  This workspace is being configured.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
