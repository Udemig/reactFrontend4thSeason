import { useEffect } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/header'
import { useDispatch } from 'react-redux'
import { getFlights } from './redux/actions'
import Map from './pages/map'
import Modal from './components/modal'

function App() {

  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(getFlights())
  },[])

  return (
   <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path='/' element={<Map />} />
        </Routes>
      </main>
      <Modal />
   </BrowserRouter>
  )
}

export default App
