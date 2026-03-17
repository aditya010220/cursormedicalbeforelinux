import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Mock user database
  const mockUsers = {
    'patient@mediqueue.com': {
      id: 'P001',
      email: 'patient@mediqueue.com',
      password: 'patient123',
      role: 'patient',
      name: 'John Smith',
      department: 'General',
      phone: '+1 (555) 123-4567',
      avatar: null
    },
    'doctor@mediqueue.com': {
      id: 'D001',
      email: 'doctor@mediqueue.com',
      password: 'doctor123',
      role: 'doctor',
      name: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      phone: '+1 (555) 234-5678',
      avatar: null,
      licenseNumber: 'MD12345'
    },
    'reception@mediqueue.com': {
      id: 'R001',
      email: 'reception@mediqueue.com',
      password: 'reception123',
      role: 'reception',
      name: 'Emily Wilson',
      department: 'Front Desk',
      phone: '+1 (555) 345-6789',
      avatar: null
    },
    'operation@mediqueue.com': {
      id: 'O001',
      email: 'operation@mediqueue.com',
      password: 'operation123',
      role: 'operation',
      name: 'Dr. Michael Brown',
      department: 'Surgery',
      phone: '+1 (555) 456-7890',
      avatar: null,
      licenseNumber: 'MD67890'
    }
  };

  // Check for existing auth token on app load
  useEffect(() => {
    const checkAuthState = () => {
      try {
        const token = localStorage.getItem('authToken');
        const userRole = localStorage.getItem('userRole');
        const userData = localStorage.getItem('userData');

        if (token && userRole && userData) {
          const parsedUserData = JSON.parse(userData);
          setUser(parsedUserData);
        }
      } catch (error) {
        console.error('Error checking auth state:', error);
        // Clear invalid data
        localStorage.removeItem('authToken');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userData');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthState();
  }, []);

  const login = async (credentials) => {
    const { email, password, role } = credentials;

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const userData = mockUsers[email];

    if (!userData) {
      throw new Error('User not found. Please check your email address.');
    }

    if (userData.password !== password) {
      throw new Error('Invalid password. Please try again.');
    }

    if (userData.role !== role) {
      throw new Error(`This account is not registered as ${role}. Please select the correct role.`);
    }

    // Create auth token (in real app, this would come from server)
    const authToken = `jwt-token-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Store auth data
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('userRole', userData.role);
    localStorage.setItem('userData', JSON.stringify(userData));

    setUser(userData);

    return userData;
  };

  const register = async (registrationData) => {
    const { email, password, firstName, lastName, role, department, licenseNumber, phone } = registrationData;

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Check if user already exists
    if (mockUsers[email]) {
      throw new Error('An account with this email already exists. Please login instead.');
    }

    // Create new user (in real app, this would be saved to database)
    const newUser = {
      id: `${role.charAt(0).toUpperCase()}${Date.now()}`,
      email,
      role,
      name: `${firstName} ${lastName}`,
      department: department || 'General',
      phone,
      avatar: null,
      ...(licenseNumber && { licenseNumber })
    };

    // Store in mock database
    mockUsers[email] = { ...newUser, password };

    // Create auth token
    const authToken = `jwt-token-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Store auth data
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('userRole', newUser.role);
    localStorage.setItem('userData', JSON.stringify(newUser));

    setUser(newUser);

    return newUser;
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userData');
    setUser(null);
    navigate('/login-register');
  };

  const getDashboardRoute = (role) => {
    const routes = {
      patient: '/patient-dashboard',
      doctor: '/doctor-dashboard',
      reception: '/reception-dashboard',
      operation: '/operation-dashboard'
    };
    return routes[role] || '/patient-dashboard';
  };

  const isAuthenticated = () => {
    return !!user && !!localStorage.getItem('authToken');
  };

  const value = {
    user,
    isLoading,
    login,
    register,
    logout,
    getDashboardRoute,
    isAuthenticated,
    mockUsers
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;