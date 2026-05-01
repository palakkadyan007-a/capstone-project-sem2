import { motion } from 'framer-motion';
import './Loading.css';

const Loading = ({ size = 'medium', text = '' }) => {
  return (
    <div className={`loading-container loading-${size}`}>
      <motion.div
        className="loading-spinner"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      {text && <p className="loading-text">{text}</p>}
    </div>
  );
};

export default Loading;
