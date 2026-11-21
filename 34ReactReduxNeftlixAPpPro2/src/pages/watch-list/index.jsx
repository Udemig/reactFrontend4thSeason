import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Loader from '../../components/loader'
import Error from '../../components/error'
import { BookmarkMinus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BASE_IMG_URL } from '../../utils/constants'

const WatchList = () => {

  const dispatch = useDispatch()
  const { loading, error, watchlist } = useSelector((store) => store)

  return (
    <div>
      <h1 className="section-title text-red-500">Watch List</h1>

      {loading ? (
        <Loader />
      ) : error ? (
        <Error message={error} />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-7-10 gap-x-5 my-10">
          {watchlist.map((movie) => (
            <div className="group relative" key={movie.id}>
              <button
                className='absolute top-3 inset-e-3 bg-red-500 p-2 rounded-lg z-10 hover:scale-110 shadow-lg shadow-red-600/50 place-items-center group-hover:grid transition duration-300'
              >
                <BookmarkMinus />
              </button>

              <Link to={`/movie/${movie.id}`}>
                <img src={BASE_IMG_URL + movie.poster_path} alt={movie.title}
                  className='poster group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-white/20' />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default WatchList