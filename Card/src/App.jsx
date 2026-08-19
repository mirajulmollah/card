import { useState } from 'react'
import UserCard from './components/UserCard'


import './App.css'

function App() {
  

  return (
   <div className='grid grid-cols-4 gap-8'>
    <UserCard />
    <UserCard />
    <UserCard />
    <UserCard />
    <UserCard />
    
   </div>
  )
}

export default App
