
import React, { useState, useEffect, useRef } from 'react';
import type { ChatMessage } from '../types';
import { ChatIcon } from './icons/ChatIcon';
import { CloseIcon } from './icons/CloseIcon';
import { SendIcon } from './icons/SendIcon';

interface ChatbotProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  isTopicSet: boolean;
}

export const Chatbot: React.FC<ChatbotProps> = ({
  isOpen,
  setIsOpen,
  messages,
  onSendMessage,
  isLoading,
  isTopicSet,
}) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading) {
      handleSend();
    }
  };

  if (!isTopicSet) return null;

  return (
    <>
      {/* Chat Bubble */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 w-16 h-16 rounded-full bg-primary text-primary-content flex items-center justify-center shadow-medium transform transition-all duration-300 ease-smooth hover:scale-110 hover:bg-primary-focus ${isOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}
        aria-label="Toggle chat"
      >
        <ChatIcon className="w-8 h-8" />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 w-[calc(100%-3rem)] sm:w-96 h-[70vh] sm:h-[600px] bg-white rounded-2xl shadow-medium flex flex-col transition-all duration-300 ease-smooth origin-bottom-right border border-base-200/50 ${isOpen ? 'scale-100 opacity-100' : 'scale-90 opacity-0 pointer-events-none'}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 bg-base-100/50 rounded-t-2xl border-b border-base-200">
          <h3 className="font-bold text-lg text-base-content">Learning Assistant</h3>
          <button onClick={() => setIsOpen(false)} className="text-base-300 hover:text-base-content transition-colors">
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto bg-base-100/30">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] py-2 px-4 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-content rounded-br-lg'
                      : 'bg-base-200 text-base-content rounded-bl-lg'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] py-2 px-4 rounded-2xl bg-base-200 text-base-content rounded-bl-lg">
                  <div className="flex items-center space-x-2 p-1">
                    <div className="w-2 h-2 bg-base-300 rounded-full animate-pulse-dot [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-base-300 rounded-full animate-pulse-dot [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-base-300 rounded-full animate-pulse-dot"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input */}
        <div className="p-3 border-t border-base-200 bg-white rounded-b-2xl">
          <div className="flex items-center space-x-2 bg-base-200 rounded-lg p-1">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask a question..."
              className="flex-1 bg-transparent px-3 py-2 text-sm text-base-content placeholder-base-300 focus:outline-none"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="w-9 h-9 flex-shrink-0 flex items-center justify-center bg-primary rounded-md text-primary-content transition-colors hover:bg-primary-focus disabled:bg-base-300/50"
            >
              <SendIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
