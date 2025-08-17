import ccname from '../assets/cc_name.png';
import '../css/Header.css';
import {Link} from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      
      <div className="left-section">
        <img className="WebName" src={ccname} alt="CollegeConnect"/>
        <input id="searchbar" className="searchbar" placeholder="🔍 Search..." />
      </div>

      <nav className="navbar">
        <Link to='/student'><button id="home" className="button">Home</button></Link>
        <Link to='/student/colleges'><button id="colleges" className="button">Colleges</button></Link>
        <Link to='/student/profile'><button id="profile" className="button">Your Profile</button></Link>  
        <Link to='/student/about'><button id="aboutus" className="button">About Us</button></Link>
      </nav>

    </header>
  );
}

export default Header;
