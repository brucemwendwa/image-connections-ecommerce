// Auth utility functions
export const setToken = (token) => {
  localStorage.setItem('token', token);
};

export const getToken = () => {
  return localStorage.getItem('token');
};

export const removeToken = () => {
  localStorage.removeItem('token');
};

export const setUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const removeUser = () => {
  localStorage.removeItem('user');
};

export const decodeToken = () => {
  const token = getToken();
  if (!token) return null;

  try {
    const parts = token.split('.');
    const decoded = JSON.parse(atob(parts[1]));
    return decoded;
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
};

export const isAuthenticated = () => {
  const token = getToken();
  if (!token) return false;

  const decoded = decodeToken();
  if (!decoded) return false;

  // Check if token is expired
  if (decoded.exp) {
    return decoded.exp > Date.now() / 1000;
  }

  return true;
};

export const isAdmin = () => {
  const decoded = decodeToken();
  return decoded && decoded.role === 'admin';
};

export const logout = () => {
  removeToken();
  removeUser();
};

export default {
  setToken,
  getToken,
  removeToken,
  setUser,
  getUser,
  removeUser,
  decodeToken,
  isAuthenticated,
  isAdmin,
  logout,
};
