import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });

  const features = [
    {
      icon: 'Heart',
      title: 'Compassionate Care',
      description: 'Our team of dedicated healthcare professionals provides personalized, compassionate care tailored to each patient\'s unique needs.'
    },
    {
      icon: 'Shield',
      title: 'Advanced Technology',
      description: 'State-of-the-art medical equipment and cutting-edge technology ensure accurate diagnosis and effective treatment.'
    },
    {
      icon: 'Clock',
      title: '24/7 Emergency',
      description: 'Round-the-clock emergency services with rapid response times and immediate access to critical care specialists.'
    },
    {
      icon: 'Award',
      title: 'Excellence Recognition',
      description: 'Nationally recognized for quality care, patient safety, and clinical excellence with multiple healthcare awards.'
    }
  ];

  const stats = [
    { number: '25,000+', label: 'Patients Treated Annually', icon: 'Users' },
    { number: '50+', label: 'Medical Specialists', icon: 'UserCheck' },
    { number: '15', label: 'Years of Excellence', icon: 'Calendar' },
    { number: '98%', label: 'Patient Satisfaction', icon: 'Heart' }
  ];

  return (
    <section id="about" className="py-20 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            About{' '}
            <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              MediQueue
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            For over 15 years, MediQueue has been at the forefront of healthcare innovation, 
            providing exceptional medical services with a commitment to patient-centered care 
            and clinical excellence.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
              Leading Healthcare Innovation
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Our mission is to provide accessible, high-quality healthcare services that improve 
              the lives of our patients and strengthen our community. We combine advanced medical 
              technology with compassionate care to deliver exceptional outcomes.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              From routine check-ups to complex surgical procedures, our multidisciplinary team 
              of healthcare professionals works collaboratively to ensure every patient receives 
              personalized, comprehensive care.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name={feature.icon} size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Medical team consultation"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
            </div>

            {/* Floating Certification Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-lg"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <Icon name="Award" size={24} className="text-accent-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">JCI Accredited</p>
                  <p className="text-sm text-muted-foreground">International Standards</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Icon name={stat.icon} size={24} className="text-primary" />
              </div>
              <motion.div
                initial={{ scale: 1 }}
                animate={isInView ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                className="text-2xl sm:text-3xl font-bold text-foreground mb-2"
              >
                {stat.number}
              </motion.div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;