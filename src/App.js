import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Welcome from './components/pages/welcome';

function App() {
  return (
    <Router>
      <Routes>
        {/* Set Welcome as the default landing page */}
        <Route path="/" element={<Welcome />} />
        
        {/* Add other routes below as needed */}
        {/* Example: <Route path="/about" element={<About />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
