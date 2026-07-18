import { NavLink } from 'react-router-dom';
import { IoHomeOutline, IoPeopleOutline, IoAddCircleOutline } from 'react-icons/io5';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>StudentHub</h2>
        <p>Management dashboard</p>
      </div>
      <div className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')} end>
          <IoHomeOutline /> Dashboard
        </NavLink>
        <NavLink to="/students" className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')} end>
          <IoPeopleOutline /> Students
        </NavLink>
        <NavLink to="/students/new" className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')} end>
          <IoAddCircleOutline /> Add Student
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
