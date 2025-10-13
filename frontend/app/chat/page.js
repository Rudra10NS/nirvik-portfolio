'use client';

import ChatbotWidget from '../../components/ChatbotWidget.js';

export default function ChatPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4 bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent">
            Let's Chat
          </h1>
          <p className="text-gray-400 text-lg">
            Ask me anything about my background, projects, or experience
          </p>
        </div>
        <ChatbotWidget />
      </div>
    </div>
  );
}