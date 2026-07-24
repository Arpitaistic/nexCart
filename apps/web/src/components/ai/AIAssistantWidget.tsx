import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  X, 
  Send, 
  Mic, 
  Bot, 
  User, 
  ShoppingBag, 
  Flame, 
  Utensils, 
  Zap,
  Check
} from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { MOCK_RECIPES, PRODUCTS } from '../../data/mockData';

export const AIAssistantWidget: React.FC = () => {
  const { isAiModalOpen, setAiModalOpen, addItem } = useCartStore();

  const [messages, setMessages] = useState<
    { sender: 'bot' | 'user'; text: string; recipeBundle?: typeof MOCK_RECIPES[0] }[]
  >([
    {
      sender: 'bot',
      text: '👋 Hi Aarav! I am NexBot AI—your personal Smart Grocery & Meal Planning Assistant. How can I help you today?'
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [addedRecipeId, setAddedRecipeId] = useState<string | null>(null);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    // Add user message
    const newMessages = [...messages, { sender: 'user' as const, text: query }];
    setMessages(newMessages);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let botResponse = '';
      let recipe: typeof MOCK_RECIPES[0] | undefined;

      const lower = query.toLowerCase();

      if (lower.includes('recipe') || lower.includes('pasta') || lower.includes('salad') || lower.includes('dinner')) {
        recipe = MOCK_RECIPES[0];
        botResponse = `I found a great match: **${recipe.title}**! Prep time is only ${recipe.prepTimeMinutes} mins. Would you like me to add all 4 ingredients directly to your Smart Cart?`;
      } else if (lower.includes('breakfast') || lower.includes('protein')) {
        botResponse = 'Here is an optimal high-protein breakfast bundle under ₹300:\n1. A2 Gir Cow Desi Milk (1L)\n2. Hydroponic Baby Spinach (250g)\n3. Himalayan Roasted Almonds (300g)';
      } else if (lower.includes('budget') || lower.includes('save')) {
        botResponse = '💡 Smart Saver Tip: Your cart qualifies for code **NEXAI15**! Swapping your standard sourdough for organic hydroponic spinach saves ₹75 and adds 35 Health Points.';
      } else {
        botResponse = `Based on your high-protein organic preference, I recommend adding **${PRODUCTS[0].name}** (₹${PRODUCTS[0].price}) harvested fresh today from Indiranagar darkstore!`;
      }

      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: botResponse, recipeBundle: recipe }
      ]);
      setIsTyping(false);
    }, 900);
  };

  const handleAddRecipeToCart = (recipe: typeof MOCK_RECIPES[0]) => {
    recipe.ingredients.forEach((ing) => {
      const p = PRODUCTS.find((prod) => prod.id === ing.productId) || PRODUCTS[0];
      addItem(p, 1);
    });
    setAddedRecipeId(recipe.id);
    setTimeout(() => setAddedRecipeId(null), 2500);
  };

  if (!isAiModalOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex items-end sm:items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setAiModalOpen(false)}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg bg-[#0d0f17] border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col h-[580px]"
        >
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-amber-950/80 via-slate-900 to-amber-950/80 border-b border-amber-500/30 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center shadow-amber-glow">
                <Bot className="w-5 h-5 text-slate-950 font-black" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-1.5 font-heading">
                  <span>NexBot AI Shopping Copilot</span>
                  <span className="bg-amber-500/20 text-amber-300 text-[10px] px-2 py-0.5 rounded-full border border-amber-500/30">
                    GPT-4o
                  </span>
                </h3>
                <p className="text-[10px] text-amber-200/80">Meal Planner • Diet Assistant • Recipe Generator</p>
              </div>
            </div>

            <button
              onClick={() => setAiModalOpen(false)}
              className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Prompts Bar */}
          <div className="bg-slate-900/90 px-3 py-2 border-b border-slate-800 overflow-x-auto no-scrollbar flex space-x-2">
            {[
              '🥗 Healthy Salad Recipe',
              '💪 High Protein Meal Kit',
              '💰 Save ₹200 on My Cart',
              '⏱️ 10-Min Fast Breakfast'
            ].map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="px-2.5 py-1 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 text-[11px] font-semibold whitespace-nowrap hover:border-amber-400 hover:text-amber-300 transition-all cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Message Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-bold shrink-0 mt-1">
                    🤖
                  </div>
                )}

                <div
                  className={`max-w-[82%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-emerald-600 text-white rounded-tr-none'
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none space-y-2'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Recipe Card attached to message */}
                  {msg.recipeBundle && (
                    <div className="mt-2 bg-slate-950 p-3 rounded-2xl border border-amber-500/30 space-y-2">
                      <div className="flex items-center space-x-3">
                        <img
                          src={msg.recipeBundle.imageUrl}
                          alt={msg.recipeBundle.title}
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-slate-100 truncate text-xs">
                            {msg.recipeBundle.title}
                          </h4>
                          <div className="text-[10px] text-amber-300">
                            ⏱️ {msg.recipeBundle.prepTimeMinutes} mins • {msg.recipeBundle.caloriesPerServing} kcal
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleAddRecipeToCart(msg.recipeBundle!)}
                        className="w-full py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-[11px] rounded-xl flex items-center justify-center space-x-1 hover:scale-102 transition-all cursor-pointer"
                      >
                        {addedRecipeId === msg.recipeBundle.id ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Ingredients Added to Cart!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add All 4 Ingredients to Cart (₹1,093)</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 items-center text-xs text-amber-300/80">
                <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span>NexBot is generating meal plan...</span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-3 border-t border-slate-800 bg-slate-900/90 flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask NexBot for dinner ideas or savings..."
              className="flex-1 bg-slate-950 text-slate-100 placeholder-slate-500 text-xs px-3.5 py-2.5 rounded-2xl border border-slate-800 focus:outline-none focus:border-amber-500"
            />

            <button
              onClick={() => handleSend()}
              className="p-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold hover:scale-105 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
