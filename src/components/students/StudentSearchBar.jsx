import { IoSearchOutline } from 'react-icons/io5';
import PropTypes from 'prop-types';

function StudentSearchBar({ value, onChange, placeholder = 'Search by name, roll or email' }) {
  return (
    <div className="search-input">
      <IoSearchOutline />
      <input type="text" value={value} onChange={onChange} placeholder={placeholder} />
    </div>
  );
}

StudentSearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};

export default StudentSearchBar;
