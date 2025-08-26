import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { TestApp } from './testApp'
import 'bootstrap/dist/css/bootstrap.min.css'
import '@popperjs/core'
//import { AppRoutes } from './router/AppRoutes'
import { BrowserRouter } from 'react-router-dom'



ReactDOM.createRoot(document.getElementById('root')).render(
  
  <BrowserRouter>
    <TestApp/>
  </BrowserRouter>
)
