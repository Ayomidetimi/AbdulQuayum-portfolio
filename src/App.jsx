
import { useState, useCallback } from 'react';
import './App.css';

import ThreeBackground from './components/ThreeBackground';
import BootScreen from './components/BootScreen';
import Desktop from './components/desktop';

function App() {
  const [systemReady, setSystemReady] = useState(false);
  const [activeWindow, setActiveWindow] = useState('home');

  const handleBootComplete = useCallback(() => {
    setSystemReady(true);
  }, []);

  return (
    <main>
      {systemReady && (
        <div className="three-background">
          <ThreeBackground />
        </div>
      )}

      {!systemReady ? (
        <BootScreen onComplete={handleBootComplete} />
      ) : (
        <div className="portfolio-enter">
          <Desktop
            activeWindow={activeWindow}
            setActiveWindow={setActiveWindow}
          />
        </div>
      )}
    </main>
  );
}

export default App;
