import React, { useEffect, useState } from "react";
import axios from "axios";
import CollegeService from "../services/collegeService";
import StudentService from "../services/studentService";
import '../css/ProfileForm.css';

const ProfileForm = () => {
  const [role, setRole] = useState("");
  const [userID, setUserID] = useState("");
  const [details,setDetails]=useState('');

  const [name, setName] = useState("");
  const [logo, setLogo] = useState(null);
  const [type, setType] = useState("");
  const [establishmentYear, setEstablishmentYear] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [affiliationUnivName, setAffiliationUnivName] = useState("");
  const [affiliationNumber, setAffiliationNumber] = useState("");
  const [approvalAuthority, setApprovalAuthority] = useState("");
  const [approvalNumber, setApprovalNumber] = useState("");
  const [officialDocument, setOfficialDocument] = useState(null);
  const [collegeDescription, setCollegeDescription] = useState("");
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [password, setPassword] = useState("");

  const [studentName, setStudentName] = useState("");
  const [gender, setGender] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentPhoneNumber, setStudentPhoneNumber] = useState("");
  const [degree, setDegree] = useState("");
  const [department, setDepartment] = useState("");
  const [batch, setBatch] = useState("");
  const [year, setYear] = useState("");
  const [studentPassword, setStudentPassword] = useState("");

  useEffect(() => {
  const storedRole = sessionStorage.getItem("loggedInRole");
  const storedUserID = sessionStorage.getItem("loggedInUserId");

  if (storedRole) setRole(storedRole);
  if (storedUserID) setUserID(storedUserID);

  if (storedRole === "student") {
    const fetchStudent = async () => {
      const data = await StudentService.getStudentById(storedUserID);
      console.log(data);
      setDetails(data);

      setStudentName(data.name);
      setGender(data.gender);
      setStudentEmail(data.email);
      setStudentPhoneNumber(data.phnu);
      setDegree(data.degree);
      setDepartment(data.dept);
      setBatch(data.batch);
      setYear(data.year);
      setStudentPassword(data.passwordHash);
    };
    fetchStudent();
  } else if (storedRole === "college") {
    const fetchCollege = async () => {
      const data = await CollegeService.getCollegeById(storedUserID);
      setDetails(data);

      setName(data.name);
      setType(data.type);
      setEstablishmentYear(data.establishmentYear);
      setAddress(data.address);
      setEmail(data.email);
      setPhoneNumber(data.phoneNumber);
      setWebsiteUrl(data.webSiteUrl);
      setAffiliationUnivName(data.affiliationUnivName);
      setAffiliationNumber(data.affiliationNumber);
      setApprovalAuthority(data.approvalAuthority);
      setApprovalNumber(data.approvalNumber);
      setCollegeDescription(data.collegeDescription);
      setAdminName(data.adminName);
      setAdminEmail(data.adminEmail);
      setPassword(data.password);
    };
    fetchCollege();
  }
}, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (role === "college") {
      const logoData = new FormData();
      logoData.append("file", logo);
      logoData.append("upload_preset", "unsigned_preset");
      const logoRes = await axios.post("https://api.cloudinary.com/v1_1/di82wnwxf/upload", logoData);
      const uploadedLogoUrl = logoRes.data.secure_url;

      const docData = new FormData();
      docData.append("file", officialDocument);
      docData.append("upload_preset", "unsigned_preset");
      const docRes = await axios.post("https://api.cloudinary.com/v1_1/di82wnwxf/upload", docData);
      const uploadedDocUrl = docRes.data.secure_url;

      const collegeData = {
        name,
        logo: uploadedLogoUrl,
        type,
        establishmentYear,
        address,
        email,
        phoneNumber,
        websiteUrl,
        affiliationUnivName: affiliationUnivName || null,
        affiliationNumber: affiliationNumber || null,
        approvalAuthority: approvalAuthority || null,
        approvalNumber: approvalNumber || null,
        collegeDescription,
        adminName,
        adminEmail,
        officialDocument: uploadedDocUrl || null,
        password,
      };
      await CollegeService.updateCollege(storedUserID,collegeData);
    } 
    else if (role === "student") {
      const studentData = {
        userID,
        name: studentName,
        gender,
        email: studentEmail,
        phoneNumber: studentPhoneNumber,
        degree,
        department,
        batch,
        year,
        password: studentPassword,
      };
      await StudentService.updateStudent(storedUserID,studentData);
    }
  };

  return (
    <form onSubmit={handleSubmit}className="profile-form-container">
      {role === "college" && (
        <div>
          <h2>College Profile</h2>

          <label>University/College Name</label>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} />

          <label>Logo</label>
          <input type="file" accept="image/*" required onChange={(e) => setLogo(e.target.files[0])} />

          <label>Type</label>
          <select required value={type} onChange={(e) => setType(e.target.value)}>
            <option value="" disabled>--Select--</option>
            <option value="Government">Government</option>
            <option value="Private">Private</option>
            <option value="Autonomous">Autonomous</option>
          </select>

          <label>Establishment Year</label>
          <input type="number" required value={establishmentYear} onChange={(e) => setEstablishmentYear(e.target.value)} />

          <label>Address</label>
          <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} />

          <label>Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />

          <label>Phone</label>
          <input type="tel" required value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />

          <label>Website (optional)</label>
          <input type="url" value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} />

          <label>Affiliating University</label>
          <input type="text" value={affiliationUnivName} onChange={(e) => setAffiliationUnivName(e.target.value)} />

          <label>Affiliation Number</label>
          <input type="text" value={affiliationNumber} onChange={(e) => setAffiliationNumber(e.target.value)} />

          <label>Approval Authority</label>
          <input type="text" value={approvalAuthority} onChange={(e) => setApprovalAuthority(e.target.value)} />

          <label>Approval Number</label>
          <input type="text" value={approvalNumber} onChange={(e) => setApprovalNumber(e.target.value)} />

          <label>Official Document</label>
          <input type="file" onChange={(e) => setOfficialDocument(e.target.files[0])} />

          <label>Description</label>
          <input type="text" value={collegeDescription} onChange={(e) => setCollegeDescription(e.target.value)} />

          <label>Admin Name</label>
          <input type="text" required value={adminName} onChange={(e) => setAdminName(e.target.value)} />

          <label>Admin Email</label>
          <input type="email" required value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} />

          <label>Password</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
      )}

      {role === "student" && (
        <div>
          <h2>Student Profile</h2>

          <label>Name</label>
          <input type="text" required value={studentName} onChange={(e) => setStudentName(e.target.value)} />

          <label>Gender</label>
          <select required value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="" disabled>--Select--</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <label>Email</label>
          <input type="email" required value={studentEmail} onChange={(e) => setStudentEmail(e.target.value)} />

          <label>Phone</label>
          <input type="tel" required value={studentPhoneNumber} onChange={(e) => setStudentPhoneNumber(e.target.value)} />

          <label>Degree</label>
          <input type="text" required value={degree} onChange={(e) => setDegree(e.target.value)} />

          <label>Department</label>
          <input type="text" required value={department} onChange={(e) => setDepartment(e.target.value)} />

          <label>Batch</label>
          <input type="text" required value={batch} onChange={(e) => setBatch(e.target.value)} />

          <label>Year</label>
          <input type="text" required value={year} onChange={(e) => setYear(e.target.value)} />

          <label>Password</label>
          <input type="password" required value={studentPassword} onChange={(e) => setStudentPassword(e.target.value)} />
        </div>
      )}

      {role && <button type="submit">Submit</button>}
    </form>
  );
};

export default ProfileForm;
