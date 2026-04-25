import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';
import Loader from './Loader';
import { useState, useEffect } from 'react';

export default function ProtectedRoute({ children }) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Small delay to check auth status
    const timer = setTimeout(() => setIsReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return <Loader />;
  }

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
