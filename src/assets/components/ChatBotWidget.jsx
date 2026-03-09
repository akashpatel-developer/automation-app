import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      message: "Hello! I'm NavAstra AI Assistant. How can I help you today?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  const toggleChat = () => setIsOpen(!isOpen);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      message: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: prev.length + 1,
          type: 'bot',
          message: getBotResponse(inputMessage),
          timestamp: new Date()
        }
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotResponse = (userInput) => {
    const input = userInput.toLowerCase();
    if (input.includes('price') || input.includes('cost') || input.includes('pricing')) {
      return 'Our pricing starts from ₹25,000/month for basic automation.';
    }
    if (input.includes('chatbot') || input.includes('bot')) {
      return 'We create AI chatbots in Hindi & English for support, lead gen, and orders.';
    }
    if (input.includes('automation') || input.includes('workflow')) {
      return 'We offer workflow automation including task automation & data integration.';
    }
    if (input.includes('demo') || input.includes('example')) {
      return 'You can book a personalized demo via our contact form.';
    }
    if (input.includes('contact') || input.includes('call')) {
      return 'Reach us at hello@navastranautomation.com or +91 9876543210.';
    }
    if (input.includes('hello') || input.includes('hi')) {
      return 'Hello! Welcome to NavAstra Automation.';
    }
    return "That's a great question! I can connect you with our experts.";
  };

  const formatTime = (date) => date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <>
      {/* Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={toggleChat}
          className="w-16 h-16 bg-cyan-400 hover:bg-cyan-300 text-black rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110"
        >
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-96 bg-gray-900 border border-gray-700 shadow-2xl z-50 flex flex-col">
          {/* Header */}
          <div className="bg-gray-800 p-4 border-b border-gray-700 flex items-center space-x-3">
            <div className="w-8 h-8 bg-cyan-400 rounded-full flex items-center justify-center">
              <Bot size={16} className="text-black" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-sm">NavAstra AI Assistant</h3>
              <p className="text-xs text-gray-400">Online • Responds instantly</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex items-start space-x-2 max-w-xs ${msg.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${msg.type === 'user' ? 'bg-blue-500' : 'bg-cyan-400'}`}>
                    {msg.type === 'user' ? <User size={12} className="text-white"/> : <Bot size={12} className="text-black"/>}
                  </div>
                  <div className={`px-3 py-2 text-sm ${msg.type === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-100'}`} style={{ borderRadius: '6px' }}>
                    <p>{msg.message}</p>
                    <p className={`text-xs mt-1 ${msg.type === 'user' ? 'text-blue-200' : 'text-gray-400'}`}>
                      {formatTime(msg.timestamp)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2 max-w-xs">
                  <div className="w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center">
                    <Bot size={12} className="text-black" />
                  </div>
                  <div className="bg-gray-700 px-3 py-2 text-sm" style={{ borderRadius: '6px' }}>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef}></div>
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} className="p-4 border-t border-gray-700 bg-gray-800">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 bg-gray-700 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-400 border-0"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim()}
                className="px-3 py-2 bg-cyan-400 hover:bg-cyan-300 disabled:bg-gray-600 disabled:cursor-not-allowed text-black transition-colors duration-200"
              >
                <Send size={16}/>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;
