import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Circle, ListTodo } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';
import TaskItem from './TaskItem';
import './TaskList.css';

const TaskList = ({ onStartFocus }) => {
  const { activeTasks, completedTasks } = useTasks();
  const [showCompleted, setShowCompleted] = useState(false);

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <h3>
          <ListTodo size={20} />
          Tasks ({activeTasks.length})
        </h3>
        <button
          className={`show-completed-btn ${showCompleted ? 'active' : ''}`}
          onClick={() => setShowCompleted(!showCompleted)}
        >
          {showCompleted ? <CheckCircle size={18} /> : <Circle size={18} />}
          {completedTasks.length} completed
        </button>
      </div>

      <div className="task-list">
        <AnimatePresence mode="popLayout">
          {activeTasks.length === 0 && !showCompleted ? (
            <motion.div
              className="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p>No active tasks. Add one above!</p>
            </motion.div>
          ) : (
            activeTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onStartFocus={onStartFocus}
              />
            ))
          )}
        </AnimatePresence>
      </div>

      {showCompleted && completedTasks.length > 0 && (
        <motion.div
          className="completed-tasks"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <h4>Completed</h4>
          <div className="task-list">
            <AnimatePresence mode="popLayout">
              {completedTasks.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default TaskList;
