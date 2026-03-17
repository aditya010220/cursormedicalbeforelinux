import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import AuthTabs from './components/AuthTabs';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import SecurityBadges from './components/SecurityBadges';
import SuccessAnimation from './components/SuccessAnimation';
import LoadingSkeleton from './components/LoadingSkeleton';

const LoginRegister = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [showSuccess, setShowSuccess] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(false);

  const handleAuthSuccess = () => {
    setShowSuccess(true);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000000%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Attractive Branding & Features */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:block"
        >
          {/* Hero Section with Gradient Background */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-accent/5 to-primary/20 p-8 mb-8">
            {/* Floating Elements */}
            <div className="absolute top-4 right-4 w-20 h-20 bg-primary/20 rounded-full blur-xl"></div>
            <div className="absolute bottom-4 left-4 w-16 h-16 bg-accent/20 rounded-full blur-xl"></div>
            
            {/* Main Branding */}
            <div className="relative z-10 text-center lg:text-left">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="flex items-center justify-center lg:justify-start space-x-4 mb-6"
              >
                <div className="relative">
                  <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                    <Icon name="Heart" size={36} color="white" strokeWidth={2.5} />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    MediQueue
                  </h1>
                  <p className="text-muted-foreground font-medium">Healthcare Management System</p>
                </div>
              </motion.div>
              
              <motion.h2 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-3xl font-bold text-foreground mb-4"
              >
                {activeTab === 'login' ? 'Welcome Back!' : 'Join Our Platform'}
              </motion.h2>
              
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-lg text-muted-foreground leading-relaxed"
              >
                {activeTab === 'login' 
                  ? 'Access your healthcare dashboard and manage your appointments, records, and communications with ease.'
                  : 'Create your account to start managing your healthcare journey with our comprehensive platform.'
                }
              </motion.p>
            </div>
          </div>

          {/* Animated Features Grid */}
          <div className="space-y-6">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-2xl font-bold text-foreground mb-6 text-center lg:text-left"
            >
              Why Choose <span className="text-primary">MediQueue</span>?
            </motion.h3>
            
            <div className="grid gap-4">
              {[
                {
                  icon: 'Shield',
                  title: 'Secure & HIPAA Compliant',
                  description: 'Your data is protected with enterprise-grade security and HIPAA compliance standards.',
                  color: 'from-green-500 to-emerald-600',
                  bgColor: 'bg-green-500/10'
                },
                {
                  icon: 'Clock',
                  title: '24/7 Access',
                  description: 'Access your healthcare information anytime, anywhere with our mobile-friendly platform.',
                  color: 'from-blue-500 to-cyan-600',
                  bgColor: 'bg-blue-500/10'
                },
                {
                  icon: 'Users',
                  title: 'Multi-Role Support',
                  description: 'Designed for patients, doctors, receptionists, and medical staff with role-specific features.',
                  color: 'from-purple-500 to-pink-600',
                  bgColor: 'bg-purple-500/10'
                },
                {
                  icon: 'Zap',
                  title: 'Fast & Efficient',
                  description: 'Streamlined workflows and intuitive interface for better healthcare management.',
                  color: 'from-orange-500 to-red-600',
                  bgColor: 'bg-orange-500/10'
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + (index * 0.1), duration: 0.6 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="group relative overflow-hidden p-6 bg-card/80 backdrop-blur-sm rounded-2xl border border-border/30 hover:border-primary/30 hover:shadow-xl transition-all duration-300"
                >
                  {/* Gradient Background on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10 flex items-start space-x-4">
                    <div className={`flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon name={feature.icon} size={24} color="white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Decorative Element */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Trust Indicators with Animation */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="mt-8 p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-primary/20"
          >
            <div className="text-center mb-4">
              <h4 className="font-semibold text-foreground mb-2">Trusted by Healthcare Professionals</h4>
            </div>
            <div className="flex items-center justify-center space-x-8 text-sm">
              {[
                { label: 'HIPAA Compliant', color: 'bg-success', pulse: true },
                { label: 'SSL Encrypted', color: 'bg-primary' },
                { label: '99.9% Uptime', color: 'bg-accent' }
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.7 + (index * 0.1), duration: 0.4 }}
                  className="flex items-center space-x-2"
                >
                  <div className={`w-3 h-3 ${item.color} rounded-full ${item.pulse ? 'animate-pulse' : ''}`}></div>
                  <span className="text-muted-foreground font-medium">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side - Authentication Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-md mx-auto"
        >
          <div className="bg-card rounded-2xl shadow-2xl border border-border/50 overflow-hidden">
            {/* Header */}
            <div className="p-6 pb-0">
              <div className="text-center mb-6">
                <Link to="/landing-page" className="inline-flex items-center space-x-3 hover-lift focus-ring rounded-lg">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-xl">
                    <Icon name="Heart" size={28} color="white" strokeWidth={2.5} />
                  </div>
                  <div className="text-left lg:hidden">
                    <h1 className="text-xl font-bold text-foreground">MediQueue</h1>
                    <p className="text-xs text-muted-foreground">Healthcare Management</p>
                  </div>
                </Link>
                
                <div className="mt-4 lg:mt-0">
                  <h2 className="text-2xl font-bold text-foreground">
                    {activeTab === 'login' ? 'Welcome Back' : 'Create Account'}
                  </h2>
                  <p className="text-muted-foreground mt-2">
                    {activeTab === 'login' ? 'Sign in to access your healthcare dashboard' : 'Join MediQueue to manage your healthcare journey'}
                  </p>
                </div>
              </div>

              <AuthTabs activeTab={activeTab} onTabChange={handleTabChange} />
            </div>

            {/* Form Content */}
            <div className="p-6 pt-0 form-container">
              {isPageLoading ? (
                <LoadingSkeleton />
              ) : (
                <AnimatePresence mode="wait">
                  {activeTab === 'login' ? (
                    <LoginForm key="login" onSuccess={handleAuthSuccess} />
                  ) : (
                    <RegisterForm key="register" onSuccess={handleAuthSuccess} />
                  )}
                </AnimatePresence>
              )}

              <SecurityBadges />
            </div>
          </div>

          {/* Footer Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 text-center"
          >
            <p className="text-sm text-muted-foreground">
              Need help? {' '}
              <Link 
                to="/landing-page" 
                className="text-primary hover:text-primary/80 transition-colors duration-normal focus-ring rounded"
              >
                Contact Support
              </Link>
              {' '} or {' '}
              <Link 
                to="/landing-page" 
                className="text-primary hover:text-primary/80 transition-colors duration-normal focus-ring rounded"
              >
                Visit Homepage
              </Link>
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Success Animation Overlay */}
      <AnimatePresence>
        <SuccessAnimation 
          isVisible={showSuccess} 
          message="Redirecting to your dashboard..."
        />
      </AnimatePresence>

      {/* Emergency Contact (Mobile) */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="fixed bottom-4 right-4 lg:hidden"
      >
        <button className="flex items-center space-x-2 bg-error text-error-foreground px-4 py-2 rounded-full shadow-lg animate-heartbeat">
          <Icon name="Phone" size={16} />
          <span className="text-sm font-medium">Emergency: 911</span>
        </button>
      </motion.div>
    </div>
  );
};

export default LoginRegister;