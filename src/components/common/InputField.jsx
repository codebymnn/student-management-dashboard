import PropTypes from 'prop-types';

function InputField({ label, name, type = 'text', value, onChange, onBlur, error, placeholder, options = [], textarea = false, ...rest }) {
  const commonProps = {
    id: name,
    name,
    value,
    onChange,
    onBlur,
    placeholder,
    className: `input-field ${error ? 'input-error' : ''}`,
    ...rest,
  };

  return (
    <div className="field-group">
      {label ? <label htmlFor={name}>{label}</label> : null}
      {textarea ? (
        <textarea {...commonProps} rows={4} />
      ) : type === 'select' ? (
        <select {...commonProps}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input {...commonProps} type={type} />
      )}
      {error ? <span className="field-error">{error}</span> : null}
    </div>
  );
}

InputField.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  type: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func.isRequired,
  onBlur: PropTypes.func,
  error: PropTypes.string,
  placeholder: PropTypes.string,
  options: PropTypes.arrayOf(PropTypes.shape({ value: PropTypes.string, label: PropTypes.string })),
  textarea: PropTypes.bool,
};

export default InputField;
