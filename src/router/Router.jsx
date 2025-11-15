import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Homepage from '../pages/Homepage'
import Detailpage1 from '../pages/Detailpage1';


function Router() {

   
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path='/Home' element={<Homepage/>}/>
            <Route path='/Home/:id' element={<Detailpage1/>}/>

        </Routes>
        </BrowserRouter>
      
    </div>
  )
}

export default Router
