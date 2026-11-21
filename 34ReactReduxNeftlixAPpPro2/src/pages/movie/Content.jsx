import React from 'react'
import List from './List'

const Content = ({ movie }) => {
    return (
        <div className='my-10 grid md:grid-cols-2 gap-5 md:gap-20'>
            <div>
                <List title="Categories" array={movie.genres} />
                <List title="Spoken Languages" array={movie.spoken_languages} />
                <List title="Production Companies" array={movie.production_companies} />
                <List title="Production Countries" array={movie.production_countries} />
            </div>

            <div className="flex flex-col gap-5">
                <p>{movie.overview}</p>

                <p>
                    <span>Budget: </span>
                    <span className="money">
                        {movie.budget === 0 ? "unkown" : "$" + movie.budget.toLocaleString()}
                    </span>
                </p>

                <p>
                    <span>Revenue: </span>
                    <span className="money">
                        {movie.revenue === 0 ? "unkown" : "$" + movie.revenue.toLocaleString()}
                    </span>
                </p>
            </div>
        </div>
    )
}

export default Content