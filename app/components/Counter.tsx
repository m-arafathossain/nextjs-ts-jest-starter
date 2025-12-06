'use client'
import { useState } from 'react'

interface CounterProps {
  initialCount: number
  step: number
}

export default function Counter({ initialCount = 0, step = 1 }: CounterProps) {
  const [count, setCount] = useState(initialCount)

  const increment = () => setCount(count + step)
  const decrement = () => setCount(count - step)
  const reset = () => setCount(initialCount)

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-2xl font-bold">Count: {count}</p>
      <div className="flex gap-2">
        <button
          onClick={decrement}
          className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
        >
          -
        </button>
        <button
          onClick={reset}
          className="rounded bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
        >
          Reset
        </button>
        <button
          onClick={increment}
          className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
        >
          +
        </button>
      </div>
    </div>
  )
}
