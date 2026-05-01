import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTimer } from '../../hooks/useTimer';
import { useTimerSettings } from '../../context/TimerContext';
import { useTasks } from '../../context/TaskContext';
import { formatTime } from '../../utils/helpers';
import TimerControls from './TimerControls';
import './Timer.css';

const Timer = ({ onComplete }) => {
  const { settings, currentSession, incrementPomodoros, getDurationForType } = useTimerSettings();
  const { recordSession } = useTasks();
  
  const duration = getDurationForType(currentSession.type);
  const {
    timeLeft,
    isRunning,
    progress,
    elapsedTime,
    start,
    pause,
    reset,
    setDuration,
    isComplete
  } = useTimer(duration * 60);

  // Update timer when duration changes
  useEffect(() => {
    setDuration(duration);
  }, [duration, setDuration]);

  // Handle timer completion
  useEffect(() => {
    if (isComplete && currentSession.type === 'focus') {
      const elapsedMinutes = Math.round(elapsedTime / 60);
      if (elapsedMinutes > 0) {
        recordSession(
          currentSession.taskId,
          elapsedMinutes,
          currentSession.category
        );
        incrementPomodoros();
      }
      
      if (settings.soundEnabled) {
        playNotificationSound();
      }
      
      if (onComplete) {
        onComplete();
      }
    }
  }, [isComplete]);

  const playNotificationSound = () => {
    const audio = new Audio('[assets.mixkit.co](https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3)');
    audio.volume = 0.5;
    audio.play().catch(() => {});
  };

  const circumference = 2 * Math.PI * 140;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const getSessionColor = () => {
    switch (currentSession.type) {
      case 'shortBreak':
        return '#10b981';
      case 'longBreak':
        return '#6366f1';
      default:
        return '#ef4444';
    }
  };

  return (
    <div className="timer-wrapper">
      <div className="timer-circle-container">
        <svg className="timer-svg" viewBox="0 0 300 300">
          {/* Background circle */}
          <circle
            cx="150"
            cy="150"
            r="140"
            fill="none"
            stroke="var(--bg-tertiary)"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <motion.circle
            cx="150"
            cy="150"
            r="140"
            fill="none"
            stroke={getSessionColor()}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 150 150)"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.5 }}
          />
        </svg>
        
        <div className="timer-display">
          <motion.span
            className="timer-time"
            key={timeLeft}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.1 }}
          >
            {formatTime(timeLeft)}
          </motion.span>
          <span className="timer-session-type">
            {currentSession.type === 'focus' ? 'Focus Time' : 
             currentSession.type === 'shortBreak' ? 'Short Break' : 'Long Break'}
          </span>
        </div>
      </div>

      <TimerControls
        isRunning={isRunning}
        onStart={start}
        onPause={pause}
        onReset={reset}
        isComplete={isComplete}
      />
    </div>
  );
};

export default Timer;
