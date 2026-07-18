import { NavLink } from 'react-router-dom';
import { IoHomeOutline, IoPeopleOutline, IoAddCircleOutline } from 'react-icons/io5';

function Navbar() {
  return (
    <nav className="topbar">
      <div className="brand-block">
        <h1>StudentHub</h1>
        <p>Modern student management</p>
      </div>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} end>
          <IoHomeOutline /> Dashboard
        </NavLink>
        <NavLink to="/students" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} end>
          <IoPeopleOutline /> Students
        </NavLink>
        <NavLink to="/students/new" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} end>
          <IoAddCircleOutline /> Add Student
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
