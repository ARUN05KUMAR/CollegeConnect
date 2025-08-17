import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import collegeService from '../services/collegeService';
import '../css/CollegeRegister.css'

const CollegeRegister = ({setError}) => {
  
  const [currentPage, setCurrentPage] = useState(1);

  const [name,setName]=useState('');
  const [logo,setLogo]=useState('');
  const [type,setType]=useState('');
  const [establishmentYear,setEstablishmentYear]=useState('');
  const [address,setAddress]=useState('');
  const [email,setEmail]=useState('');
  const [phoneNumber,setPhoneNumber]=useState('');
  const [websiteUrl,setWebsiteUrl]=useState('');

  const [affiliationUnivName,setAffiliationUnivName]=useState('');
  const [affiliationNumber,setAffiliationNumber]=useState('');
  const [approvalAuthority,setApprovalAuthority]=useState('');
  const [approvalNumber,setApprovalNumber]=useState('');
  const [officialDocument,setOfficialDocument]=useState('');
  const [collegeDescription,setCollegeDescription]=useState('');
  const [adminName,setAdminName]=useState('');
  const [adminEmail,setAdminEmail]=useState('');
  const [password,setPassword]=useState('');

  const navigate = useNavigate();

  const nextPage = () => {
    setCurrentPage((page) => page + 1);
  };

  const prevPage = () => {
    setCurrentPage((page) => page - 1);
  };

  const handleSubmit = async () => {
  try {
    const logoData = new FormData();
    logoData.append("file", logo);
    logoData.append("upload_preset", "unsigned_preset");
    const res = await axios.post("https://api.cloudinary.com/v1_1/di82wnwxf/upload", logoData);
    const uploadedLogoUrl = res.data.secure_url;

    let uploadedDocUrl = "";

    if (officialDocument) {
      const docData = new FormData();
      docData.append("file", officialDocument);
      docData.append("upload_preset", "unsigned_preset");
      const res2 = await axios.post("https://api.cloudinary.com/v1_1/di82wnwxf/upload", docData);
      uploadedDocUrl = res2.data.secure_url;
    }

    const newCollege = {
      collegeName:name,
      collegeLogo: uploadedLogoUrl,
      collegeType:type,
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
      uploadedDocUrl: uploadedDocUrl || null,
      password
    };

    console.log(newCollege);

    const college = await collegeService.addCollege(newCollege);
    if (college !== null) {
      navigate("/login");
    }
  } catch (err) 
  {
    console.error("Something went wrong", err);
    setError("Something went wrong", err);
  }
};



  return (
    <div className="register-form-container">
      <h1 className="register-title">Registration Form</h1>
      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
        {currentPage === 1 && (
          <div id="page1" className="form-page">
            <h3 className="section-title">Basic University/College Information</h3>

            <label className="form-label">University/College Name</label>
            <input className="form-input" type="text" required value={name} onChange={(e) => setName(e.target.value)} />

            <label className="form-label">Logo</label>
            <input className="form-input" type="file" accept="image/*" onChange={(e) => setLogo(e.target.files[0])} required />

            <label className="form-label">University/College Type</label>
            <select className="form-select" value={type} onChange={(e) => setType(e.target.value)} required>
              <option value="" disabled>--Select--</option>
              <option value="Government">Government</option>
              <option value="Private">Private</option>
              <option value="Autonomous">Autonomous</option>
            </select>

            <label className="form-label">Establishment Year</label>
            <input className="form-input" type="number" min="1800" max="2025" value={establishmentYear} onChange={(e) => setEstablishmentYear(e.target.value)} required />

            <h3 className="section-title">Location & Contact Details</h3>

            <label className="form-label">University/College Address</label>
            <input className="form-input" type="text" value={address} onChange={(e) => setAddress(e.target.value)} required />

            <label className="form-label">University/College Email</label>
            <input className="form-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

            <label className="form-label">University/College Phone Number</label>
            <input className="form-input" type="tel" pattern="[0-9]{10}" placeholder="Enter 10-digit phone number" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} required />

            <label className="form-label">University/College Website URL (if any)</label>
            <input className="form-input" type="url" value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} />

            <button type="button" className="nav-button" onClick={nextPage}>Next</button>
          </div>
        )}

        {currentPage === 2 && (
          <div id="page2" className="form-page">
            <h3 className="section-title">Verification Details</h3>

            <label className="form-label">Affiliating University Name</label>
            <input className="form-input" type="text" value={affiliationUnivName} onChange={(e) => setAffiliationUnivName(e.target.value)} />

            <label className="form-label">Affiliation Number</label>
            <input className="form-input" type="text" value={affiliationNumber} onChange={(e) => setAffiliationNumber(e.target.value)} />

            <label className="form-label">Approval Authority</label>
            <input className="form-input" type="text" value={approvalAuthority} onChange={(e) => setApprovalAuthority(e.target.value)} />

            <label className="form-label">Approval Number</label>
            <input className="form-input" type="text" value={approvalNumber} onChange={(e) => setApprovalNumber(e.target.value)} />

            <label className="form-label">Official Document</label>
            <input className="form-input" type="file" onChange={(e) => setOfficialDocument(e.target.files[0])} />

            <label className="form-label">Description About College</label>
            <input className="form-input" type="text" onChange={(e) => setCollegeDescription(e.target.value)} />

            <h3 className="section-title">University/College Admin Account</h3>

            <label className="form-label">Admin Name</label>
            <input className="form-input" type="text" required value={adminName} onChange={(e) => setAdminName(e.target.value)} />

            <label className="form-label">Admin Email</label>
            <input className="form-input" type="email" required value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} />

            <label className="form-label">Password</label>
            <input className="form-input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />

            <button type="button" className="nav-button" onClick={prevPage}>Previous</button>
            <button type="submit" className="submit-button">Submit</button>
          </div>
        )}
      </form>
    </div>
  );
};

export default CollegeRegister;
