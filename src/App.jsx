import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BirthdayInvitation from './Pages/invite'



function App() {
 
  return (
    <>
      <BrowserRouter>
      <Routes>
        {<Route path="/" element={<BirthdayInvitation/>} />}
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
