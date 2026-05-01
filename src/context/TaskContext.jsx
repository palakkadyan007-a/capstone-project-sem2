import { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId, getTodayDate } from '../utils/helpers';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useLocalStorage('focus-tracker-tasks', []);
  const [sessions, setSessions] = useLocalStorage('focus-tracker-sessions', []);

  // Add a new task
  const addTask = useCallback((task) => {
    const newTask = {
      id: generateId(),
      title: task.title,
      category: task.category || 'other',
      estimatedMinutes: task.estimatedMinutes || 25,
      completedMinutes: 0,
      isCompleted: false,
      createdAt: new Date().toISOString(),
      completedAt: null
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }, [setTasks]);

  // Update a task
  const updateTask = useCallback((id, updates) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      )
    );
  }, [setTasks]);

  // Delete a task
  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, [setTasks]);

  // Toggle task completion
  const toggleTaskComplete = useCallback((id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              isCompleted: !task.isCompleted,
              completedAt: !task.isCompleted ? new Date().toISOString() : null
            }
          : task
      )
    );
  }, [setTasks]);

  // Record a focus session
  const recordSession = useCallback((taskId, durationMinutes, category) => {
    const session = {
      id: generateId(),
      taskId,
      category,
      durationMinutes,
      date: getTodayDate(),
      timestamp: new Date().toISOString()
    };
    
    setSessions((prev) => [session, ...prev]);

    // Update task's completed minutes
    if (taskId) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === taskId
            ? { ...task, completedMinutes: task.completedMinutes + durationMinutes }
            : task
        )
      );
    }

    return session;
  }, [setSessions, setTasks]);

  // Get sessions for a specific date range
  const getSessionsByDateRange = useCallback((startDate, endDate) => {
    return sessions.filter((session) => {
      return session.date >= startDate && session.date <= endDate;
    });
  }, [sessions]);

  // Get today's total focus time
  const getTodayFocusTime = useCallback(() => {
    const today = getTodayDate();
    return sessions
      .filter((session) => session.date === today)
      .reduce((total, session) => total + session.durationMinutes, 0);
  }, [sessions]);

  // Get active (incomplete) tasks
  const activeTasks = tasks.filter((task) => !task.isCompleted);
  const completedTasks = tasks.filter((task) => task.isCompleted);

  const value = {
    tasks,
    sessions,
    activeTasks,
    completedTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    recordSession,
    getSessionsByDateRange,
    getTodayFocusTime
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};
