import { useState, useCallback } from 'react';
import './App.css';
import ThreeBackground from './components/ThreeBackground';
import Terminal from './components/terminal';
import Desktop from './components/desktop';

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
        <Desktop 
          activeWindow={activeWindow} 
          setActiveWindow={setActiveWindow}
        />
      )}
    </main>
  );
}

export default App;
