
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface LearningPlanData {
  explanation: string;
  examples: string;
  quiz: QuizQuestion[];
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}
