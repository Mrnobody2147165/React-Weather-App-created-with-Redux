import React from 'react'
import Input from './input.jsx'
import Weather from './Weather.jsx'
import './App.css'

function App() {

  return (
    <>
      <div className='wrapper'>
        <h1>Weather Redux App</h1>
        <Input />
        <Weather />
      </div>
    </>
  )
}

export default App
