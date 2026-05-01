import { useState } from 'react';
import TaskForm from '../components/tasks/TaskForm';
import TaskList from '../components/tasks/TaskList';
import FocusMode from '../components/timer/FocusMode';
import '../App.css';

const Home = () => {
  const [focusOpen, setFocusOpen] = useState(false);

  return (
    <div className="main-content">
      <TaskForm onTaskAdded={() => {}} />
      <TaskList onStartFocus={() => setFocusOpen(true)} />

      <FocusMode 
        isOpen={focusOpen} 
        onClose={() => setFocusOpen(false)} 
      />
    </div>
  );
};

export default Home;