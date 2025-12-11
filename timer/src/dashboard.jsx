import { useState } from 'react'
import Timer from './Timer'

export default function Dashboard() {
  const [timers, setTimers] = useState([])


    const createTimer = () => {
        const id = Date.now();
        const random = Math.floor(Math.random() * 25) +5;
        setTimers(prev => [...prev, {id,initial : random}]);
    }

    const deleteTimer = (id) => {
        setTimers(prev => prev.filter(t => t.id !== id));
    }


  const duplicateTimer = (id) => {
    const original = timers.find(t => t.id === id)
    if (original) {
      setTimers(prev => [...prev, { id: Date.now(), initial: original.initial }])
    }
  }

  return (
    <div>
      <button onClick={createTimer}>
        Create Timer
      </button>

      <div style={{ marginTop: 20 }}>
        {timers.map(timer => (
          <Timer
            key={timer.id}
            id={timer.id}
            initial={timer.initial}
            onDelete={deleteTimer}
            onDuplicate={duplicateTimer}
          />
        ))}
      </div>
    </div>
  )
}
