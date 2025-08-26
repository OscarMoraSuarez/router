import React from 'react'
import { Routes,Route } from 'react-router-dom'; 
import { HelloWorldPage,NewPage,GoodBayPage, NotFoundPage } from "../pages";

export const AppRoutes = () => {
  return (
    <>  
    
        <Routes>
            <Route path='hola' element={<HelloWorldPage/>} />
            <Route path='new' element={<NewPage/>}/>
            <Route path='bye' element={<GoodBayPage/>}/>
            <Route path='/' element={<HelloWorldPage/>}/>
            <Route path='/*' element={<NotFoundPage/>}/>
        </Routes>
    </>
  )
}
