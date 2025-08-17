import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import collegeService from '../services/collegeService';
import studentService from '../services/studentService';
import '../css/Login.css'

const Login = () => {
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      localStorage.setItem('role', role);
      sessionStorage.setItem("loggedInRole",role);
      if (role === 'college') 
        {
          const college = await collegeService.getCollegeByEmail(email);
          if (college && college.password === password) 
          {
            localStorage.setItem('user', JSON.stringify(college));
            sessionStorage.setItem("loggedInUserId", JSON.stringify(college.id));
            navigate('/college');
          } 
          else 
          {
            setError("Invalid college credentials");
          }
      } 
      else 
      {
        const student = await studentService.getStudentByEmail(email);
        if (student && student.passwordHash === password) 
        {
          localStorage.setItem('user', JSON.stringify(student));
          sessionStorage.setItem("loggedInUserId", JSON.stringify(student.id));
          navigate('/student');
        } 
        else 
        {
          setError("Invalid student credentials");
        }
      }
    } 
    catch (err) 
    {
      setError("Something went wrong during login");
    }
  };

  return (
    <div className="login-container">
      <h2>Login Page</h2>
      <label>Role:</label>
      <select 
        value={role} 
        onChange={(e) => (setRole(e.target.value))}
        required
      >
        <option value="">Select Role</option>
        <option value="college">College</option>
        <option value="student">Student</option>
      </select>
  
    {role&&(
       <>
          <input 
            type="email" 
            placeholder='Registered Email' 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
          <input 
            type="password" 
            placeholder='Password' 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <button onClick={handleLogin}>Login</button>
        </>
        )}
        {error && <p>{error}</p>}
    </div>
    
  );  
};

export default Login;
