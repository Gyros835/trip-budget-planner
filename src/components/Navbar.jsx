import { NavLink } from 'react-router-dom';
import { useTrip } from '../context/TripContext';

export function Navbar() {
  const { user, logout, expenses } = useTrip();

  return (
    <nav className="navbar">
      <div className="nav-brand">TripBudget</div>
      <div className="nav-links">
        <NavLink to="/" end>
          Kraje
        </NavLink>
        <NavLink to="/planner">
          Planer ({expenses.length})
        </NavLink>
        <NavLink to="/saved">
          Zapisane
        </NavLink>
        {user ? (
          <button type="button" onClick={logout}>
            Wyloguj ({user.name})
          </button>
        ) : (
          <NavLink to="/login">
            Zaloguj
          </NavLink>
        )}
      </div>
    </nav>
  );
}