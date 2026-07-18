import PropTypes from 'prop-types';
import { IoCreateOutline, IoTrashOutline } from 'react-icons/io5';

function StudentCard({ student, onEdit, onDelete }) {
  return (
    <article className="student-card">
      <div className="student-card-header">
        <div>
          <h4>{student.fullName}</h4>
          <p>Roll No: {student.rollNumber}</p>
        </div>
        <span className={`status-pill ${student.status.toLowerCase()}`}>{student.status}</span>
      </div>
      <div className="student-card-body">
        <p><strong>Class:</strong> {student.className}</p>
        <p><strong>Email:</strong> {student.email}</p>
        <p><strong>Phone:</strong> {student.phone}</p>
      </div>
      <div className="student-card-actions">
        <button type="button" className="icon-button" onClick={() => onEdit(student)}>
          <IoCreateOutline />
        </button>
        <button type="button" className="icon-button danger" onClick={() => onDelete(student)}>
          <IoTrashOutline />
        </button>
      </div>
    </article>
  );
}

StudentCard.propTypes = {
  student: PropTypes.shape({
    fullName: PropTypes.string.isRequired,
    rollNumber: PropTypes.string.isRequired,
    className: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default StudentCard;
