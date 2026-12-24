import './Terminal.css';
import { useEffect, useState, useRef } from 'react';

const bootMessages = [
  'Initializing digital environment...',
  'Loading security modules...',
  'Establishing network connections...',
  'SYSTEM ONLINE.',
  'Welcome, visitor.',
];

function Terminal({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [command, setCommand] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);

  const inputRef = useRef(null);


  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines((current) => {
        return Math.min(current + 1, bootMessages.length);
      });
    }, 1300);

    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    if (visibleLines === bootMessages.length) {
      onComplete();
    }
  }, [visibleLines, onComplete]);



  const handleCommand = (e) => {
    e.preventDefault();

    const enteredCommand = command.trim().toLowerCase();

    if (!enteredCommand) return;

    if (enteredCommand === 'clear') {
      setCommandHistory([]);
      setCommand('');
      return;
    }

    let response;

    switch (enteredCommand) {
      case 'help':
        response = 'Available commands: help, whoami, clear';
        break;

      case 'whoami':
        response =
          'Abdulquayum Alimi | Software Developer | Cybersecurity Enthusiast';
        break;

      default:
        response = `Command not found: ${enteredCommand}. Type "help" for available commands.`;
    }

    setCommandHistory((previous) => [
      ...previous,
      { command: enteredCommand, response },
    ]);

    setCommand('');
  };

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

        {commandHistory.map((entry, index) => (
          <div key={index}>
            <p>
              <span className="terminal-prompt">➜</span>
              {entry.command}
            </p>

            <p className="terminal-output">
              {entry.response}
            </p>
          </div>
        ))}

        <form
          className="terminal-input-line"
          onSubmit={handleCommand}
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
  );
}

export default Terminal;
