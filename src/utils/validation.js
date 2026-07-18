export function validateName(value) {
  if (!value || value.trim().length < 3) return 'Full name must be at least 3 characters.';
  if (!/^[a-zA-Z ]+$/.test(value.trim())) return 'Name can contain only letters and spaces.';
  return '';
}

export function validateRollNumber(value) {
  if (!value || value.trim().length < 1) return 'Roll number is required.';
  if (!/^[A-Za-z0-9-]+$/.test(value.trim())) return 'Roll number can contain only letters, numbers, and hyphens.';
  return '';
}

export function validateEmail(value) {
  if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Enter a valid email address.';
  return '';
}

export function validatePhone(value) {
  if (!value || !/^\d{10,11}$/.test(value.replace(/\D/g, ''))) return 'Phone number must be 10–11 digits.';
  return '';
}

export function validateDob(value) {
  if (!value) return 'Date of birth is required.';
  const selected = new Date(value);
  const today = new Date();
  if (Number.isNaN(selected.getTime())) return 'Enter a valid date.';
  if (selected >= new Date(today.getFullYear(), today.getMonth(), today.getDate())) return 'Date of birth must be in the past.';
  return '';
}

export function validateRequired(value) {
  if (!value || value.toString().trim() === '') return 'This field is required.';
  return '';
}

export function validateStudentForm(values) {
  const errors = {};
  const nameError = validateName(values.fullName);
  const rollError = validateRollNumber(values.rollNumber);
  const emailError = validateEmail(values.email);
  const phoneError = validatePhone(values.phone);
  const dobError = validateDob(values.dateOfBirth);
  const gradeError = validateRequired(values.className);
  const genderError = validateRequired(values.gender);

  if (nameError) errors.fullName = nameError;
  if (rollError) errors.rollNumber = rollError;
  if (emailError) errors.email = emailError;
  if (phoneError) errors.phone = phoneError;
  if (dobError) errors.dateOfBirth = dobError;
  if (gradeError) errors.className = gradeError;
  if (genderError) errors.gender = genderError;

  return errors;
}
