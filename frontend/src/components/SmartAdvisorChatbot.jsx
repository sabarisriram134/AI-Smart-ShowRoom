import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, MessageCircle, Loader } from 'lucide-react';
import axios from 'axios';

const SmartAdvisorChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hello! 👋 I\'m your SmartShowroom AI Assistant. How can I help you today?',
      timestamp: new Date(),
      suggestions: ['🚗 Find a vehicle', '🔧 Service Support', '💰 Financing', '❓ General Questions'],
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [context, setContext] = useState({});
  const messagesEndRef = useRef(null);
  const [typingIndicator, setTypingIndicator] = useState(false);

  // API_URL includes /api, so just append the endpoint path
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:7000/api';

  // Auto-scroll to latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  /**
   * Send message to chatbot API
   */
  const handleSendMessage = async (messageText = null) => {
    const messageToSend = messageText || inputValue.trim();

    if (!messageToSend) return;

    // Add user message to chat
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: messageToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setTypingIndicator(true);

    try {
      // Send to backend API (API_URL already includes /api base path)
      const response = await axios.post(`${API_URL}/ai/chat`, {
        message: messageToSend,
        customer_id: localStorage.getItem('customerId') || 'guest',
        vehicle_id: localStorage.getItem('vehicleId') || null,
        context: context,
      });

      setTypingIndicator(false);

      if (response.data.success) {
        const chatbotResponse = response.data.data;

        // Add bot response
        const botMessage = {
          id: Date.now() + 1,
          type: 'bot',
          text: chatbotResponse.chatbot_response.response,
          timestamp: new Date(),
          intent: chatbotResponse.chatbot_response.intent,
          suggestions: chatbotResponse.chatbot_response.suggestions || [],
          confidence: chatbotResponse.chatbot_response.confidence,
        };

        setMessages((prev) => [...prev, botMessage]);
      } else {
        // Fallback message
        const errorMessage = {
          id: Date.now() + 1,
          type: 'bot',
          text: 'Sorry, I encountered an error. Please try again or contact support.',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } catch (error) {
      setTypingIndicator(false);
      console.error('Chat error:', error);

      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: "I'm having trouble connecting. Please try again later.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle suggestion click
   */
  const handleSuggestion = (suggestion) => {
    handleSendMessage(suggestion);
  };

  /**
   * Clear chat history
   */
  const handleClearChat = () => {
    setMessages([
      {
        id: 1,
        type: 'bot',
        text: 'Hello! 👋 I\'m your SmartShowroom AI Assistant. How can I help you today?',
        timestamp: new Date(),
        suggestions: ['🚗 Find a vehicle', '🔧 Service Support', '💰 Financing', '❓ General Questions'],
      },
    ]);
  };

  const chatVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: 20, scale: 0.95, transition: { duration: 0.2 } },
  };

  const messageVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent shadow-lg flex items-center justify-center cursor-pointer z-40 group"
        title="Chat with AI Assistant"
      >
        <MessageCircle className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
        {!isOpen && (
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute w-16 h-16 rounded-full border-2 border-primary opacity-30"
          />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={chatVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed bottom-28 right-8 w-96 h-screen max-h-[600px] bg-gradient-to-b from-surface to-background rounded-2xl shadow-2xl border border-white/10 overflow-hidden flex flex-col z-40"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-accent p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white">SmartAdvisor</h3>
                  <p className="text-xs text-white/80">AI Assistant Online</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-2 rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-custom">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    variants={messageVariants}
                    initial="hidden"
                    animate="visible"
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.type === 'user'
                          ? 'bg-primary text-white rounded-br-none'
                          : 'bg-white/10 text-white rounded-bl-none border border-white/20'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.text}</p>
                      <p className="text-xs mt-1 opacity-60">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing Indicator */}
              {typingIndicator && (
                <motion.div
                  variants={messageVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex items-center gap-2"
                >
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-100" />
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-200" />
                  </div>
                </motion.div>
              )}

              {/* Suggestions */}
              {messages[messages.length - 1]?.suggestions && messages[messages.length - 1]?.type === 'bot' && (
                <motion.div
                  variants={messageVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-wrap gap-2 mt-4"
                >
                  {messages[messages.length - 1].suggestions.map((suggestion, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSuggestion(suggestion)}
                      className="text-xs bg-primary/20 border border-primary/50 text-primary hover:bg-primary/30 px-3 py-1 rounded-full transition-all"
                    >
                      {suggestion}
                    </motion.button>
                  ))}
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-white/10 p-3 space-y-2 bg-background/50">
              {/* Quick Actions */}
              <div className="flex gap-2 text-xs">
                <button
                  onClick={handleClearChat}
                  className="flex-1 px-2 py-1 bg-white/5 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-all"
                >
                  Clear
                </button>
              </div>

              {/* Message Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !isLoading) {
                      handleSendMessage();
                    }
                  }}
                  placeholder="Type your message..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-primary text-sm"
                  disabled={isLoading}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSendMessage()}
                  disabled={isLoading || !inputValue.trim()}
                  className="bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed p-2 rounded-lg transition-all"
                >
                  {isLoading ? (
                    <Loader className="w-5 h-5 text-white animate-spin" />
                  ) : (
                    <Send className="w-5 h-5 text-white" />
                  )}
                </motion.button>
              </div>

              <p className="text-xs text-gray-500 text-center">Powered by AI Engine v2.0</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SmartAdvisorChatbot;
