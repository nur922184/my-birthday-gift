import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Button from "./ui/Button"

export default function Welcome({ setVisitorName }) {
  const [name, setName] = useState("")
  const [isInputFocused, setIsInputFocused] = useState(false)

  const submit = () => {
    if (!name.trim()) return
    window.location.href = `/?name=${encodeURIComponent(name)}`
  }

  return (
    <div className="relative flex items-center justify-center min-h-screen px-4 overflow-hidden bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950">

      {/* অ্যানিমেটেড ব্যাকগ্রাউন্ড ব্লাবস - ফ্রেমার মোশন ভার্সন */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, 150, 0],
            y: [0, 100, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            repeat: Infinity,
            duration: 15,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, -150, 0],
            y: [0, -100, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{
            repeat: Infinity,
            duration: 18,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
          animate={{
            scale: [1, 1.5, 1],
            rotate: [0, 90, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* গ্লাসমরফিজম কার্ড */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 bg-white/5 backdrop-blur-xl rounded-3xl p-12 md:p-16 border border-white/10 shadow-2xl max-w-2xl w-full"
      >
        <div className="text-center space-y-8">

          {/* টাইটেল */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <motion.h1
              className="text-4xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0%", "100%", "0%"],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "linear"
              }}
              style={{ backgroundSize: "200%" }}
            >
              মনিরুজ্জামান
            </motion.h1>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: 1 }}
              className="text-5xl mt-2"
            >
              🎂
            </motion.div>
          </motion.div>

          {/* টেক্সট */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="space-y-3"
          >
            <p className="text-xl md:text-2xl text-gray-200">
              গতকাল যারা আমার জন্মদিনে শুভেচ্ছা জানিয়েছেন,
            </p>
            <motion.p
              className="text-3xl md:text-4xl font-bold text-purple-400"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              তাদের জন্য ❤️
            </motion.p>
          </motion.div>

          {/* ইনপুট ফিল্ড */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="space-y-5 px-4 sm:px-0"
          >
            <motion.div
              animate={{
                boxShadow: isInputFocused
                  ? ["0 0 0 0px rgba(168, 85, 247, 0.4)", "0 0 0 4px rgba(168, 85, 247, 0.4)", "0 0 0 0px rgba(168, 85, 247, 0.4)"]
                  : "0 0 0 0px transparent"
              }}
              transition={{ duration: 1, repeat: isInputFocused ? Infinity : 0 }}
              className="inline-block w-full sm:w-auto"
            >
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                onKeyPress={(e) => e.key === 'Enter' && submit()}
                placeholder="আপনার নাম লিখুন"
                className="w-full sm:w-80 px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-gray-900/50 text-white placeholder-gray-400 border-2 border-purple-500/30 focus:border-purple-500 outline-none transition-all text-center text-base sm:text-lg backdrop-blur-sm"
              />
            </motion.div>

            {/* বাটন */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex justify-center"
            >
              <Button
                onClick={submit}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-6 sm:px-10 py-2.5 sm:py-3 rounded-full text-base sm:text-lg font-semibold shadow-lg w-full sm:w-auto"
              >
                ✨ Continue ✨
              </Button>
            </motion.div>
          </motion.div>

          {/* ফুটার টেক্সট */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="text-gray-500 text-sm pt-4"
          >
            আপনার ভালোবাসা জানাতে একটু সময় দিন 💝
          </motion.p>
        </div>
      </motion.div>
    </div>
  )
}