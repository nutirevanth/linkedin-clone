import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import Feed from './components/Feed';
import './styles.css';

function App(){
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location = '/';
  };

  return (
    <BrowserRouter>
      <div className="topbar">
        <Link className="brand" to="/">
          <span className="logo">LI</span>
          LinkedIn Clone
        </Link>

        <div className="nav-actions">
          {user ? (
            <>
              <span className="small">Signed in as <strong>{user.name}</strong></span>
              <button onClick={logout} className="action-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="action-btn">Login</Link>
              <Link to="/signup" className="action-btn">Signup</Link>
            </>
          )}
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Feed user={user} setUser={setUser} />} />
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login setUser={setUser} />} />
        <Route path="/signup" element={user ? <Navigate to="/" /> : <Signup setUser={setUser} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
