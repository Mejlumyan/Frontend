import { useEffect, useState } from 'react'

export default function Timer({ id, initial, onDelete, onDuplicate }) {
  const [time, setTime] = useState(initial);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    if (time <= 0) return;

    const interval = setInterval(() => {
      setTime(prev => prev - 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [time, paused])

  return (
    <div style={{
      border: '2px solid black',
      padding: 12,
      marginBottom: 10,
      width: 120
    }}>
      <h3>{time}</h3>

      <button onClick={() => onDelete(id)}>
        Delete
      </button>

      <button onClick={() => onDuplicate(id)}>
        Duplicate
      </button>

      <button onClick={() => setPaused(prev => !prev)}>
        {paused ? 'Continue' : 'Pause'}
      </button>
    </div>
  )
}
