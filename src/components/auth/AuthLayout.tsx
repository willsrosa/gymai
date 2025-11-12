import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dumbbell } from 'lucide-react';

const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary p-4">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
            <a href="/" className="inline-flex items-center space-x-2">
                <Dumbbell className="h-10 w-10 text-primary" />
                <span className="text-3xl font-bold text-foreground">Gym AI</span>
            </a>
        </div>
        <div className="bg-card p-8 rounded-xl shadow-lg border">
          <Outlet />
        </div>
      </motion.div>
    </div>
  );
};

export default AuthLayout;
