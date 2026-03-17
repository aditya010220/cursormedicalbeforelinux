import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { label: 'About Us', href: '#about' },
        { label: 'Our Services', href: '#services' },
        { label: 'Contact Us', href: '#contact' },
        { label: 'Emergency Care', href: 'tel:+15551234567' },
        { label: 'Patient Portal', href: '/login-register' }
      ]
    },
    {
      title: 'Medical Services',
      links: [
        { label: 'Cardiology', href: '#services' },
        { label: 'Neurology', href: '#services' },
        { label: 'Orthopedics', href: '#services' },
        { label: 'Pediatrics', href: '#services' },
        { label: 'Surgery', href: '#services' }
      ]
    },
    {
      title: 'Patient Resources',
      links: [
        { label: 'Book Appointment', href: '/login-register' },
        { label: 'Medical Records', href: '/login-register' },
        { label: 'Insurance Info', href: '#contact' },
        { label: 'Billing Support', href: '#contact' },
        { label: 'Health Education', href: '#services' }
      ]
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', href: '#contact' },
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms of Service', href: '#' },
        { label: 'Accessibility', href: '#' },
        { label: 'Feedback', href: '#contact' }
      ]
    }
  ];

  const socialLinks = [
    { icon: 'Facebook', href: '#', label: 'Facebook' },
    { icon: 'Twitter', href: '#', label: 'Twitter' },
    { icon: 'Instagram', href: '#', label: 'Instagram' },
    { icon: 'Linkedin', href: '#', label: 'LinkedIn' },
    { icon: 'Youtube', href: '#', label: 'YouTube' }
  ];

  const certifications = [
    { icon: 'Shield', label: 'HIPAA Compliant', description: 'Patient Privacy Protected' },
    { icon: 'Award', label: 'JCI Accredited', description: 'International Standards' },
    { icon: 'CheckCircle', label: 'ISO Certified', description: 'Quality Management' },
    { icon: 'Lock', label: 'SSL Secured', description: 'Data Encryption' }
  ];

  const handleLinkClick = (href) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (href.startsWith('tel:')) {
      window.open(href);
    } else {
      window.location.href = href;
    }
  };

  return (
    <footer className="bg-foreground text-background" ref={ref}>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-lg">
                <Icon name="Heart" size={28} color="white" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-background">MediQueue</span>
                <span className="text-sm text-background/70 -mt-1">Healthcare Management</span>
              </div>
            </div>

            <p className="text-background/80 mb-6 leading-relaxed">
              Providing exceptional healthcare services with compassion, innovation, and excellence. 
              Your health and wellbeing are our top priorities, and we're committed to delivering 
              world-class medical care to our community.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <Icon name="MapPin" size={16} className="text-primary" />
                <span className="text-sm text-background/80">123 Healthcare Avenue, Medical District, NY 10001</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Phone" size={16} className="text-primary" />
                <span className="text-sm text-background/80">Emergency: (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Mail" size={16} className="text-primary" />
                <span className="text-sm text-background/80">info@mediqueue.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.button
                  key={social.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  onClick={() => handleLinkClick(social.href)}
                  className="w-10 h-10 bg-background/10 hover:bg-primary rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <Icon name={social.icon} size={18} className="text-background hover:text-white" />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + sectionIndex * 0.1 }}
            >
              <h3 className="text-lg font-semibold text-background mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-background/70 hover:text-primary transition-colors duration-300 text-sm"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 pt-8 border-t border-background/20"
        >
          <h3 className="text-lg font-semibold text-background mb-6 text-center">
            Trust & Security Certifications
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="flex flex-col items-center text-center p-4 bg-background/5 rounded-lg hover:bg-background/10 transition-colors duration-300"
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-3">
                  <Icon name={cert.icon} size={24} className="text-primary" />
                </div>
                <h4 className="font-medium text-background text-sm mb-1">{cert.label}</h4>
                <p className="text-xs text-background/60">{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Emergency CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12 bg-gradient-to-r from-error/20 to-warning/20 border border-error/30 rounded-2xl p-8 text-center"
        >
          <div className="flex items-center justify-center mb-4">
            <Icon name="AlertTriangle" size={32} className="text-error animate-heartbeat" />
          </div>
          <h3 className="text-xl font-bold text-background mb-2">24/7 Emergency Services</h3>
          <p className="text-background/80 mb-6">
            Medical emergencies don't wait. Our emergency department is always ready to provide 
            immediate, life-saving care when you need it most.
          </p>
          <Button
            variant="destructive"
            size="lg"
            iconName="Phone"
            iconPosition="left"
            iconSize={20}
            className="animate-heartbeat"
            onClick={() => window.open('tel:+15551234567')}
          >
            Call Emergency: (555) 123-4567
          </Button>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="border-t border-background/20 py-6"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4 text-sm text-background/60">
              <span>© {currentYear} MediQueue Healthcare. All rights reserved.</span>
              <span>•</span>
              <button 
                onClick={() => handleLinkClick('#')}
                className="hover:text-primary transition-colors duration-300"
              >
                Privacy Policy
              </button>
              <span>•</span>
              <button 
                onClick={() => handleLinkClick('#')}
                className="hover:text-primary transition-colors duration-300"
              >
                Terms of Service
              </button>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-background/60">
              <span>Made with</span>
              <Icon name="Heart" size={16} className="text-error animate-heartbeat" />
              <span>for better healthcare</span>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;