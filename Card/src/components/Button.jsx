import React from 'react'

function Button(props) {
  return (
    <div className='bg-blue-500 text-white rounded-full px-3 py-1'>
        <button>{props.title}</button>
        
    </div>
  )
}

export default Button