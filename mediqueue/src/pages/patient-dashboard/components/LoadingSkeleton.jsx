import React from 'react';
import { motion } from 'framer-motion';

const LoadingSkeleton = ({ type = 'default' }) => {
  const SkeletonBox = ({ className, animate = true }) => (
    <div className={`bg-muted rounded ${animate ? 'animate-skeleton' : ''} ${className}`} />
  );

  const renderBookingFormSkeleton = () => (
    <div className="bg-card rounded-lg border border-border shadow-clinical p-6">
      <div className="flex items-center space-x-3 mb-6">
        <SkeletonBox className="w-10 h-10 rounded-lg" />
        <div className="space-y-2">
          <SkeletonBox className="h-5 w-48" />
          <SkeletonBox className="h-4 w-64" />
        </div>
      </div>
      
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <SkeletonBox className="h-4 w-24" />
            <SkeletonBox className="h-10 w-full" />
          </div>
          <div className="space-y-2">
            <SkeletonBox className="h-4 w-32" />
            <SkeletonBox className="h-10 w-full" />
          </div>
        </div>
        
        <div className="space-y-3">
          <SkeletonBox className="h-4 w-36" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {[...Array(8)].map((_, i) => (
              <SkeletonBox key={i} className="h-12 w-full" />
            ))}
          </div>
        </div>
        
        <div className="space-y-2">
          <SkeletonBox className="h-4 w-28" />
          <SkeletonBox className="h-10 w-full" />
        </div>
        
        <div className="space-y-2">
          <SkeletonBox className="h-4 w-32" />
          <SkeletonBox className="h-24 w-full" />
        </div>
        
        <SkeletonBox className="h-12 w-full" />
      </div>
    </div>
  );

  const renderTableSkeleton = () => (
    <div className="bg-card rounded-lg border border-border shadow-clinical">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <SkeletonBox className="w-10 h-10 rounded-lg" />
            <div className="space-y-2">
              <SkeletonBox className="h-5 w-36" />
              <SkeletonBox className="h-4 w-24" />
            </div>
          </div>
          <div className="flex space-x-3">
            <SkeletonBox className="h-10 w-48" />
            <SkeletonBox className="h-10 w-48" />
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <div className="hidden md:block">
          <div className="bg-muted/50 px-6 py-4">
            <div className="grid grid-cols-5 gap-4">
              {[...Array(5)].map((_, i) => (
                <SkeletonBox key={i} className="h-4 w-24" />
              ))}
            </div>
          </div>
          <div className="divide-y divide-border">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="px-6 py-4">
                <div className="grid grid-cols-5 gap-4 items-center">
                  <div className="space-y-1">
                    <SkeletonBox className="h-4 w-32" />
                    <SkeletonBox className="h-3 w-20" />
                  </div>
                  <div className="flex items-center space-x-3">
                    <SkeletonBox className="w-8 h-8 rounded-full" />
                    <div className="space-y-1">
                      <SkeletonBox className="h-4 w-28" />
                      <SkeletonBox className="h-3 w-20" />
                    </div>
                  </div>
                  <SkeletonBox className="h-4 w-40" />
                  <SkeletonBox className="h-6 w-20 rounded-full" />
                  <div className="flex space-x-2">
                    <SkeletonBox className="h-8 w-20" />
                    <SkeletonBox className="h-8 w-16" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="md:hidden p-4 space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-muted/30 rounded-lg p-4 border border-border">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <SkeletonBox className="w-10 h-10 rounded-full" />
                  <div className="space-y-1">
                    <SkeletonBox className="h-4 w-32" />
                    <SkeletonBox className="h-3 w-24" />
                  </div>
                </div>
                <SkeletonBox className="h-6 w-20 rounded-full" />
              </div>
              <div className="space-y-2 mb-4">
                <SkeletonBox className="h-3 w-28" />
                <SkeletonBox className="h-3 w-24" />
                <SkeletonBox className="h-3 w-full" />
              </div>
              <div className="flex space-x-2">
                <SkeletonBox className="h-8 flex-1" />
                <SkeletonBox className="h-8 flex-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderUploadSkeleton = () => (
    <div className="bg-card rounded-lg border border-border shadow-clinical p-6">
      <div className="flex items-center space-x-3 mb-6">
        <SkeletonBox className="w-10 h-10 rounded-lg" />
        <div className="space-y-2">
          <SkeletonBox className="h-5 w-48" />
          <SkeletonBox className="h-4 w-64" />
        </div>
      </div>
      
      <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
        <SkeletonBox className="w-16 h-16 rounded-full mx-auto mb-4" />
        <SkeletonBox className="h-6 w-48 mx-auto mb-2" />
        <SkeletonBox className="h-4 w-32 mx-auto mb-4" />
        <SkeletonBox className="h-10 w-32 mx-auto" />
      </div>
    </div>
  );

  const renderSidebarSkeleton = () => (
    <div className="bg-card rounded-lg border border-border shadow-clinical">
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <SkeletonBox className="w-5 h-5" />
          <SkeletonBox className="h-5 w-32" />
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="p-3 rounded-lg border border-border">
            <div className="flex items-center space-x-3">
              <SkeletonBox className="w-5 h-5" />
              <div className="flex-1 space-y-1">
                <SkeletonBox className="h-4 w-24" />
                <SkeletonBox className="h-3 w-32" />
              </div>
              <SkeletonBox className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-border">
        <SkeletonBox className="h-4 w-20 mb-3" />
        <div className="space-y-3">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="p-3 bg-muted/30 rounded-lg border border-border">
              <div className="flex items-start space-x-3">
                <SkeletonBox className="w-8 h-8 rounded-full" />
                <div className="flex-1 space-y-1">
                  <SkeletonBox className="h-4 w-28" />
                  <SkeletonBox className="h-3 w-32" />
                  <SkeletonBox className="h-3 w-16" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderDefaultSkeleton = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {renderBookingFormSkeleton()}
          {renderTableSkeleton()}
          {renderUploadSkeleton()}
        </div>
        <div className="space-y-6">
          {renderSidebarSkeleton()}
        </div>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="animate-fade-in"
    >
      {type === 'booking-form' && renderBookingFormSkeleton()}
      {type === 'table' && renderTableSkeleton()}
      {type === 'upload' && renderUploadSkeleton()}
      {type === 'sidebar' && renderSidebarSkeleton()}
      {type === 'default' && renderDefaultSkeleton()}
    </motion.div>
  );
};

export default LoadingSkeleton;