import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Coffee, Brain, Battery } from 'lucide-react';
import { useTimerSettings } from '../../context/TimerContext';
import Timer from './Timer';
import Button from '../common/Button';
import { fetchMotivationalQuote } from '../../services/quoteApi';
import './FocusMode.css';

const FocusMode = ({ isOpen, onClose }) => {
  const { currentSession, setSessionType, completedPomodoros, settings } = useTimerSettings();
  const [quote, setQuote] = useState(null);
  const [loadingQuote, setLoadingQuote] = useState(true);

  useEffect(() => {
    if (isOpen) {
      loadQuote();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const loadQuote = async () => {
    setLoadingQuote(true);
    const fetchedQuote = await fetchMotivationalQuote();
    setQuote(fetchedQuote);
    setLoadingQuote(false);
  };

  const handleSessionComplete = () => {
    // Determine next session type
    const nextPomodoro = completedPomodoros + 1;
    if (nextPomodoro % settings.sessionsUntilLongBreak === 0) {
      setSessionType('longBreak');
    } else {
      setSessionType('shortBreak');
    }
  };

  const sessionTypes = [
    { type: 'focus', icon: Brain, label: 'Focus' },
    { type: 'shortBreak', icon: Coffee, label: 'Short Break' },
    { type: 'longBreak', icon: Battery, label: 'Long Break' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="focus-mode-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="focus-mode-content"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button className="focus-mode-close" onClick={onClose}>
              <X size={24} />
            </button>

            <div className="session-type-selector">
              {sessionTypes.map(({ type, icon: Icon, label }) => (
                <button
                  key={type}
                  className={`session-type-btn ${
                    currentSession.type === type ? 'active' : ''
                  }`}
                  onClick={() => setSessionType(type)}
                >
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </div>

            <Timer onComplete={handleSessionComplete} />

            <div className="pomodoro-count">
              <span>🍅</span>
              <span>{completedPomodoros} pomodoros today</span>
            </div>

            {quote && (
              <motion.div
                className="quote-container"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <p className="quote-text">"{quote.content}"</p>
                <p className="quote-author">— {quote.author}</p>
              </motion.div>
            )}

            <Button variant="ghost" onClick={loadQuote} disabled={loadingQuote}>
              {loadingQuote ? 'Loading...' : 'New Quote'}
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FocusMode;
