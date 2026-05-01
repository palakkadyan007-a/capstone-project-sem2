import { motion } from 'framer-motion';
import { Check, Trash2, Play, Clock } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';
import { useTimerSettings } from '../../context/TimerContext';
import { formatMinutes, categoryColors } from '../../utils/helpers';
import './TaskItem.css';

const TaskItem = ({ task, onStartFocus }) => {
  const { toggleTaskComplete, deleteTask } = useTasks();
  const { setSessionTask } = useTimerSettings();

  const handleStartFocus = () => {
    setSessionTask(task.id, task.category);
    if (onStartFocus) onStartFocus();
  };

  const progress = task.estimatedMinutes > 0
    ? Math.min((task.completedMinutes / task.estimatedMinutes) * 100, 100)
    : 0;

  return (
    <motion.div
      className={`task-item ${task.isCompleted ? 'completed' : ''}`}
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      whileHover={{ scale: 1.01 }}
    >
      <button
        className={`task-checkbox ${task.isCompleted ? 'checked' : ''}`}
        onClick={() => toggleTaskComplete(task.id)}
        style={{ borderColor: categoryColors[task.category] }}
      >
        {task.isCompleted && <Check size={14} />}
      </button>

      <div className="task-content">
        <div className="task-header">
          <span className="task-title">{task.title}</span>
          <span
            className="task-category"
            style={{ background: `${categoryColors[task.category]}20`, color: categoryColors[task.category] }}
          >
            {task.category}
          </span>
        </div>

        <div className="task-meta">
          <span className="task-time">
            <Clock size={14} />
            {formatMinutes(task.completedMinutes)} / {formatMinutes(task.estimatedMinutes)}
          </span>
          <div className="task-progress-bar">
            <motion.div
              className="task-progress-fill"
              style={{ background: categoryColors[task.category] }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>

      <div className="task-actions">
        {!task.isCompleted && (
          <button
            className="task-action-btn focus-btn"
            onClick={handleStartFocus}
            title="Start focus session"
          >
            <Play size={18} />
          </button>
        )}
        <button
          className="task-action-btn delete-btn"
          onClick={() => deleteTask(task.id)}
          title="Delete task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </motion.div>
  );
};

export default TaskItem;
