import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { useDispatch } from 'react-redux'
import { getLanguages } from './redux/actions'
import Header from './components/header'
import LanguageSelector from './components/language-selector'
import TextContainer from './components/text-container'
import Button from './components/button'
import History from './components/history'
import Footer from './components/footer'

function App() {

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getLanguages())
  }, [])

  return (
     <div className="bg-linear-to-br from-zink-900 via-zinc-800 to-zinc-900 min-h-screen text-white grid place-items-center">
      <div className="mx-auto px-4 w-full py-8">
        <div className="max-w-6xl w-full mx-auto space-y-8">
          <Header />

          <div className="bg-zinc-800/50 backdrop-blue-sm rounded-2xl border border-zinc-700/50 shadow-2xl p-6">
            <LanguageSelector />

            <TextContainer />

            <Button />
          </div>

          <History />

          <Footer />
        </div>
      </div>
     </div>
  )
}

export default App
