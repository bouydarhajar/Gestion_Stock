import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PrivateRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        height: '100vh', fontFamily: 'Lato, sans-serif', color: '#888'
      }}>
        Chargement...
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/auth" />;
}
