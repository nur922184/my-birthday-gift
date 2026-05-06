import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Card from "./ui/Card"
import Button from "./ui/Button"

export default function ThankYou({
    visitorName,
    specialMessage,
    birthdayWishes = [],
    specialFriends = [],
    onAddWish
}) {

    const [text, setText] = useState("")

    const allWishes = [...specialFriends, ...birthdayWishes]

    return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950">

            {/* অ্যানিমেটেড ব্যাকগ্রাউন্ড - আরও ডায়নামিক */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute -top-40 -right-40 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                    animate={{ x: [0, 150, 0], y: [0, 80, 0], scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                    animate={{ x: [0, -150, 0], y: [0, -80, 0], scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 22, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
                    animate={{ scale: [1, 1.5, 1], rotate: [0, 360, 0] }}
                    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                />
            </div>

            {/* মেইন কন্টেন্ট */}
            <div className="relative z-10 max-w-3xl mx-auto py-12 md:py-16 px-4 space-y-8">

                {/* হেডার সেকশন */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center space-y-5"
                >
                    {/* নামের ব্যাজ */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        className="inline-block bg-purple-500/20 backdrop-blur-sm rounded-full px-4 py-1 mx-auto"
                    >
                        <p className="text-purple-300 text-sm">✨ বিশেষ অতিথি ✨</p>
                    </motion.div>

                    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                        ধন্যবাদ {visitorName} 💝
                    </h1>

                    {/* বার্তা সেকশন */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.5 }}
                        className="space-y-4 bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10"
                    >
                        <p className="text-gray-200 text-base md:text-lg leading-relaxed">
                            {specialMessage}
                        </p>
                        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                            আপনার শুভেচ্ছা ও ভালোবাসার জন্য <span className="text-purple-400 font-semibold">আন্তরিক কৃতজ্ঞতা</span> জানাই।
                            আমার জীবনের এই বিশেষ দিনটিকে আরও স্মরণীয় করে তোলার জন্য আপনাকে অসংখ্য ধন্যবাদ।
                        </p>

                        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                            {visitorName} আমার প্রতিটি শুভেচ্ছা, প্রতিটি ভালোবাসা আমার হৃদয়কে ছুঁয়ে গেছে।
                            এমন  একজন সুন্দর মানুষকে পাশে পেয়ে আমি সত্যিই ধন্য।
                        </p> ।
                        <div className="flex justify-center gap-3 text-3xl pt-2">
                            <motion.span
                                animate={{ rotate: [0, 15, -15, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            >🙏</motion.span>
                            <motion.span
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                            >❤️</motion.span>
                            <motion.span
                                animate={{ rotate: [0, -15, 15, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            >🎂</motion.span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* উইশ কাউন্টার */}
                {allWishes.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center"
                    >
                        <p className="text-purple-400 text-sm font-mono">
                            📝 {allWishes.length} টি শুভেচ্ছা
                        </p>
                    </motion.div>
                )}

                {/* উইশেস লিস্ট */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar pr-1"
                >
                    <AnimatePresence>
                        {allWishes.map((wish, index) => (
                            <motion.div
                                key={wish.id || wish.name + index}
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 50 }}
                                transition={{ delay: index * 0.05, duration: 0.3 }}
                                whileHover={{ scale: 1.01 }}
                            >
                                <Card className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-purple-500 hover:bg-gray-800/70 transition-all duration-300">
                                    <div className="flex items-start gap-3">
                                        <div className="text-2xl mt-1">
                                            {index === 0 ? "👑" : "🎁"}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-semibold text-purple-400 flex items-center gap-2">
                                                {wish.name}
                                                {index === 0 && (
                                                    <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-full">
                                                        প্রথম
                                                    </span>
                                                )}
                                            </p>
                                            <p className="text-gray-300 mt-1 leading-relaxed">
                                                “{wish.message}”
                                            </p>
                                            <p className="text-gray-500 text-xs mt-2">
                                                🕊️ শুভেচ্ছা জানিয়েছেন
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {allWishes.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center text-gray-400 py-16 bg-white/5 backdrop-blur-sm rounded-2xl"
                        >
                            <motion.p
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="text-7xl mb-4"
                            >
                                💭
                            </motion.p>
                            <p className="text-lg">এখনো কোনো শুভেচ্ছা নেই</p>
                            <p className="text-sm mt-2">প্রথম শুভেচ্ছা জানান আপনিই!</p>
                        </motion.div>
                    )}
                </motion.div>

                {/* নতুন উইশ অ্যাড করার ফর্ম */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300"
                >
                    <p className="text-gray-200 mb-3 text-center font-medium">
                        ✨ মনিরুজ্জামানের জন্য আপনার শুভেচ্ছা লিখুন ✨
                    </p>
                    <div className="flex gap-3 flex-col sm:flex-row">
                        <input
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            onKeyPress={(e) => {
                                if (e.key === 'Enter' && text.trim()) {
                                    onAddWish({ name: visitorName, message: text })
                                    setText("")
                                }
                            }}
                            placeholder="আপনার অন্তরের কথা লিখুন..."
                            className="flex-1 bg-gray-900/50 px-5 py-3 rounded-full border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                        />
                        <Button
                            onClick={() => {
                                if (!text.trim()) return
                                onAddWish({ name: visitorName, message: text })
                                setText("")
                            }}
                            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-6 py-3 rounded-full font-semibold transition-all duration-300"
                        >
                            💌 পাঠান
                        </Button>
                    </div>
                    <p className="text-gray-500 text-xs text-center mt-3">
                        আপনার শুভেচ্ছা সবার মাঝে শেয়ার হবে
                    </p>
                </motion.div>

                {/* ফুটার */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-center space-y-2 pt-8"
                >
                    <div className="flex justify-center gap-4 text-gray-600 text-lg">
                        <span>🎂</span>
                        <span>💜</span>
                        <span>🎉</span>
                        <span>💝</span>
                        <span>🎊</span>
                    </div>
                    <p className="text-gray-500 text-sm">
                        আমার জন্মদিনের অংশ হওয়ার জন্য আবারও ধন্যবাদ
                    </p>
                    <p className="text-gray-600 text-xs">
                        সাথে থাকুন, ভালোবাসুন 💫
                    </p>
                </motion.div>
            </div>

            {/* কাস্টম স্ক্রলবার স্টাইল */}
            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: #1f2937;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: linear-gradient(to bottom, #a855f7, #ec4899);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: linear-gradient(to bottom, #9333ea, #db2777);
                }
            `}</style>
        </div>
    )
}