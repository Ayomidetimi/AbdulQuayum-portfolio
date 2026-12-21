import './Terminal.css';
import { useEffect, useState, useRef } from 'react';

function Terminal() {

  const [visibleLines, setVisibleLines] = useState(0);
  const [command, setCommand] = useState('');
  const inputRef = useRef(null);

  const bootMessages = [
    'Initializing digital environment...',
    'Loading security modules...',
    'Establishing network connections...',
    'SYSTEM ONLINE.',
    'Welcome, visitor.',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines((current) => {
        if (current >= bootMessages.length) {
          clearInterval(interval);
          return current;
        }

        return current + 1;
      });
    }, 900);

    return () => clearInterval(interval);
  }, [bootMessages.length]);

  return (
    <div className="terminal">

      <div className="terminal-header">
        <div className="terminal-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <p>QUAYUM.OS — SYSTEM TERMINAL</p>
      </div>

      <div className="terminal-body">
        <p className="terminal-success">
          QUAYUM.OS [Version 1.0]
        </p>

        {bootMessages.slice(0, visibleLines).map((message, index) => (
          <p
            key={index}
            className={
              index === 3
                ? 'terminal-success'
                : index === 4
                  ? 'terminal-output'
                  : ''
            }
          >
            {index < 3 && (
              <span className="terminal-prompt">➜</span>
            )}

            {message}
          </p>
        ))}

        <div className="terminal-input-line">
          <form
            className="terminal-input-line"
            onSubmit={(e) => {
              e.preventDefault();
              console.log('Command entered:', command);
              setCommand('');
            }}
          >
            <span className="terminal-prompt">➜</span>

            <input
              ref={inputRef}
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="Enter a command..."
              autoComplete="off"
              spellCheck="false"
            />
          </form>
        </div>
      </div>
    </div>
  );
}

export default Terminal;
