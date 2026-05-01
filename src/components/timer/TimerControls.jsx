import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';
import Button from '../common/Button';
import './TimerCantrol.css';

const TimerControls = ({ isRunning, onStart, onPause, onReset, isComplete }) => {
  return (
    <div className="timer-controls">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {isRunning ? (
          <Button
            variant="secondary"
            size="large"
            icon={Pause}
            onClick={onPause}
          >
            Pause
          </Button>
        ) : (
          <Button
            variant="primary"
            size="large"
            icon={Play}
            onClick={onStart}
            disabled={isComplete}
          >
            {isComplete ? 'Complete!' : 'Start'}
          </Button>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Button
          variant="ghost"
          size="large"
          icon={RotateCcw}
          onClick={onReset}
        >
          Reset
        </Button>
      </motion.div>
    </div>
  );
};

export default TimerControls;
