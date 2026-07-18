import PropTypes from 'prop-types';
import { useEffect } from 'react';

function Toast({ message, type = 'success', isVisible, onClose }) {
  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(onClose, 2600);
    return () => clearTimeout(timer);
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className={`toast toast-${type}`} role="status" aria-live="polite">
      <span>{message}</span>
    </div>
  );
}

Toast.propTypes = {
  message: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['success', 'error']),
  isVisible: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Toast;
