import { useState, useRef, useEffect } from "react"

export default function useAudio(src) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const audio = new Audio(src)
    audio.loop = true
    audio.volume = 0.5

    audioRef.current = audio

    return () => {
      audio.pause()
    }
  }, [src])

  const toggle = async () => {
    const audio = audioRef.current

    if (!audio) return

    try {
      if (isPlaying) {
        audio.pause()
        setIsPlaying(false)
      } else {
        await audio.play()
        setIsPlaying(true)
      }
    } catch (error) {
      console.log("Audio play failed:", error)
    }
  }

  return { isPlaying, toggle }
}