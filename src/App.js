import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Stars,Coffee, Music, Utensils, Send } from 'lucide-react';

// --- CONFIGURATION ---
const reasons = [
  { id: 1, text: "You make the best coffee in the universe.", icon: <Coffee className="text-amber-700" size={48} /> },
  { id: 2, text: "Your laugh is my favorite notification.", icon: <Stars className="text-yellow-400" size={48} /> },
  { id: 3, text: "You have the best taste in music (mostly).", icon: <Music className="text-purple-500" size={48} /> },
  { id: 4, text: "You're the only person I'd share my fries with.", icon: <Utensils className="text-orange-500" size={48} /> },
  { id: 5, text: "You're my favorite human, period.", icon: <Heart className="text-red-500" size={48} /> },
];

const romanticIcons = ["❤️", "💖", "🍓", "☀️", "🌹", "✨", "🍭"];

// --- BACKGROUND RAIN ---
const BackgroundRain = () => {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const generated = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      icon: romanticIcons[Math.floor(Math.random() * romanticIcons.length)],
      left: Math.random() * 100,
      duration: Math.random() * 3 + 4,
      delay: Math.random() * 5,
      size: Math.random() * 1.5 + 1
    }));
    setItems(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {items.map((item) => (
        <motion.div
          key={item.id}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: "110vh", opacity: [0, 1, 1, 0], rotate: 360 }}
          transition={{ duration: item.duration, repeat: Infinity, delay: item.delay, ease: "linear" }}
          style={{ left: `${item.left}%`, fontSize: `${item.size}rem`, position: 'absolute' }}
        >
          {item.icon}
        </motion.div>
      ))}
    </div>
  );
};

export default function ValentineProject() {
  const [phase, setPhase] = useState('start'); // phases: start, reasons, proposal, accepted
  const [reasonIndex, setReasonIndex] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });

  // Navigation Logic
  const startJourney = () => setPhase('reasons');
  const nextReason = () => {
    if (reasonIndex < reasons.length - 1) {
      setReasonIndex(reasonIndex + 1);
    } else {
      setPhase('proposal');
    }
  };

  const moveNoButton = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    setNoButtonPos({ x, y });
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-pink-50 overflow-hidden font-sans p-4">
      <BackgroundRain />

      <AnimatePresence mode="wait">
        {/* --- PHASE 1: START (The Letter) --- */}
        {phase === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="z-10 bg-white/90 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl text-center max-w-lg w-full border border-pink-200"
          >
            <h1 className="text-3xl font-bold text-red-600 mb-6 flex items-center justify-center gap-2">
              Hey You! <Heart className="fill-red-600" />
            </h1>
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              I wanted to send you something a little different this year. 
              Before we get to the big question, I wanted to remind you 
              of exactly why I think you're so incredible.
            </p>
            <button
              onClick={startJourney}
              className="group flex items-center justify-center gap-2 mx-auto bg-pink-500 text-white px-8 py-4 rounded-full font-bold text-xl shadow-lg hover:bg-pink-600 transition-all hover:scale-105"
            >
              Open the Letter <Send size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        )}

        {/* --- PHASE 2: REASONS (The Middle) --- */}
        {phase === 'reasons' && (
          <motion.div
            key={`reason-${reasonIndex}`}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4 }}
            className="z-10 bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-xl text-center max-w-md w-full border border-pink-100"
          >
            <div className="flex justify-center mb-6 drop-shadow-sm">
              {reasons[reasonIndex].icon}
            </div>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-10 italic">
              "{reasons[reasonIndex].text}"
            </h2>
            <button
              onClick={nextReason}
              className="bg-pink-500 text-white px-10 py-3 rounded-full font-bold shadow-lg hover:bg-pink-600 transition-all active:scale-95"
            >
              Next Reason →
            </button>
            <div className="mt-6 flex justify-center gap-1">
              {reasons.map((_, i) => (
                <div key={i} className={`h-1.5 w-8 rounded-full transition-colors ${i === reasonIndex ? 'bg-pink-500' : 'bg-pink-200'}`} />
              ))}
            </div>
          </motion.div>
        )}

        {/* --- PHASE 3: PROPOSAL --- */}
        {phase === 'proposal' && (
          <motion.div
            key="proposal"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 bg-white/90 p-10 rounded-3xl shadow-2xl text-center max-w-md w-full"
          >
            <h1 className="text-4xl font-black text-red-600 mb-10 leading-tight">
              So... Will you be my Valentine? 🌹
            </h1>
            <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
              <button
                onClick={() => setPhase('accepted')}
                className="w-full sm:w-auto bg-green-500 text-white px-12 py-4 rounded-2xl text-2xl font-bold hover:bg-green-600 shadow-xl transition-all hover:scale-110"
              >
                YES!
              </button>
              <motion.button
                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                className="w-full sm:w-auto bg-gray-200 text-gray-500 px-8 py-4 rounded-2xl text-xl font-bold cursor-default"
              >
                No
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* --- PHASE 4: CLOSE (The End) --- */}
        {phase === 'accepted' && (
          <motion.div
            key="accepted"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="z-10 text-center bg-white/90 p-12 rounded-3xl shadow-2xl max-w-lg border-4 border-red-500"
          >
            <h1 className="text-7xl mb-6 animate-bounce">🥳</h1>
            <h2 className="text-4xl font-black text-red-600">I knew it!</h2>
            <p className="mt-6 text-gray-700 text-lg leading-relaxed">
              Thank you for being the best part of my world. I can't wait to 
              celebrate with you. I'll text you the details in a bit! ❤️
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}