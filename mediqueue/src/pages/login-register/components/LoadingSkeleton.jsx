import React from 'react';
import { motion } from 'framer-motion';

const LoadingSkeleton = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      {/* Form fields skeleton */}
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded animate-skeleton w-20"></div>
          <div className="h-10 bg-muted rounded animate-skeleton"></div>
        </div>
        
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded animate-skeleton w-16"></div>
          <div className="h-10 bg-muted rounded animate-skeleton"></div>
        </div>
        
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded animate-skeleton w-12"></div>
          <div className="h-10 bg-muted rounded animate-skeleton"></div>
        </div>
      </div>
      
      {/* Checkbox skeleton */}
      <div className="flex items-center space-x-2">
        <div className="w-4 h-4 bg-muted rounded animate-skeleton"></div>
        <div className="h-4 bg-muted rounded animate-skeleton w-24"></div>
      </div>
      
      {/* Button skeleton */}
      <div className="h-10 bg-muted rounded animate-skeleton"></div>
      
      {/* Divider skeleton */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-muted"></div>
        </div>
        <div className="relative flex justify-center">
          <div className="h-4 bg-card px-2">
            <div className="h-4 bg-muted rounded animate-skeleton w-32"></div>
          </div>
        </div>
      </div>
      
      {/* Social buttons skeleton */}
      <div className="grid grid-cols-2 gap-3">
        <div className="h-10 bg-muted rounded animate-skeleton"></div>
        <div className="h-10 bg-muted rounded animate-skeleton"></div>
      </div>
    </motion.div>
  );
};

export default LoadingSkeleton;