import { motion } from "framer-motion"

export default function Button({ children, onClick }) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      onClick={onClick}
      className="bg-pink-500 hover:bg-pink-600 px-5 py-2 rounded-full text-white shadow"
    >
      {children}
    </motion.button>
  )
}