import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import studentService from '../services/studentService';
import '../css/StudentRegister.css';

const StudentRegister = ({ setError }) => {
  const [degree, setDegree] = useState('');
  const [year, setYear] = useState('');
  const [age, setAge] = useState('');
  const [college, setCollege] = useState('');
  const [batch, setBatch] = useState('');
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [gender, setGender] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const newStudent = {
        name,
        age,
        clg:college,
        gender,
        email,
        phnu:phoneNumber,
        degree,
        dept:department,
        batch,
        year,
        passwordHash:password,
      };
      console.log(newStudent);
      const student = await studentService.addStudent(newStudent);
      if (student !== null) {
        navigate('/login');
      }
    } catch (err) {
      setError('Something went wrong during registration');
    }
  };

  return (
    <div className="student-register-form">
    <h1 className="register-title">Registration Form</h1>
      <label>Name :</label>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label>Age :</label>
      <input
        type="text"
        placeholder="Name"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        required
      />

      <label>Gender :</label>
      <select
        value={gender}
        onChange={(e) => setGender(e.target.value)}
        required
      >
        <option value="">--Select One--</option>
        <option value="male">male</option>
        <option value="female">female</option>
        <option value="other">other</option>
      </select>

      <label>Email :</label>
      <input
        type="email"
        placeholder="Your Email Id"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label>Phone Number :</label>
      <input
        type="tel"
        placeholder="Your Phone Number"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
        required
      />

      <label>College/University :</label>
      <input
        type="text"
        placeholder="Name"
        value={college}
        onChange={(e) => setCollege(e.target.value)}
        required
      />

      <label>Degree :</label>
      <input
        type="text"
        placeholder="Ex. B.Tech/BBA/BSc..."
        value={degree}
        onChange={(e) => setDegree(e.target.value)}
      />

      <label>Department :</label>
      <input
        type="text"
        placeholder="Ex. CSE/Biochemistry/Finance..."
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />

      <label>Batch :</label>
      <input
        type="text"
        placeholder="Ex. 2022-2026"
        value={batch}
        onChange={(e) => setBatch(e.target.value)}
        required
      />

      <label>Year Studying :</label>
      <input
        type="text"
        placeholder="Ex. 1/2/3/.."
        value={year}
        onChange={(e) => setYear(e.target.value)}
        required
      />

      <label>Password :</label>
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
};

export default StudentRegister;
