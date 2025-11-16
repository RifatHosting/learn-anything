
import React, { useState, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LearningPlan } from './components/LearningPlan';
import { Chatbot } from './components/Chatbot';
import type { LearningPlanData, ChatMessage } from './types';
import { generateLearningPlan } from './services/geminiService';
import { GoogleGenAI, Chat } from '@google/genai';

const Footer: React.FC = () => {
  return (
    <footer className="bg-base-100 text-base-300 mt-16 py-6 border-t border-base-200">
      <div className="container mx-auto px-4 text-center text-sm">
        <p>© 2024 Learn Anything AI | Created by Rifat Radli Hidayat (CEO & Founder)</p>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [learningPlan, setLearningPlan] = useState<LearningPlanData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      sender: 'bot',
      text: "Hello! I'm your learning assistant. Ask me anything about your topic!",
    },
  ]);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);

  const chatRef = useRef<Chat | null>(null);

  const handleTopicSubmit = async (submittedTopic: string) => {
    if (!submittedTopic.trim()) return;

    setIsLoading(true);
    setLearningPlan(null);
    setError(null);
    setTopic(submittedTopic);

    try {
      const plan = await generateLearningPlan(submittedTopic);
      setLearningPlan(plan);
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to generate learning plan. ${errorMessage} Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChatMessage = useCallback(async (newMessage: string) => {
    if (!newMessage.trim()) return;

    setChatMessages((prev) => [...prev, { sender: 'user', text: newMessage }]);
    setIsChatLoading(true);

    try {
      if (!chatRef.current) {
        if (!process.env.API_KEY) {
          throw new Error('API_KEY environment variable not set');
        }
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        chatRef.current = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction: `You are a helpful learning assistant specialized in the topic of "${topic}". Your goal is to answer questions clearly and concisely to help the user understand the subject better. Keep your answers focused on the topic.`,
          },
        });
      }

      const response = await chatRef.current.sendMessage({ message: newMessage });
      const botResponse = response.text;
      
      setChatMessages((prev) => [...prev, { sender: 'bot', text: botResponse }]);
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setChatMessages((prev) => [
        ...prev,
        { sender: 'bot', text: `Sorry, I ran into an error: ${errorMessage}` },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  }, [topic]);

  const reset = () => {
    setTopic('');
    setLearningPlan(null);
    setError(null);
    chatRef.current = null;
    setChatMessages([
        {
          sender: 'bot',
          text: "Hello! I'm your learning assistant. Ask me anything about your topic!",
        },
    ]);
  };

  return (
    <div className="text-base-content flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-10 md:py-16">
        {!learningPlan && (
          <Hero
            onTopicSubmit={handleTopicSubmit}
            isLoading={isLoading}
            error={error}
          />
        )}
        {learningPlan && (
          <div className="animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
                <h1 className="text-3xl md:text-4xl font-bold text-base-content">
                    Learning: <span className="text-primary/80">{topic}</span>
                </h1>
                <button 
                    onClick={reset}
                    className="border border-base-300 text-base-content px-4 py-2 rounded-lg font-semibold hover:bg-base-200 hover:border-base-content/50 transition-colors duration-300 ease-smooth self-start md:self-center"
                >
                    Learn Something New
                </button>
            </div>
            <LearningPlan plan={learningPlan} />
          </div>
        )}
      </main>
      <Chatbot 
        isOpen={isChatOpen}
        setIsOpen={setIsChatOpen}
        messages={chatMessages}
        onSendMessage={handleNewChatMessage}
        isLoading={isChatLoading}
        isTopicSet={!!topic}
      />
      <Footer />
    </div>
  );
};

export default App;
