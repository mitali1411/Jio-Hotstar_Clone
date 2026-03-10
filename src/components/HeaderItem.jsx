import React from 'react'

const HeaderItem = ({name, Icon}) => {
  return (
    <div className='text-white flex items-center gap-3 text-[14px] font-semibold cursor-pointer'>
        <Icon className='text-[18px]'/>
        <h2 className='text-[18px] hover:underline underline-offset-8'>{name}</h2>
    </div>
  )
}

export default HeaderItem