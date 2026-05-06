import { useState } from "react"

export default function useAudio(src) {
  const [audio] = useState(() => {
    const a = new Audio(src)
    a.loop = true
    a.volume = 0.5
    return a
  })

  const [isPlaying, setIsPlaying] = useState(false)

  const toggle = () => {
    if (isPlaying) {
      audio.pause()
    } else {
      audio.play().catch(() => {})
    }
    setIsPlaying(!isPlaying)
  }

  return { isPlaying, toggle }
}