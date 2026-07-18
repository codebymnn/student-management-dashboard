import PropTypes from 'prop-types';

function Button({ children, variant = 'primary', size = 'md', fullWidth = false, disabled = false, type = 'button', onClick }) {
  const classes = [`btn`, `btn-${variant}`, `btn-${size}`];
  if (fullWidth) classes.push('btn-full');
  if (disabled) classes.push('btn-disabled');

  return (
    <button className={classes.join(' ')} type={type} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  fullWidth: PropTypes.bool,
  disabled: PropTypes.bool,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  onClick: PropTypes.func,
};

export default Button;
