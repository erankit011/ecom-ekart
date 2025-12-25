import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/login';
import Home from './pages/Home';
import InerHome from './components/InerHome';
import Product from './pages/Product';
import Users from './pages/Users';

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route 
        path="/home" 
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      >
        <Route index element={<InerHome />} />
        <Route path="products" element={<Product />} />
        <Route path="users" element={<Users />} />
      </Route>
    </Routes>
  );
}

export default App;
