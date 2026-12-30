
import { useEffect, useState } from 'react';
import './BootScreen.css';

const bootMessages = [
  'Initializing QUAYUM.OS environment',
  'Loading core system modules',
  'Verifying security protocols',
  'Establishing network services',
  'Preparing user interface',
  'System initialization complete',
];

function BootScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const duration = 4200;
    const intervalTime = 50;
    const increment = (intervalTime / duration) * 100;

    const timer = setInterval(() => {
      setProgress((current) => {
        const next = Math.min(current + increment, 100);
        const nextMessage = Math.min(
          Math.floor((next / 100) * bootMessages.length),
          bootMessages.length - 1
        );

        setMessageIndex(nextMessage);
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress < 100) return;

    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 1200);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 2100);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [progress, onComplete]);

  return (
    <div className={`boot-screen-content ${isExiting ? 'boot-screen-exit' : ''}`}>
      <div className="boot-center">

        <div className="boot-system-label">
          PERSONAL PORTFOLIO SYSTEM
        </div>

        <h1 className="boot-logo">
          QUAYUM<span>.OS</span>
        </h1>

        <p className="boot-version">
          SYSTEM VERSION 1.0.0
        </p>

        <div className="boot-loading-section">
          <div className="boot-message">
            <span className="boot-status-dot"></span>
            {bootMessages[messageIndex]}
          </div>

          <div className="boot-progress-track">
            <div
              className="boot-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="boot-progress-info">
            <span>INITIALIZING</span>
            <span>{Math.floor(progress)}%</span>
          </div>
        </div>

        {progress >= 100 && (
          <p className="boot-complete">
            SYSTEM INITIALIZED
          </p>
        )}
      </div>

      <div className="boot-screen-footer">
        <span>QUAYUM.OS</span>
        <span>BUILT WITH PURPOSE.</span>
      </div>
    </div>
  );
}

export default BootScreen;

