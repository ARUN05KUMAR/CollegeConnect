// src/routes/studentRoutes.js
import React from 'react';
import StudentHome from '../pages/StudentHome';
import EventPage from '../pages/EventPage';
import CollegePage from '../pages/CollegePage';
import Profile from '../pages/Profile';
import About from '../pages/About';
import { Routes, Route } from 'react-router-dom';

const studentRoutes = [
  <Route path="" element={<StudentHome />} key="student-home" />,
  <Route path="colleges" element={<CollegePage />} key="colleges" />,
  <Route path="event/:eventId" element={<EventPage />} key="event" />,
  <Route path="profile" element={<Profile />} key="profile" />,
  <Route path="about" element={<About />} key="about" />,
];

export default studentRoutes;
