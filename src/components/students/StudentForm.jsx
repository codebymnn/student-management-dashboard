import { useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { CLASS_OPTIONS, GENDER_OPTIONS, STATUS_OPTIONS } from '../../utils/constants';
import { validateStudentForm } from '../../utils/validation';
import Button from '../common/Button';
import InputField from '../common/InputField';

const initialForm = {
  fullName: '',
  rollNumber: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  className: '',
  gender: '',
  address: '',
  enrollmentDate: new Date().toISOString().slice(0, 10),
  status: 'Active',
};

function StudentForm({ student, onSubmit, onCancel, submitLabel = 'Save Student' }) {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (student) {
      setValues({
        ...initialForm,
        ...student,
        enrollmentDate: student.enrollmentDate || new Date().toISOString().slice(0, 10),
      });
    } else {
      setValues(initialForm);
    }
    setErrors({});
    setTouched({});
  }, [student]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const nextErrors = { ...errors, [name]: validateStudentForm({ ...values, [name]: value })[name] };
      setErrors(nextErrors);
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateStudentForm(values);
    setErrors(nextErrors);
  };

  const validateForm = () => {
    const nextErrors = validateStudentForm(values);
    setErrors(nextErrors);
    setTouched({
      fullName: true,
      rollNumber: true,
      email: true,
      phone: true,
      dateOfBirth: true,
      className: true,
      gender: true,
    });
    return Object.keys(nextErrors).length === 0;
  };

  const isFormValid = useMemo(() => {
    const currentErrors = validateStudentForm(values);
    return Object.keys(currentErrors).length === 0;
  }, [values]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;
    onSubmit(values);
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <InputField
          label="Full Name"
          name="fullName"
          value={values.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.fullName ? errors.fullName : ''}
          placeholder="Enter full name"
        />
        <InputField
          label="Roll Number"
          name="rollNumber"
          value={values.rollNumber}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.rollNumber ? errors.rollNumber : ''}
          placeholder="Enter roll number"
        />
        <InputField
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.email ? errors.email : ''}
          placeholder="Enter email"
        />
        <InputField
          label="Phone Number"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.phone ? errors.phone : ''}
          placeholder="Enter phone number"
        />
        <InputField
          label="Date of Birth"
          name="dateOfBirth"
          type="date"
          value={values.dateOfBirth}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.dateOfBirth ? errors.dateOfBirth : ''}
        />
        <InputField
          label="Enrollment Date"
          name="enrollmentDate"
          type="date"
          value={values.enrollmentDate}
          onChange={handleChange}
        />
        <InputField
          label="Class / Grade"
          name="className"
          type="select"
          value={values.className}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.className ? errors.className : ''}
          options={[{ value: '', label: 'Select class' }, ...CLASS_OPTIONS.map((option) => ({ value: option, label: option }))]}
        />
        <InputField
          label="Gender"
          name="gender"
          type="select"
          value={values.gender}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.gender ? errors.gender : ''}
          options={[{ value: '', label: 'Select gender' }, ...GENDER_OPTIONS.map((option) => ({ value: option, label: option }))]}
        />
        <InputField
          label="Address"
          name="address"
          textarea
          value={values.address}
          onChange={handleChange}
          placeholder="Enter address"
        />
        <InputField
          label="Status"
          name="status"
          type="select"
          value={values.status}
          onChange={handleChange}
          options={STATUS_OPTIONS.map((option) => ({ value: option, label: option }))}
        />
      </div>
      <div className="modal-actions">
        <Button variant="secondary" type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!isFormValid}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

StudentForm.propTypes = {
  student: PropTypes.shape({
    id: PropTypes.string,
    fullName: PropTypes.string,
    rollNumber: PropTypes.string,
    email: PropTypes.string,
    phone: PropTypes.string,
    dateOfBirth: PropTypes.string,
    className: PropTypes.string,
    gender: PropTypes.string,
    address: PropTypes.string,
    enrollmentDate: PropTypes.string,
    status: PropTypes.string,
  }),
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  submitLabel: PropTypes.string,
};

export default StudentForm;
