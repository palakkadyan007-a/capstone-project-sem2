import { useState, useEffect, useRef, useCallback } from 'react';

export const useTimer = (initialTime = 25 * 60) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const [totalTime, setTotalTime] = useState(initialTime);
  const intervalRef = useRef(null);

  const tick = useCallback(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) {
        setIsRunning(false);
        return 0;
      }
      return prev - 1;
    });
  }, []);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(tick, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, tick]);

  const start = useCallback(() => {
    if (timeLeft > 0) {
      setIsRunning(true);
    }
  }, [timeLeft]);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(totalTime);
  }, [totalTime]);

  const setDuration = useCallback((minutes) => {
    const seconds = minutes * 60;
    setTotalTime(seconds);
    setTimeLeft(seconds);
    setIsRunning(false);
  }, []);

  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  const elapsedTime = totalTime - timeLeft;

  return {
    timeLeft,
    isRunning,
    progress,
    elapsedTime,
    totalTime,
    start,
    pause,
    reset,
    setDuration,
    isComplete: timeLeft === 0
  };
};
