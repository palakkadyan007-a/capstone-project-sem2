import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';
import Button from '../common/Button';
import './TakForm.css';

const categories = [
  { value: 'work', label: 'Work', emoji: '💼' },
  { value: 'study', label: 'Study', emoji: '📚' },
  { value: 'personal', label: 'Personal', emoji: '🏠' },
  { value: 'health', label: 'Health', emoji: '💪' },
  { value: 'creative', label: 'Creative', emoji: '🎨' },
  { value: 'other', label: 'Other', emoji: '📌' }
];

const TaskForm = ({ onTaskAdded }) => {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('work');
  const [estimatedMinutes, setEstimatedMinutes] = useState(25);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      category,
      estimatedMinutes
    });

    setTitle('');
    setCategory('work');
    setEstimatedMinutes(25);
    setIsExpanded(false);
    
    if (onTaskAdded) onTaskAdded();
  };

  return (
    <motion.form
      className="task-form"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="task-form-main">
        <input
          type="text"
          placeholder="What are you working on?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          className="task-input"
        />
        <Button type="submit" icon={Plus} disabled={!title.trim()}>
          Add
        </Button>
      </div>

      <motion.div
        className="task-form-options"
        initial={false}
        animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <div className="form-group">
          <label>Category</label>
          <div className="category-options">
            {categories.map((cat) => (
              <button
                key={cat.value}
                type="button"
                className={`category-option ${category === cat.value ? 'selected' : ''}`}
                onClick={() => setCategory(cat.value)}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Estimated Time</label>
          <div className="time-options">
            {[15, 25, 45, 60, 90].map((mins) => (
              <button
                key={mins}
                type="button"
                className={`time-option ${estimatedMinutes === mins ? 'selected' : ''}`}
                onClick={() => setEstimatedMinutes(mins)}
              >
                {mins}m
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.form>
  );
};

export default TaskForm;
