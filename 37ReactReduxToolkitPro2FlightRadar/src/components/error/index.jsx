import React from 'react'

const Error = ({message}) => {
  return (
    <div className='flex flex-col items-center justify-center h-full gap-4'>
      <b className="text-lg">Not info from the flight</b>
      <p>{message}</p>
    </div>
  )
}

export default Error