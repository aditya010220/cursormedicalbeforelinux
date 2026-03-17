import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });

  const services = [
    {
      icon: 'Heart',
      title: 'Cardiology',
      description: 'Comprehensive heart care including diagnostics, interventional procedures, and cardiac rehabilitation.',
      features: ['ECG & Echo', 'Cardiac Catheterization', 'Heart Surgery', 'Preventive Care'],
      color: 'bg-red-500',
      urgent: true
    },
    {
      icon: 'Brain',
      title: 'Neurology',
      description: 'Advanced neurological care for brain, spine, and nervous system disorders.',
      features: ['Brain Imaging', 'Stroke Treatment', 'Epilepsy Care', 'Neurosurgery'],
      color: 'bg-purple-500'
    },
    {
      icon: 'Bone',
      title: 'Orthopedics',
      description: 'Expert treatment for bone, joint, and musculoskeletal conditions.',
      features: ['Joint Replacement', 'Sports Medicine', 'Fracture Care', 'Rehabilitation'],
      color: 'bg-blue-500'
    },
    {
      icon: 'Baby',
      title: 'Pediatrics',
      description: 'Specialized healthcare services for infants, children, and adolescents.',
      features: ['Well-Child Visits', 'Immunizations', 'Growth Monitoring', 'Sick Care'],
      color: 'bg-green-500'
    },
    {
      icon: 'Eye',
      title: 'Ophthalmology',
      description: 'Complete eye care services from routine exams to complex surgeries.',
      features: ['Eye Exams', 'Cataract Surgery', 'Retinal Care', 'LASIK'],
      color: 'bg-amber-500'
    },
    {
      icon: 'Scissors',
      title: 'Surgery',
      description: 'State-of-the-art surgical procedures with minimally invasive techniques.',
      features: ['General Surgery', 'Laparoscopy', 'Emergency Surgery', 'Day Surgery'],
      color: 'bg-red-600',
      urgent: true
    },
    {
      icon: 'Stethoscope',
      title: 'Internal Medicine',
      description: 'Primary care and management of adult diseases and chronic conditions.',
      features: ['Health Screenings', 'Chronic Disease', 'Preventive Care', 'Wellness'],
      color: 'bg-teal-500'
    },
    {
      icon: 'Activity',
      title: 'Emergency Care',
      description: '24/7 emergency services with rapid response and critical care capabilities.',
      features: ['Trauma Care', 'Critical Care', 'Ambulance Service', 'Emergency Surgery'],
      color: 'bg-red-500',
      urgent: true
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our Medical{' '}
            <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive healthcare services delivered by our team of experienced specialists 
            using the latest medical technology and evidence-based practices.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`
                relative bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-lg 
                transition-all duration-300 hover-lift group cursor-pointer
                ${service.urgent ? 'ring-2 ring-error/20' : ''}
              `}
            >
              {/* Urgent Badge */}
              {service.urgent && (
                <div className="absolute -top-2 -right-2 bg-error text-error-foreground text-xs px-2 py-1 rounded-full animate-heartbeat">
                  24/7
                </div>
              )}

              {/* Icon */}
              <div className={`
                w-14 h-14 ${service.color} rounded-lg flex items-center justify-center mb-4
                group-hover:scale-110 transition-transform duration-300
              `}>
                <Icon name={service.icon} size={24} color="white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span className="text-xs text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-8 sm:p-12"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Need Medical Attention?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Don't wait when it comes to your health. Book an appointment with our specialists 
            or contact our emergency services for immediate care.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="default"
              size="lg"
              iconName="Calendar"
              iconPosition="left"
              iconSize={20}
              className="hover-lift shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              onClick={() => window.location.href = '/login-register'}
            >
              Book Appointment
            </Button>
            
            <Button
              variant="destructive"
              size="lg"
              iconName="Phone"
              iconPosition="left"
              iconSize={20}
              className="hover-lift animate-heartbeat"
              onClick={() => window.open('tel:+15551234567')}
            >
              Emergency: (555) 123-4567
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;