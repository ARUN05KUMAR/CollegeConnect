import React from 'react';
import '../css/CollegeCard.css';

const CollegeCard = ({ college }) => {
  return (
    <div className='cc-college-card'>
      <img src={college.collegeLogo} alt={college.collegeName} className='cc-college-pic' />
      <p className='cc-college-name'>{college.collegeName}</p>
    </div>
  );
}

export default CollegeCard;
