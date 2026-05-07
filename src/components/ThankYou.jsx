import { useState, useEffect } from "react"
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
    const [typedText1, setTypedText1] = useState("")
    const [typedText2, setTypedText2] = useState("")
    const [typedText3, setTypedText3] = useState("")
    const [flyingEmojis, setFlyingEmojis] = useState([])
    const [showThankYouMessage, setShowThankYouMessage] = useState(false)
    const [lastWisherName, setLastWisherName] = useState("")

    const allWishes = [...specialFriends, ...birthdayWishes]

    const text1 = "আপনার শুভেচ্ছা ও ভালোবাসার জন্য আন্তরিক কৃতজ্ঞতা জানাই। আমার জীবনের এই বিশেষ দিনটিকে আরও স্মরণীয় করে তোলার জন্য আপনাকে অসংখ্য ধন্যবাদ।"
    const text2 = `${visitorName} আমার প্রতিটি শুভেচ্ছা, প্রতিটি ভালোবাসা আমার হৃদয়কে ছুঁয়ে গেছে।`
    const text3 = `এমন একজন সুন্দর মানুষকে পাশে পেয়ে আমি সত্যিই ধন্য।`

    // টাইপিং এনিমেশন - টেক্সট ১
    useEffect(() => {
        let index = 0
        const interval = setInterval(() => {
            if (index <= text1.length) {
                setTypedText1(text1.slice(0, index))
                index++
            } else {
                clearInterval(interval)
            }
        }, 30)
        return () => clearInterval(interval)
    }, [])

    // টাইপিং এনিমেশন - টেক্সট ২
    useEffect(() => {
        if (typedText1.length === text1.length) {
            let index = 0
            const interval = setInterval(() => {
                if (index <= text2.length) {
                    setTypedText2(text2.slice(0, index))
                    index++
                } else {
                    clearInterval(interval)
                }
            }, 30)
            return () => clearInterval(interval)
        }
    }, [typedText1])

    // টাইপিং এনিমেশন - টেক্সট ৩
    useEffect(() => {
        if (typedText2.length === text2.length) {
            let index = 0
            const interval = setInterval(() => {
                if (index <= text3.length) {
                    setTypedText3(text3.slice(0, index))
                    index++
                } else {
                    clearInterval(interval)
                }
            }, 30)
            return () => clearInterval(interval)
        }
    }, [typedText2])

    // এমোজি উড়ানোর ফাংশন - আপডেটেড
    const handleEmojiClick = (emoji, x, y) => {
        const id = Date.now() + Math.random()
        setFlyingEmojis(prev => [...prev, { id, emoji, x, y, size: 'big' }])

        // 1.2 সেকেন্ড পর এমোজি রিমুভ
        setTimeout(() => {
            setFlyingEmojis(prev => prev.filter(item => item.id !== id))
        }, 1200)
    }

    // নতুন উইশ করার ফাংশন
    const handleAddWish = () => {
        if (!text.trim()) return

        const newWish = { name: visitorName, message: text, id: Date.now() }
        onAddWish(newWish)
        setText("")

        // কাস্টম ধন্যবাদ মেসেজ দেখানো
        setLastWisherName(visitorName)
        setShowThankYouMessage(true)

        // 3 সেকেন্ড পর মেসেজ হাইড করা
        setTimeout(() => {
            setShowThankYouMessage(false)
        }, 3000)
    }

    // র্যান্ডম ধন্যবাদ মেসেজ জেনারেটর
    const getThankYouMessage = (name) => {
        const messages = [
            `🎉 ওয়াও! ${name}, আপনার ভালোবাসা পেয়ে আমি সত্যিই ধন্য! 💝`,
            `💖 ${name}, আপনার শুভেচ্ছা আমার হৃদয় ছুঁয়ে গেলো! অনেক ধন্যবাদ! 🎂`,
            `✨ ${name} দা/আপু, আপনার জন্য দোয়া রইলো! অসংখ্য ধন্যবাদ! 🙏`,
            `🎈 ${name}! আপনার মতো ভালো মানুষ পেয়ে আমি গর্বিত! ❤️`,
            `🌟 ${name}, আপনার শুভেচ্ছা আমার জন্মদিনকে আরও স্পেশাল করে দিলো! 🎁`,
            `💫 ${name} ভাই/আপু, আল্লাহ আপনাকে ভালো রাখুক! অসংখ্য ধন্যবাদ! 🤲`,
            `🎊 হ্যা! ${name}, আপনার ভালোবাসা পেয়ে আমি অভিভূত! ধন্যবাদ! 💝`,
            `🌸 ${name}, আপনার মতো বোদ্ধা মানুষ পেয়ে আমি কৃতজ্ঞ! অনেক ধন্যবাদ! 🎂`
        ]
        return messages[Math.floor(Math.random() * messages.length)]
    }

    return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950">

            {/* উড়ন্ত এমোজিগুলো - বড় সাইজে */}
            <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
                <AnimatePresence>
                    {flyingEmojis.map((item) => (
                        <motion.div
                            key={item.id}
                            initial={{
                                opacity: 1,
                                scale: 0.8,
                                x: window.innerWidth / 2,
                                y: window.innerHeight / 2
                            }}
                            animate={{
                                opacity: 0,
                                scale: 2.5,
                                x: item.x,
                                y: item.y - 200
                            }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
                            className="absolute text-5xl sm:text-6xl md:text-7xl"
                        >
                            {item.emoji}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* কাস্টম ধন্যবাদ মেসেজ টোস্ট */}
            <AnimatePresence>
                {showThankYouMessage && (
                    <motion.div
                        initial={{ opacity: 0, y: -50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -50, scale: 0.9 }}
                        className="fixed top-4 inset-x-0 mx-auto z-50 w-[92%] max-w-md"
                    >
                        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-4 shadow-2xl border border-white/20">
                            <div className="flex items-center gap-3">
                                <motion.div
                                    animate={{ rotate: [0, 15, -15, 0] }}
                                    transition={{ duration: 0.5 }}
                                    className="text-3xl"
                                >
                                    🎉
                                </motion.div>
                                <div className="flex-1">
                                    <p className="text-white font-semibold text-sm sm:text-base">
                                        {getThankYouMessage(lastWisherName)}
                                    </p>
                                </div>
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 0.5, repeat: Infinity }}
                                    className="text-2xl"
                                >
                                    💝
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* অ্যানিমেটেড ব্যাকগ্রাউন্ড */}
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

                    {/* টাইপিং এনিমেশন বার্তা সেকশন */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.5 }}
                        className="space-y-5 bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10"
                    >
                        <div className="space-y-4">
                            <p className="text-gray-200 text-base md:text-lg leading-relaxed">
                                আবারও {specialMessage}
                            </p>
                            <p className="text-gray-200 text-base md:text-lg leading-relaxed min-h-[100px]">
                                {typedText1}
                                {typedText1.length < text1.length && (
                                    <motion.span
                                        animate={{ opacity: [0, 1, 0] }}
                                        transition={{ duration: 0.8, repeat: Infinity }}
                                        className="inline-block w-0.5 h-5 bg-purple-400 ml-1"
                                    />
                                )}
                            </p>

                            {typedText1.length === text1.length && (
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-gray-200 text-base md:text-lg leading-relaxed"
                                >
                                    {typedText2}
                                    {typedText2.length < text2.length && typedText1.length === text1.length && (
                                        <motion.span
                                            animate={{ opacity: [0, 1, 0] }}
                                            transition={{ duration: 0.8, repeat: Infinity }}
                                            className="inline-block w-0.5 h-5 bg-purple-400 ml-1"
                                        />
                                    )}
                                </motion.p>
                            )}

                            {typedText2.length === text2.length && typedText1.length === text1.length && (
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-gray-200 text-base md:text-lg leading-relaxed"
                                >
                                    {typedText3}
                                    {typedText3.length < text3.length && (
                                        <motion.span
                                            animate={{ opacity: [0, 1, 0] }}
                                            transition={{ duration: 0.8, repeat: Infinity }}
                                            className="inline-block w-0.5 h-5 bg-purple-400 ml-1"
                                        />
                                    )}
                                </motion.p>
                            )}
                        </div>

                        {/* ক্লিকযোগ্য রিঅ্যাক্ট বাটন - সেন্টার থেকে উঠবে */}
                        <div className="flex justify-center gap-8 text-4xl pt-4 border-t border-purple-400/20">
                            <motion.button
                                whileHover={{ scale: 1.3 }}
                                whileTap={{ scale: 0.85 }}
                                onClick={(e) => {
                                    const rect = e.currentTarget.getBoundingClientRect()
                                    // সেন্টার থেকে উঠানোর জন্য বাটনের সেন্টার পজিশন
                                    handleEmojiClick("🙏", rect.left + rect.width / 2, rect.top + rect.height / 2)
                                }}
                                className="cursor-pointer hover:bg-white/15 rounded-full p-3 transition-all duration-200"
                            >
                                🙏
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.3 }}
                                whileTap={{ scale: 0.85 }}
                                onClick={(e) => {
                                    const rect = e.currentTarget.getBoundingClientRect()
                                    handleEmojiClick("❤️", rect.left + rect.width / 2, rect.top + rect.height / 2)
                                }}
                                className="cursor-pointer hover:bg-white/15 rounded-full p-3 transition-all duration-200"
                            >
                                ❤️
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.3 }}
                                whileTap={{ scale: 0.85 }}
                                onClick={(e) => {
                                    const rect = e.currentTarget.getBoundingClientRect()
                                    handleEmojiClick("🎂", rect.left + rect.width / 2, rect.top + rect.height / 2)
                                }}
                                className="cursor-pointer hover:bg-white/15 rounded-full p-3 transition-all duration-200"
                            >
                                🎂
                            </motion.button>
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
                        <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm rounded-full px-4 py-1.5">
                            <motion.span
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="text-yellow-400 text-sm"
                            >⭐</motion.span>
                            <p className="text-purple-300 text-sm font-mono">
                                📝 {allWishes.length} টি শুভেচ্ছা
                            </p>
                            <motion.span
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="text-yellow-400 text-sm"
                            >⭐</motion.span>
                        </div>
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
                                            {index === 0 ? "👑" : index === 1 ? "🥈" : index === 2 ? "🥉" : "🎁"}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-semibold text-purple-400 flex items-center gap-2 flex-wrap">
                                                {wish.name}
                                                {index === 0 && (
                                                    <span className="text-xs bg-gradient-to-r from-yellow-500 to-orange-500 px-2 py-0.5 rounded-full text-white">
                                                        প্রথম
                                                    </span>
                                                )}
                                            </p>
                                            <p className="text-gray-300 mt-1 leading-relaxed">
                                                “{wish.message}”
                                            </p>
                                            <p className="text-gray-500 text-xs mt-2 flex items-center gap-1">
                                                <span>🕊️</span> শুভেচ্ছা জানিয়েছেন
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
                                    handleAddWish()
                                }
                            }}
                            placeholder="আপনার অন্তরের কথা লিখুন..."
                            className="flex-1 bg-gray-900/50 px-5 py-3 rounded-full border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                        />
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Button
                                onClick={handleAddWish}
                                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg"
                            >
                                💌 পাঠান
                            </Button>
                        </motion.div>
                    </div>
                    <p className="text-gray-500 text-xs text-center mt-3 flex items-center justify-center gap-1">
                        <span>✨</span> আপনার শুভেচ্ছা সবার মাঝে শেয়ার হবে <span>✨</span>
                    </p>
                </motion.div>

                {/* ফুটার */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-center space-y-2 pt-8"
                >
                    <div className="flex justify-center gap-4 text-gray-500 text-xl">
                        {["🎂", "💜", "🎉", "💝", "🎊", "✨", "⭐"].map((emoji, i) => (
                            <motion.span
                                key={i}
                                animate={{ y: [0, -3, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
                                className="cursor-default"
                            >
                                {emoji}
                            </motion.span>
                        ))}
                    </div>
                    <p className="text-gray-400 text-sm">
                        আমার জন্মদিনের অংশ হওয়ার জন্য আবারও ধন্যবাদ
                    </p>
                    <p className="text-gray-500 text-xs">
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