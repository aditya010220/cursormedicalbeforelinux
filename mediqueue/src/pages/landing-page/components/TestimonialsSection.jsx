import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Patient',
      condition: 'Cardiac Surgery',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b9a1e0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: `The cardiac team at MediQueue saved my life. From the initial consultation to post-surgery care, every step was handled with exceptional professionalism and compassion. Dr. Martinez and his team made me feel confident and cared for throughout the entire process.`,
      date: '2024-06-15'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Patient',
      condition: 'Orthopedic Surgery',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: `After my knee replacement surgery, I was back to playing tennis within 3 months. The rehabilitation program was comprehensive, and the staff was incredibly supportive. I couldn't have asked for better care.`,
      date: '2024-05-22'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',role: 'Patient',condition: 'Pediatric Care',rating: 5,image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: `As a mother of two, I appreciate how the pediatric team makes both children and parents feel comfortable. The doctors are patient, thorough, and genuinely care about our family's wellbeing. Highly recommended!`,
      date: '2024-07-02'
    },
    {
      id: 4,
      name: 'Robert Thompson',
      role: 'Patient',
      condition: 'Emergency Care',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: `When I had a heart attack, the emergency team responded immediately. Their quick action and expertise saved my life. The follow-up care has been outstanding, and I'm now healthier than ever.`,date: '2024-04-18'
    },
    {
      id: 5,
      name: 'Lisa Park',role: 'Patient',condition: 'Oncology',rating: 5,image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',content: `Fighting cancer is never easy, but the oncology team made the journey bearable. Their compassionate care, clear communication, and cutting-edge treatments gave me hope and strength every day.`,date: '2024-03-10'
    }
  ];

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Icon
        key={i}
        name="Star"
        size={16}
        className={i < rating ? 'text-amber-400 fill-current' : 'text-muted-foreground'}
      />
    ));
  };

  return (
    <section className="py-20 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Patient{' '}
            <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Testimonials
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Hear from our patients about their experiences and how our dedicated healthcare 
            team has made a positive impact on their lives and recovery journeys.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 p-8 sm:p-12"
              >
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Testimonial Content */}
                  <div>
                    <div className="flex items-center mb-6">
                      {renderStars(testimonials[currentIndex].rating)}
                      <span className="ml-2 text-sm text-muted-foreground">
                        {testimonials[currentIndex].rating}.0 out of 5
                      </span>
                    </div>

                    <blockquote className="text-lg sm:text-xl text-foreground leading-relaxed mb-6">
                      "{testimonials[currentIndex].content}"
                    </blockquote>

                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <Image
                          src={testimonials[currentIndex].image}
                          alt={testimonials[currentIndex].name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                        />
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                          <Icon name="Check" size={12} className="text-success-foreground" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {testimonials[currentIndex].name}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {testimonials[currentIndex].condition} Patient
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(testimonials[currentIndex].date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Visual Elements */}
                  <div className="relative">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-4">
                        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
                          <div className="flex items-center space-x-2 mb-2">
                            <Icon name="Heart" size={16} className="text-error" />
                            <span className="text-sm font-medium text-foreground">Recovery Rate</span>
                          </div>
                          <div className="text-2xl font-bold text-foreground">98.5%</div>
                        </div>
                        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
                          <div className="flex items-center space-x-2 mb-2">
                            <Icon name="Clock" size={16} className="text-primary" />
                            <span className="text-sm font-medium text-foreground">Avg. Wait Time</span>
                          </div>
                          <div className="text-2xl font-bold text-foreground">12 min</div>
                        </div>
                      </div>
                      <div className="space-y-4 mt-8">
                        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
                          <div className="flex items-center space-x-2 mb-2">
                            <Icon name="Users" size={16} className="text-accent" />
                            <span className="text-sm font-medium text-foreground">Patients Served</span>
                          </div>
                          <div className="text-2xl font-bold text-foreground">25,000+</div>
                        </div>
                        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
                          <div className="flex items-center space-x-2 mb-2">
                            <Icon name="Award" size={16} className="text-warning" />
                            <span className="text-sm font-medium text-foreground">Satisfaction</span>
                          </div>
                          <div className="text-2xl font-bold text-foreground">4.9/5</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-primary scale-125' : 'bg-muted-foreground/30'
                  }`}
                />
              ))}
            </div>

            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="hover-lift"
              >
                <Icon name="ChevronLeft" size={16} />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="hover-lift"
              >
                <Icon name="ChevronRight" size={16} />
              </Button>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-6">Trusted by thousands of patients</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={20} className="text-primary" />
              <span className="text-sm font-medium">HIPAA Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Award" size={20} className="text-accent" />
              <span className="text-sm font-medium">JCI Accredited</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="CheckCircle" size={20} className="text-success" />
              <span className="text-sm font-medium">ISO Certified</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;