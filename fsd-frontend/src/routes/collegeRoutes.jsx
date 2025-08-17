import React from 'react'
import { Routes, Route } from 'react-router-dom';
import CollegeHome from '../pages/CollegeHome';

const collegeRoutes = [
  <Route path="" element={<CollegeHome />} key="college-home" />,
];

export default collegeRoutes