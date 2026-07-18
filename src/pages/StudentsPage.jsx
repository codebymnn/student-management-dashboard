import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import StudentTable from '../components/students/StudentTable';
import StudentCard from '../components/students/StudentCard';
import StudentSearchBar from '../components/students/StudentSearchBar';
import StudentFilters from '../components/students/StudentFilters';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Toast from '../components/common/Toast';
import Button from '../components/common/Button';
import StudentForm from '../components/students/StudentForm';
import { useStudents } from '../context/StudentContext';
import { useDebounce } from '../hooks/useDebounce';
import { validateEmail, validateRollNumber } from '../utils/validation';

function StudentsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { students, setStudents } = useStudents();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ className: '', status: '', sortBy: 'name-asc' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState({ message: '', type: 'success', visible: false });
  const [bulkMode, setBulkMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const debouncedSearch = useDebounce(searchTerm, 300);

  const resetSelectionState = () => {
    setSelectedIds([]);
    setBulkMode(false);
  };

  const openCreateModal = () => {
    setSelectedStudent(null);
    resetSelectionState();
    setIsModalOpen(true);
  };

  const handleSubmit = (values) => {
    const trimmed = {
      ...values,
      fullName: values.fullName.trim(),
      rollNumber: values.rollNumber.trim(),
      email: values.email.trim(),
      phone: values.phone.replace(/\D/g, ''),
      className: values.className.trim(),
      gender: values.gender.trim(),
      address: values.address.trim(),
      status: values.status,
    };

    const duplicate = students.find((student) => 
      student.rollNumber.toLowerCase() === trimmed.rollNumber.toLowerCase() || student.email.toLowerCase() === trimmed.email.toLowerCase()
    );

    if (selectedStudent && duplicate && duplicate.id !== selectedStudent.id) {
      setToast({ message: 'Roll number or email already exists.', type: 'error', visible: true });
      return;
    }

    if (!selectedStudent && duplicate) {
      setToast({ message: 'Roll number or email already exists.', type: 'error', visible: true });
      return;
    }

    if (selectedStudent) {
      setStudents((prev) => prev.map((student) => (student.id === selectedStudent.id ? { ...student, ...trimmed } : student)));
      setToast({ message: 'Student updated successfully.', type: 'success', visible: true });
    } else {
      const newStudent = {
        id: `std-${Date.now()}`,
        ...trimmed,
      };
      setStudents((prev) => [newStudent, ...prev]);
      setToast({ message: 'Student added successfully.', type: 'success', visible: true });
    }

    setIsModalOpen(false);
    setSelectedStudent(null);
    resetSelectionState();
  };

  const handleDelete = (student) => {
    setDeleteTarget(student);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setStudents((prev) => prev.filter((student) => student.id !== deleteTarget.id));
    setDeleteTarget(null);
    resetSelectionState();
    setToast({ message: 'Student deleted successfully.', type: 'success', visible: true });
  };

  const handleBulkDelete = () => {
    if (!selectedIds.length) return;
    setStudents((prev) => prev.filter((student) => !selectedIds.includes(student.id)));
    setSelectedIds([]);
    setBulkMode(false);
    setToast({ message: 'Selected students deleted.', type: 'success', visible: true });
  };

  const visibleStudents = useMemo(() => {
    const filtered = students.filter((student) => {
      const searchText = debouncedSearch.toLowerCase();
      const nameMatch = student.fullName.toLowerCase().includes(searchText);
      const rollMatch = student.rollNumber.toLowerCase().includes(searchText);
      const emailMatch = student.email.toLowerCase().includes(searchText);
      const classMatch = !filters.className || student.className === filters.className;
      const statusMatch = !filters.status || student.status === filters.status;
      return (nameMatch || rollMatch || emailMatch) && classMatch && statusMatch;
    });

    const sorted = [...filtered].sort((a, b) => {
      switch (filters.sortBy) {
        case 'name-desc':
          return b.fullName.localeCompare(a.fullName);
        case 'roll-asc':
          return a.rollNumber.localeCompare(b.rollNumber);
        case 'roll-desc':
          return b.rollNumber.localeCompare(a.rollNumber);
        case 'enrollment-asc':
          return new Date(a.enrollmentDate) - new Date(b.enrollmentDate);
        case 'enrollment-desc':
          return new Date(b.enrollmentDate) - new Date(a.enrollmentDate);
        default:
          return a.fullName.localeCompare(b.fullName);
      }
    });

    return sorted;
  }, [students, debouncedSearch, filters]);

  useEffect(() => {
    setBulkMode(selectedIds.length > 0);
  }, [selectedIds]);

  useEffect(() => {
    if (location.state?.toast) {
      const { message, type } = location.state.toast;
      setToast({ message, type, visible: true });
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, navigate]);

  const toggleSelection = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Students</p>
          <h2>Student Records</h2>
        </div>
        <div className="header-actions">
          <div className="summary-pill">
            <span>{students.length} total</span>
            <span>{students.filter((student) => student.status === 'Active').length} active</span>
          </div>
          {bulkMode ? (
            <Button variant="danger" onClick={handleBulkDelete}>
              Delete Selected ({selectedIds.length})
            </Button>
          ) : null}
          <Button onClick={openCreateModal}>Add Student</Button>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-top">
          <StudentSearchBar value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} />
          <StudentFilters filters={filters} onChange={(event) => setFilters((prev) => ({ ...prev, [event.target.name]: event.target.value }))} onReset={() => setFilters({ className: '', status: '', sortBy: 'name-asc' })} />
        </div>

        {visibleStudents.length === 0 ? (
          <div className="empty-state">
            <h3>No results found</h3>
            <p>Try changing your filters or adding a new student.</p>
          </div>
        ) : (
          <>
            <div className="desktop-table">
              <StudentTable students={visibleStudents} onEdit={(student) => { setSelectedStudent(student); setIsModalOpen(true); }} onDelete={handleDelete} />
            </div>
            <div className="mobile-cards">
              {visibleStudents.map((student) => (
                <div key={student.id} className="selector-row">
                  <input type="checkbox" checked={selectedIds.includes(student.id)} onChange={() => toggleSelection(student.id)} />
                  <StudentCard student={student} onEdit={(item) => { setSelectedStudent(item); setIsModalOpen(true); }} onDelete={handleDelete} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setSelectedStudent(null); }} title={selectedStudent ? 'Edit Student' : 'Add Student'}>
        <StudentForm student={selectedStudent} onSubmit={handleSubmit} onCancel={() => { setIsModalOpen(false); setSelectedStudent(null); }} />
      </Modal>

      <ConfirmDialog isOpen={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} onConfirm={confirmDelete} title="Delete Student" message={`Delete ${deleteTarget?.fullName || 'this student'}?`} />

      <Toast message={toast.message} type={toast.type} isVisible={toast.visible} onClose={() => setToast((prev) => ({ ...prev, visible: false }))} />
    </div>
  );
}

export default StudentsPage;
