import {useEffect,useState } from 'react';
import StudentRegister from '../components/StudentRegister';
import CollegeRegister from '../components/CollegeRegister';
import '../css/Register.css'

const Register = () => {
  const [role, setRole] = useState('');
  const [error, setError] = useState('');

  return (
    <>
    <div className="register-page">
      <h2>Register Page</h2>

      <label>Role:</label>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        required
      >
        <option value="">Select Role</option>
        <option value="college">College</option>
        <option value="student">Student</option>
      </select>
      </div>
      {role === 'college' && <CollegeRegister setError={setError} />}
      {role === 'student' && <StudentRegister setError={setError}/>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    
    </>
  );
};

export default Register;
