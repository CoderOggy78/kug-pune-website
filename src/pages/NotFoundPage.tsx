import React from 'react';
import { Button } from '../components/common/Button';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-md mx-auto px-4 py-32 text-center space-y-6">
      <div className="text-6xl font-mono font-semibold text-[#4f5d90]">404</div>
      <h1 className="text-2xl font-semibold text-[#222324]">Page Not Found</h1>
      <p className="text-sm text-[#9CA3AF]">
        The page you are looking for does not exist or has been moved to a new route.
      </p>
      <div className="pt-2">
        <Button to="/" variant="secondary">
          <ArrowLeft size={16} />
          <span>Return Home</span>
        </Button>
      </div>
    </div>
  );
};
