import React, { useEffect, useState } from 'react'
import CollegeService from '../services/collegeService';
import CollegeCard from '../components/CollegeCard';
import ViewCollege from '../components/ViewCollege';
import '../css/CollegePage.css'

const CollegePage = () => {

    const [currentCollege,setCurrentCollege]=useState(null);
    const [filteredColleges,setFilteredColleges]=useState([]);
    const [colleges,setColleges]=useState([]);
    useEffect(()=>{
        const fetchColleges=async()=>{
            const data=await CollegeService.getAllColleges();
            setColleges(data);
            setFilteredColleges(data);
        };
        fetchColleges();
    },[]);
  const handleChange = (value) => {
  const searchTerm = value.trim().toLowerCase();
  setFilteredColleges(
    colleges.filter((college) =>
      college.collegeName?.toLowerCase().includes(searchTerm)
    )
  );
};


  return (
    <main className="college-page-main">
  <div className="college-list-container">
    <input
      type="text"
      className="college-searchbar"
      placeholder="Search Colleges..."
      onChange={(e) => {
        handleChange(e.target.value);
      }}
    />
    <ul className="college-list-ul">
      {filteredColleges.length === 0 ? (
        <p className="no-colleges-msg">No Colleges Registered</p>
      ) : (
        filteredColleges.map((college) => (
          <li
            key={college.id}
            className={`college-list-item ${
              currentCollege?.id === college.id ? "active-college" : ""
            }`}
            onClick={() => {
              setCurrentCollege(college);
            }}
          >
            <CollegeCard college={college} />
          </li>
        ))
      )}
    </ul>
  </div>

  <div className="college-view-container">
    {currentCollege == null ? (
      <p className="select-college-msg">Select the college to View</p>
    ) : (
      <ViewCollege college={currentCollege} />
    )}
  </div>
</main>
  )
}

export default CollegePage;