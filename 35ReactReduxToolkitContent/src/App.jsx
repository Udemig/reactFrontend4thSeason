import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './redux/counterSlice'

function App() {
  const count = useSelector(
    (state) => state.counter.value
  )

  const dispatch = useDispatch()

  return (
    <div>
      <h1>Redux Toolkit Counter</h1>
      <h2>Count: {count}</h2>

      <button onClick={()=>dispatch(increment())}>Increase</button>

      <button onClick={()=>dispatch(decrement())}>Descrease</button>

      <button onClick={()=>dispatch(reset())}>Reset</button>
    </div>
  )
}

export default App
