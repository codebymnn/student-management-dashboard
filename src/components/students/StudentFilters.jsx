import PropTypes from 'prop-types';
import { CLASS_OPTIONS, SORT_OPTIONS, STATUS_OPTIONS } from '../../utils/constants';

function StudentFilters({ filters, onChange, onReset }) {
  return (
    <div className="filters-grid">
      <div className="field-group">
        <label htmlFor="classFilter">Class</label>
        <select id="classFilter" name="className" value={filters.className} onChange={onChange}>
          <option value="">All Classes</option>
          {CLASS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="field-group">
        <label htmlFor="statusFilter">Status</label>
        <select id="statusFilter" name="status" value={filters.status} onChange={onChange}>
          <option value="">All Status</option>
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="field-group">
        <label htmlFor="sortFilter">Sort By</label>
        <select id="sortFilter" name="sortBy" value={filters.sortBy} onChange={onChange}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      <button className="ghost-button" type="button" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}

StudentFilters.propTypes = {
  filters: PropTypes.shape({
    className: PropTypes.string,
    status: PropTypes.string,
    sortBy: PropTypes.string,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};

export default StudentFilters;
