import { useState } from 'react'
import Header from '../components/Header'
import '../css/App.css'
import AppRoutes from '../routes/AppRoutes';
import { BrowserRouter as Router } from 'react-router-dom';

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  )
}

export default App