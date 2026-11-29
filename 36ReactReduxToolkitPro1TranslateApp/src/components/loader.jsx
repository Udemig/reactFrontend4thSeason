import React from 'react'

const Loader = () => {
  return (
    <div className='absolute inset-0 grid place-items-center'>
        <div className="laoding">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
        </div>
    </div>
  )
}

export default Loader