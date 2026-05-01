import { motion } from 'framer-motion';
import './Card.css';

const Card = ({
  children,
  className = '',
  padding = 'medium',
  hover = false,
  onClick
}) => {
  return (
    <motion.div
      className={`card card-padding-${padding} ${hover ? 'card-hover' : ''} ${className}`}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hover ? { y: -4 } : {}}
    >
      {children}
    </motion.div>
  );
};

export default Card;
