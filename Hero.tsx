
import React, { useState } from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface HeroProps {
  onTopicSubmit: (topic: string) => void;
  isLoading: boolean;
  error: string | null;
}

export const Hero: React.FC<HeroProps> = ({ onTopicSubmit, isLoading, error }) => {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onTopicSubmit(topic);
  };

  return (
    <div className="text-center py-16 md:py-24 animate-slide-in-up">
      <h1 className="text-4xl md:text-6xl font-extrabold text-base-content mb-4 leading-tight tracking-tighter">
        Learn Anything, <span className="text-primary/80">Instantly</span>.
      </h1>
      <p className="text-lg md:text-xl text-base-300 max-w-3xl mx-auto mb-10">
        Just type in what you want to learn, and our AI will create a personalized learning plan for you, complete with explanations, examples, and a quiz.
      </p>

      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center gap-3 bg-white p-2 rounded-xl border border-base-200 shadow-subtle focus-within:ring-2 focus-within:ring-primary/50 transition-all duration-300 ease-smooth">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., 'React Hooks' or 'The Theory of Relativity'"
            className="w-full sm:flex-1 bg-transparent text-lg px-5 py-3 text-base-content placeholder-base-300 focus:outline-none"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-primary-content font-semibold px-8 py-4 rounded-lg hover:bg-primary-focus transition-all duration-300 ease-smooth disabled:bg-base-200 disabled:text-base-300 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-primary-content border-t-transparent rounded-full animate-spin"></div>
                Generating...
              </>
            ) : (
                <>
                <SparklesIcon className="w-5 h-5" />
                <span>Generate Plan</span>
                </>
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="mt-6 bg-red-50 border border-red-200 text-red-800 p-4 rounded-lg animate-fade-in max-w-2xl mx-auto text-left" role="alert">
            <p className="font-bold">An Error Occurred</p>
            <p className="text-sm">{error}</p>
        </div>
      )}
    </div>
  );
};
