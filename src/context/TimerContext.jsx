import { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const TimerContext = createContext();

export const TimerProvider = ({ children }) => {
  const [settings, setSettings] = useLocalStorage('focus-tracker-settings', {
    focusDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
    sessionsUntilLongBreak: 4,
    autoStartBreaks: false,
    soundEnabled: true,
    dailyGoal: 120 // minutes
  });

  const [currentSession, setCurrentSession] = useState({
    type: 'focus', // 'focus', 'shortBreak', 'longBreak'
    taskId: null,
    category: 'work'
  });

  const [completedPomodoros, setCompletedPomodoros] = useLocalStorage(
    'focus-tracker-pomodoros-today',
    { date: new Date().toISOString().split('T')[0], count: 0 }
  );

  const updateSettings = useCallback((updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  }, [setSettings]);

  const setSessionTask = useCallback((taskId, category) => {
    setCurrentSession((prev) => ({ ...prev, taskId, category }));
  }, []);

  const setSessionType = useCallback((type) => {
    setCurrentSession((prev) => ({ ...prev, type }));
  }, []);

  const incrementPomodoros = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    setCompletedPomodoros((prev) => {
      if (prev.date !== today) {
        return { date: today, count: 1 };
      }
      return { ...prev, count: prev.count + 1 };
    });
  }, [setCompletedPomodoros]);

  const getDurationForType = useCallback((type) => {
    switch (type) {
      case 'shortBreak':
        return settings.shortBreakDuration;
      case 'longBreak':
        return settings.longBreakDuration;
      default:
        return settings.focusDuration;
    }
  }, [settings]);

  const value = {
    settings,
    updateSettings,
    currentSession,
    setSessionTask,
    setSessionType,
    completedPomodoros: completedPomodoros.count,
    incrementPomodoros,
    getDurationForType
  };

  return (
    <TimerContext.Provider value={value}>
      {children}
    </TimerContext.Provider>
  );
};

export const useTimerSettings = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimerSettings must be used within a TimerProvider');
  }
  return context;
};
