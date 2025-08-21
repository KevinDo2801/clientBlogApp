import { Link } from 'react-router-dom';
import logo from '../img/logo.png';
import { useContext } from 'react';
import { AuthContext } from '../context/authContext.jsx';

function Navbar() {
  const { currentUser, logout } = useContext(AuthContext);

  return (
    <div className="navbar">
      <div className="container">
        <div className="logo">
         
          <Link to="/"> <img src={logo} alt="logo" /></Link>
        </div>
      </div>
      <div className="links">
        <Link to="/?cat=art">Art</Link>
        <Link to="/?cat=science">Science</Link>
        <Link to="/?cat=technology">Technology</Link>
        <Link to="/?cat=cinema">Cinema</Link>
        <Link to="/?cat=design">Design</Link>
        <Link to="/?cat=food">Food</Link>
        <Link to="/?cat=travel">Travel</Link>
        {currentUser ? (
          <>
            <span>{currentUser.username}</span>
            <span style={{ cursor: 'pointer' }} onClick={logout}>Logout</span>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
        <span className="write">
          <Link className="link" to="/write">Write</Link>
        </span>
      </div>
    </div>
  );
}

export default Navbar;