import { useState, useEffect } from 'react'
import Welcome from './components/Welcome'
import Gift from './components/Gift'
import ThankYou from './components/ThankYou'
import BirthdayLoading from './components/BirthdayLoading' // নতুন লোডিং কম্পোনেন্ট
import { specialFriends } from './data/friends'
import useAudio from './hooks/useAudio'
import { generateId } from './utils/generateId'

function App() {
  const [step, setStep] = useState('welcome')
  const [visitorName, setVisitorName] = useState('')
  const [birthdayWishes, setBirthdayWishes] = useState([])
  const [specialMessage, setSpecialMessage] = useState('')
  const [isLoading, setIsLoading] = useState(true) // লোডিং স্টেট

  const { isPlaying, toggle } = useAudio('/public/music.mp3')

  // লোডিং শেষ করার টাইমার
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000) // ৩ সেকেন্ড লোডিং দেখাবে

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const name = new URLSearchParams(window.location.search).get('name')
    if (!name) return

    setVisitorName(name)

    const friend = specialFriends.find(
      f => f.name.toLowerCase() === name.toLowerCase()
    )

    setSpecialMessage(
      friend ? friend.message : `ধন্যবাদ ${name}! ❤️`
    )

    setTimeout(() => setStep('gift'), 2000)
  }, [])

  const addWish = (wish) => {
    setBirthdayWishes(prev => [
      ...prev,
      { ...wish, id: generateId() }
    ])
  }

  // লোডিং দেখানোর সময়
  if (isLoading) {
    return <BirthdayLoading onLoadingComplete={() => setIsLoading(false)} />
  }

  // মূল অ্যাপ রেন্ডার
  return (
    <div className="min-h-screen bg-neutral-900 text-white">

      {step === 'welcome' && <Welcome setVisitorName={setVisitorName} />}

      {step === 'gift' && (
        <Gift onOpenGift={() => {
          toggle()
          setStep('thanks')
        }} />
      )}

      {step === 'thanks' && (
        <ThankYou
          visitorName={visitorName}
          specialMessage={specialMessage}
          birthdayWishes={birthdayWishes}
          specialFriends={specialFriends}
          onAddWish={addWish}
        />
      )}

      <button onClick={toggle} className="fixed bottom-6 right-6 z-50 bg-purple-600/50 backdrop-blur-sm p-3 rounded-full hover:bg-purple-600 transition-all">
        {isPlaying ? '🔊' : '🔇'}
      </button>

    </div>
  )
}

export default App