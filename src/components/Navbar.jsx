import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/">AI Resume Builder</Link>
        </div>
        <div className="navbar-links">
          <Link 
            to="/builder" 
            className={location.pathname === '/builder' ? 'active' : ''}
          >
            Builder
          </Link>
          <Link 
            to="/preview" 
            className={location.pathname === '/preview' ? 'active' : ''}
          >
            Preview
          </Link>
          <Link 
            to="/proof" 
            className={location.pathname === '/proof' ? 'active' : ''}
          >
            Proof
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
