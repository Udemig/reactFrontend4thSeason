import React from 'react'

const List = ({ title, array }) => {
    return (
        <div className='mb-5'>
            <h1 className="text-lg text-xl font-semibold mb-2">{title}</h1>

            <div className="flex flex-wrap gap-2">
                {array.map((item, key) => (
                    <div className='tag' key={key}>
                        {item.name}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default List