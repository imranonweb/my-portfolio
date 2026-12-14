import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/base.css'
import './styles/shell.css'
import './styles/sections.css'
import './styles/editorial.css'

document.documentElement.classList.add('js')
const storedTheme = localStorage.getItem('portfolio-theme')
document.documentElement.dataset.theme = storedTheme === 'dark' ? 'dark' : 'light'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>,
)
