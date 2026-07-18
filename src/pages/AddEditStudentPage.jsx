import { useNavigate, useParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import StudentForm from '../components/students/StudentForm';
import Toast from '../components/common/Toast';
import { useStudents } from '../context/StudentContext';

function AddEditStudentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students, setStudents } = useStudents();
  const [toast, setToast] = useState({ message: '', type: 'success', visible: false });

  const student = useMemo(() => students.find((item) => item.id === id) || null, [id, students]);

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

    const duplicate = students.find((item) =>
      (item.rollNumber.toLowerCase() === trimmed.rollNumber.toLowerCase() || item.email.toLowerCase() === trimmed.email.toLowerCase()) && item.id !== id
    );

    if (duplicate) {
      setToast({ message: 'Roll number or email already exists.', type: 'error', visible: true });
      return;
    }

    if (student) {
      setStudents((prev) => prev.map((item) => (item.id === student.id ? { ...item, ...trimmed } : item)));
      navigate('/students', { state: { toast: { message: 'Student updated successfully.', type: 'success' } } });
    } else {
      setStudents((prev) => [{ id: `std-${Date.now()}`, ...trimmed }, ...prev]);
      navigate('/students', { state: { toast: { message: 'Student added successfully.', type: 'success' } } });
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Student Form</p>
          <h2>{student ? 'Edit Student' : 'Add Student'}</h2>
        </div>
      </div>
      <div className="panel-card">
        <StudentForm student={student} onSubmit={handleSubmit} onCancel={() => navigate('/students')} submitLabel={student ? 'Update Student' : 'Create Student'} />
      </div>
      <Toast message={toast.message} type={toast.type} isVisible={toast.visible} onClose={() => setToast((prev) => ({ ...prev, visible: false }))} />
    </div>
  );
}

export default AddEditStudentPage;
