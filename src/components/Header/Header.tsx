import React from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { logout } from '../../store/slices/authSlice';
import './Header.css';

interface HeaderProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLoginClick, onRegisterClick }) => {
  const dispatch = useAppDispatch();
  const { purchasedCourses } = useAppSelector((state) => state.courses);
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <h1 className="logo">
            <span className="logo-icon">🎓</span>
            CourseHub
          </h1>
        </div>

        <nav className="header-nav">
          <div className="nav-stats">
            <span className="purchased-count">
              📚 {purchasedCourses.length} Course
              {purchasedCourses.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="auth-section">
            {isAuthenticated && user ? (
              <div className="user-menu">
                <span className="welcome-text">
                  Welcome, <strong>{user.email}</strong>
                </span>
                <button
                  className="btn btn-outline logout-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="auth-buttons">
                <button className="btn btn-outline" onClick={onLoginClick}>
                  Login
                </button>
                <button className="btn btn-primary" onClick={onRegisterClick}>
                  Register
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
