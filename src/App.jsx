import { useState, useEffect } from 'react'
import Welcome from './components/Welcome'
import Gift from './components/Gift'
import ThankYou from './components/ThankYou'
import { specialFriends } from './data/friends'
import useAudio from './hooks/useAudio'
import { generateId } from './utils/generateId'

function App() {
  const [step, setStep] = useState('welcome')
  const [visitorName, setVisitorName] = useState('')
  const [birthdayWishes, setBirthdayWishes] = useState([])
  const [specialMessage, setSpecialMessage] = useState('')

  const { isPlaying, toggle } = useAudio('./music/music.mp3')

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

      <button onClick={toggle} className="fixed bottom-6 right-6">
        {isPlaying ? '🔊' : '🔇'}
      </button>

    </div>
  )
}

export default App