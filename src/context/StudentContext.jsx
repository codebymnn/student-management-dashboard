import { createContext, useContext, useMemo } from 'react';
import { sampleStudents } from '../utils/seedData';
import { STORAGE_KEY } from '../utils/constants';
import { useLocalStorage } from '../hooks/useLocalStorage';

const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [students, setStudents] = useLocalStorage(STORAGE_KEY, sampleStudents);

  const value = useMemo(
    () => ({ students, setStudents }),
    [students, setStudents]
  );

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudents must be used inside StudentProvider');
  }
  return context;
}
