import React from 'react'

const Title = ({data}) => {
  return (
    <div className='flex items-center flex-col mt-16'>
        <div className='pb-2 text-lg text-gray-400 uppercase font-light'>{data.sub_title}</div>
        <div className='pb-4 text-2xl text-black uppercase font-bold border-b border-gray-400'>{data.title}</div>
        <div className='pb-8 pt-4 text-sm'>{data.after_title}</div>
    </div>
  )
}

export default Title