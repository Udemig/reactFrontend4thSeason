import { Minus, Plus } from 'lucide-react'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleWatchList } from '../../redux/actions'

const WatchListButton = ({movie}) => {

  const dispatch = useDispatch()

  const {watchlist} = useSelector((store) => store)

  const isAdded = watchlist.find((item) => item.id === movie.id)
  return (
    <button
      className='hero-btn from-blue-600 to-blue-700'
      onClick={()=>dispatch(toggleWatchList(movie, !isAdded))}
    >
      {isAdded ?(
        <>
          <Minus className='size-5' />
          Remove from the list
        </>
      ) : (
        <>
          <Plus className='size-5' />
          Add to the list
        </>
      )}

    </button>
  )
}

export default WatchListButton