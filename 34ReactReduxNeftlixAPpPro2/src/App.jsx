import { useEffect, useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/header'
import { useDispatch } from 'react-redux'
import { getWatchList } from './redux/actions'
import Home from './pages/home'
import Movie from './pages/movie'
import WatchList from './pages/watch-list'

function App() {
  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(getWatchList())
  },[])

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen padding">
        <Header />

        <main className='flex-1'>
          <Routes>
              <Route path='/' element={<Home />}/>
              <Route path='/movie/:id' element={<Movie />}/>
              <Route path='/watch-list' element={<WatchList />}/>
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App
