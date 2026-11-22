import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">
          Hello Tailwind CSS!
        </h1>

        <button className="bg-blue-500 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition">
          Click Me
        </button>
      </div>
    </div>
  )
}

export default App
