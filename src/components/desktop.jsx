import './desktop.css'
import About from './About'

function Desktop({ activeWindow, setActiveWindow }) {
  return (
    <div className="desktop">
      <header className="desktop-header">
        <p className="system-name">QUAYUM.OS</p>

        <div className="system-status">
          <span className="status-indicator"></span>
          SYSTEM ONLINE
        </div>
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
            {activeWindow === 'about' ? (
              <About />
            ) : (
              <>
                <h2>{activeWindow}</h2>
                <p>This workspace is being configured.</p>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
export default Desktop