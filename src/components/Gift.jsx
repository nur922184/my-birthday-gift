import { motion } from "framer-motion"

export default function Gift({ onOpenGift, recipientName = "মনিরুজ্জামান" }) {

    return (
        <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950">

            {/* অ্যানিমেটেড ব্যাকগ্রাউন্ড ব্লাবস */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute top-20 left-20 w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                    animate={{
                        x: [0, 120, 0],
                        y: [0, 80, 0],
                        scale: [1, 1.2, 1]
                    }}
                    transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute bottom-20 right-20 w-80 h-80 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                    animate={{
                        x: [0, -120, 0],
                        y: [0, -80, 0],
                        scale: [1, 1.3, 1]
                    }}
                    transition={{ repeat: Infinity, duration: 22, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
                    animate={{ scale: [1, 1.5, 1], rotate: [0, 180, 360] }}
                    transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                />
            </div>

            {/* গ্লাসমরফিজম কার্ড */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative z-10 bg-white/5 backdrop-blur-2xl rounded-3xl p-8 md:p-12 max-w-md w-full mx-4 border border-white/10 shadow-2xl"
            >
                <motion.div
                    onClick={onOpenGift}
                    className="text-center cursor-pointer group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >

                    {/* রেসিপিয়েন্টের নাম */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="mb-6"
                    >
                        <motion.p
                            animate={{ opacity: [0.7, 1, 0.7] }}
                            transition={{ repeat: Infinity, duration: 3 }}
                            className="text-purple-300 text-sm uppercase tracking-wider"
                        >
                            ✦ বিশেষ উপহার ✦
                        </motion.p>
                        <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mt-1">
                            {recipientName}
                        </h2>
                    </motion.div>

                    {/* সম্মানসূচক লাইন */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.35, duration: 0.5 }}
                        className="mb-8"
                    >
                        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                            🎁 গতকাল আমার জন্মদিনে আপনার শুভেচ্ছার জন্য 🌸<br />
                            ছোট্ট এই উপহারটা আপনার জন্য ❤️
                        </p>
                    </motion.div>

                    {/* গ্লো ইফেক্ট */}
                    <motion.div
                        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600/0 via-purple-600/20 to-pink-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl"
                        style={{ width: '100%', height: '100%', top: 0, left: 0 }}
                    />

                    {/* গিফট ইমোজি */}
                    <motion.div
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 8, -8, 0],
                            scale: [1, 1.1, 1]
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 3.5,
                            ease: "easeInOut"
                        }}
                        className="relative z-20 inline-block"
                    >
                        <div className="text-9xl md:text-[8rem] filter drop-shadow-2xl">
                            🎁
                        </div>

                        {/* স্পার্কল এফেক্ট */}
                        <motion.div
                            className="absolute -top-4 -right-4 text-3xl"
                            animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                        >
                            ✨
                        </motion.div>
                        <motion.div
                            className="absolute -bottom-2 -left-4 text-2xl"
                            animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 2.5, delay: 1 }}
                        >
                            ⭐
                        </motion.div>
                    </motion.div>

                    {/* টেক্সট */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className="text-gray-200 mt-8 text-lg md:text-xl font-medium"
                    >
                        🎀 ট্যাপ করে আপনার উপহারটি খুলুন 🎀
                    </motion.p>

                    {/* হালকা ইঙ্গিত */}
                    <motion.div
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="text-purple-400 text-sm mt-4 font-mono"
                    >
                        ✦ click to open ✦
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* ডেকোরেটিভ কর্নার এলিমেন্ট */}
            <div className="absolute bottom-6 left-6 text-gray-700 text-xs">
                🎂
            </div>
            <div className="absolute top-6 right-6 text-gray-700 text-xs">
                💝
            </div>
        </div>
    )
}