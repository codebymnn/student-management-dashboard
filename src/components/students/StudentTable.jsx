import PropTypes from 'prop-types';
import { IoCreateOutline, IoTrashOutline } from 'react-icons/io5';

function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Class</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.fullName}</td>
              <td>{student.rollNumber}</td>
              <td>{student.className}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>
              <td>
                <span className={`status-pill ${student.status.toLowerCase()}`}>{student.status}</span>
              </td>
              <td>
                <div className="table-actions">
                  <button type="button" className="icon-button" onClick={() => onEdit(student)}>
                    <IoCreateOutline />
                  </button>
                  <button type="button" className="icon-button danger" onClick={() => onDelete(student)}>
                    <IoTrashOutline />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

StudentTable.propTypes = {
  students: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      fullName: PropTypes.string.isRequired,
      rollNumber: PropTypes.string.isRequired,
      className: PropTypes.string.isRequired,
      email: PropTypes.string.isRequired,
      phone: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
    })
  ).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default StudentTable;
