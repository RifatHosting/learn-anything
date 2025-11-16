
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-20 bg-base-100/80 backdrop-blur-md border-b border-base-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center space-x-3">
          <SparklesIcon className="w-7 h-7 text-primary" />
          <h1 className="text-2xl font-bold text-base-content tracking-tighter">
            Learn Anything <span className="opacity-70">AI</span>
          </h1>
        </div>
      </div>
    </header>
  );
};
