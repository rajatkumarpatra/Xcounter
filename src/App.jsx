import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="counter-app">
      <p className="counter-display">Count: {count}</p>
      <div className="counter-actions">
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Increment
        </button>
        <button type="button" onClick={() => setCount((c) => c - 1)}>
          Decrement
        </button>
      </div>
    </main>
  )
}

export default App
