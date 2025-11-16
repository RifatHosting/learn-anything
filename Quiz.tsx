
import React, { useState } from 'react';
import type { QuizQuestion } from '../types';

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

interface QuizProps {
  questions: QuizQuestion[];
}

export const Quiz: React.FC<QuizProps> = ({ questions }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(string | null)[]>(Array(questions.length).fill(null));
  const [showResults, setShowResults] = useState(false);

  const handleAnswerSelect = (option: string) => {
    if (showResults) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = option;
    setSelectedAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
  };
  
  const resetQuiz = () => {
      setCurrentQuestionIndex(0);
      setSelectedAnswers(Array(questions.length).fill(null));
      setShowResults(false);
  }

  const score = selectedAnswers.filter((answer, index) => answer === questions[index].correctAnswer).length;

  if (showResults) {
    return (
      <div className="bg-base-100 p-6 rounded-lg animate-fade-in">
        <h3 className="text-2xl font-bold text-center mb-2">Quiz Results</h3>
        <p className="text-center text-5xl font-bold mb-6">
          <span className="text-primary">{score}</span>
          <span className="text-base-300"> / {questions.length}</span>
        </p>
        <div className="space-y-4">
          {questions.map((q, index) => {
            const isCorrect = selectedAnswers[index] === q.correctAnswer;
            return (
                <div key={index} className="border border-base-200 p-4 rounded-lg">
                    <div className="flex items-start gap-3">
                        <div className={`mt-1 flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full ${isCorrect ? 'bg-green-500/20 text-green-700' : 'bg-red-500/20 text-red-700'}`}>
                           {isCorrect ? <CheckIcon/> : <XIcon/>}
                        </div>
                        <div>
                            <p className="font-semibold">{q.question}</p>
                            <p className={`text-sm ${isCorrect ? 'text-base-300' : 'text-red-600'}`}>Your answer: {selectedAnswers[index] || "Not answered"}</p>
                            {!isCorrect && <p className="text-sm text-green-700">Correct answer: {q.correctAnswer}</p>}
                        </div>
                    </div>
                </div>
            )
          })}
        </div>
        <div className="text-center mt-8">
            <button onClick={resetQuiz} className="bg-primary text-primary-content px-6 py-2 rounded-lg font-semibold hover:bg-primary-focus transition-colors ease-smooth">
                Try Again
            </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const selectedOption = selectedAnswers[currentQuestionIndex];

  return (
    <div>
      <p className="text-sm text-base-300 mb-2">
        Question {currentQuestionIndex + 1} of {questions.length}
      </p>
      <div className="mb-4">
        <p className="text-xl font-semibold">{currentQuestion.question}</p>
      </div>
      <div className="space-y-3">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerSelect(option)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ease-smooth ${
              selectedOption === option
                ? 'bg-primary/5 border-primary ring-2 ring-primary/50'
                : 'bg-base-100/50 border-base-200 hover:border-primary/50'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="flex justify-between items-center mt-8">
        <button
          onClick={prevQuestion}
          disabled={currentQuestionIndex === 0}
          className="border border-base-300 text-base-content px-4 py-2 rounded-lg font-semibold hover:bg-base-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        
        {currentQuestionIndex === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={!selectedOption}
            className="bg-primary text-primary-content px-6 py-2 rounded-lg font-semibold hover:bg-primary-focus disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Quiz
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            disabled={!selectedOption}
            className="bg-primary text-primary-content px-6 py-2 rounded-lg font-semibold hover:bg-primary-focus disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
};
