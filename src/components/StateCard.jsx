import React from 'react'

const StateCard = ({ label, value }) => {
    return (
        <div className='bg-white/10 rounded-xl py-2.5 px-5 flex flex-col items-center gap-1'>
            <p className='text-white/50 text-xs'>{label}</p>
            <p className='text-white font-medium text-sm'>{value}</p>
        </div>
    )
}

export default StateCard
