import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const BirthdayLoading = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const loadingMessages = [
    "🎁 আপনার জন্য surprise প্রস্তুত হচ্ছে...",
    "🎂 জন্মদিনের উইশ গুছানো হচ্ছে...",
    "💝 ভালোবাসা সংগ্রহ করা হচ্ছে...",
    "🎈 বেলুন উড়ানো হচ্ছে আকাশে...",
    "✨ ম্যাজিক ছড়িয়ে পড়ছে...",
    "🎉 আনন্দের বন্যা আসছে...",
    "🕯️ মোমবাতি জ্বালানো হচ্ছে...",
    "🎊 আপনাকে পেতে excited!"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            if (onLoadingComplete) onLoadingComplete();
          }, 800);
          return 100;
        }
        return prev + 1.5;
      });
    }, 25);
    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  // মেসেজ পরিবর্তন
  useEffect(() => {
    const messageInterval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1200);
    return () => clearInterval(messageInterval);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-purple-900 via-pink-800 to-orange-700">
      
      {/* অ্যানিমেটেড ব্যাকগ্রাউন্ড ব্লবস */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl"
        />
      </div>

      {/* ভাসমান কনফেটি */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              y: -100, 
              x: Math.random() * window.innerWidth,
              rotate: 0,
              opacity: 0
            }}
            animate={{ 
              y: window.innerHeight + 100,
              rotate: Math.random() * 720,
              opacity: [0, 1, 1, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
            className="absolute text-xl sm:text-2xl"
          >
            {["🎉", "🎊", "🎈", "🎁", "🎂", "✨", "💝", "🎆", "🕯️", "🥳"][Math.floor(Math.random() * 10)]}
          </motion.div>
        ))}
      </div>

      {/* মেইন কন্টেন্ট */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        
        {/* সেন্ট্রাল কেক এবং বেলুন */}
        <div className="relative mb-8 sm:mb-12">
          {/* বাম পাশের বেলুন */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              custom={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: 1,
                opacity: 0.9,
                y: [-15, -50, -15],
                x: i % 2 === 0 ? [-10, 10, -10] : [10, -10, 10],
              }}
              transition={{
                scale: { duration: 0.5, delay: i * 0.1 },
                y: { duration: 2.5 + i * 0.2, repeat: Infinity, ease: "easeInOut" },
                x: { duration: 2 + i * 0.3, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute text-3xl sm:text-4xl md:text-5xl"
              style={{
                left: `${-50 + i * 15}px`,
                top: `${-30 + (i % 3) * 15}px`,
              }}
            >
              🎈
            </motion.div>
          ))}

          {/* ডান পাশের বেলুন */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`right-${i}`}
              custom={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: 1,
                opacity: 0.9,
                y: [-20, -45, -20],
                x: i % 2 === 0 ? [10, -10, 10] : [-10, 10, -10],
              }}
              transition={{
                scale: { duration: 0.5, delay: i * 0.1 + 0.3 },
                y: { duration: 2.8 + i * 0.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 },
                x: { duration: 2.2 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 },
              }}
              className="absolute text-3xl sm:text-4xl md:text-5xl"
              style={{
                right: `${-50 + i * 15}px`,
                top: `${-25 + (i % 3) * 18}px`,
              }}
            >
              🎈
            </motion.div>
          ))}

          {/* কেক অ্যানিমেশন */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 0.8, bounce: 0.5 }}
            className="relative"
          >
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 3, -3, 0]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-7xl sm:text-8xl md:text-9xl cursor-default"
            >
              🎂
            </motion.div>
            
            {/* মোমবাতির আলো */}
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [1, 0.8, 1]
              }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-3xl sm:text-4xl"
            >
              🕯️
            </motion.div>
            
            {/* আগুনের ঝলকানি */}
            <motion.div
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ duration: 0.3, repeat: Infinity }}
              className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 bg-yellow-400 rounded-full blur-sm"
            />
          </motion.div>
        </div>

        {/* হেডিং টেক্সট */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-6 sm:mb-8"
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
            শুভ জন্মদিন!
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/60 text-xs sm:text-sm mt-2"
          >
            আপনার জন্য বিশেষ কিছু অপেক্ষা করছে
          </motion.p>
        </motion.div>

        {/* প্রগ্রেস বার সেকশন */}
        <div className="w-full max-w-md px-4">
          {/* প্রগ্রেস বার */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-full h-3 sm:h-4 overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
                className="h-full bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 rounded-full shadow-lg relative"
              >
                {/* শাইন ইফেক্ট */}
                <motion.div
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent w-1/2"
                />
              </motion.div>
            </div>
            
            {/* প্রগ্রেস পার্সেন্টেজ */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="absolute -right-2 -top-6 bg-white/20 backdrop-blur-sm rounded-full px-2 py-0.5 text-xs font-bold text-white"
            >
              {Math.floor(progress)}%
            </motion.div>
          </div>

          {/* লোডিং মেসেজ */}
          <motion.div
            key={currentMessageIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center mt-6"
          >
            <p className="text-white/80 text-sm sm:text-base font-medium">
              {loadingMessages[currentMessageIndex]}
            </p>
          </motion.div>

          {/* ডটস অ্যানিমেশন */}
          <div className="flex justify-center gap-2 mt-4">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [0, -8, 0],
                  opacity: [0.3, 1, 0.3]
                }}
                transition={{ 
                  duration: 0.8, 
                  repeat: Infinity, 
                  delay: i * 0.2,
                  ease: "easeInOut"
                }}
                className="w-1.5 h-1.5 bg-white/50 rounded-full"
              />
            ))}
          </div>
        </div>

        {/* নিচের আনন্দের ইমোজি */}
        <div className="absolute bottom-6 sm:bottom-10 left-0 right-0 flex justify-center gap-2 sm:gap-4 flex-wrap px-4">
          {["🎉", "🎊", "🎈", "🎁", "🥳", "💝", "🎆", "✨", "⭐", "🌟"].map((emoji, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 15, -15, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.12,
                ease: "easeInOut"
              }}
              className="text-lg sm:text-2xl md:text-3xl cursor-default"
            >
              {emoji}
            </motion.div>
          ))}
        </div>

        {/* ট্রিগার টেক্সট */}
        <motion.p
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute top-4 right-4 text-white/30 text-xs sm:text-sm"
        >
          🎵 Loading...
        </motion.p>

      </div>

      {/* সম্পূর্ণ হলে সারপ্রাইজ ইফেক্ট */}
      {progress >= 100 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md z-50"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-center max-w-sm mx-4 shadow-2xl"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ duration: 0.5 }}
              className="text-7xl mb-4"
            >
              🎁
            </motion.div>
            <h3 className="text-2xl font-bold mb-2">সারপ্রাইজ রেডি!</h3>
            <p className="text-white/80 mb-4">আপনার জন্য অপেক্ষা করছে 🎉</p>
            <div className="flex justify-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
              <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default BirthdayLoading;