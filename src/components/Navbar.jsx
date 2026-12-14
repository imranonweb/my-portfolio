import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaBars, FaXmark, FaSun, FaMoon } from 'react-icons/fa6'
import { navLinks, profile } from '../data.js'

export default function Navbar() {
 const [open,setOpen]=useState(false)
 const [theme,setTheme]=useState(()=>document.documentElement.dataset.theme||'light')
 const {pathname}=useLocation()
 const toggleTheme=()=>setTheme(current=>{const next=current==='dark'?'light':'dark';document.documentElement.dataset.theme=next;localStorage.setItem('portfolio-theme',next);return next})
 useEffect(()=>{setOpen(false)},[pathname])
 useEffect(()=>{const close=e=>e.key==='Escape'&&setOpen(false);window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[])
 return <header className="site-header"><div className="wrap nav-bar">
  <Link to="/" className="wordmark" aria-label="Imran Emon home">imran<span>onweb.</span></Link>
  <nav className="nav-links" aria-label="Primary navigation">{navLinks.map(x=><Link key={x.id} to={`/#${x.id}`}>{x.label==='CP'?'Achievements':x.label}</Link>)}</nav>
  <div className="nav-actions"><button className="theme-toggle" onClick={toggleTheme} aria-label={theme==='dark'?'Switch to light theme':'Switch to dark theme'} title="Toggle color theme">{theme==='dark'?<FaSun/>:<FaMoon/>}</button><a className="nav-resume" href={profile.resume} target="_blank" rel="noreferrer">Résumé ↗</a><button className="menu-toggle" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-label={open?'Close navigation':'Open navigation'}>{open?<FaXmark/>:<FaBars/>}</button></div>
 </div>{open&&<nav className="mobile-nav wrap" aria-label="Mobile navigation">{navLinks.map(x=><Link key={x.id} to={`/#${x.id}`} onClick={()=>setOpen(false)}>{x.label==='CP'?'Achievements':x.label}</Link>)}<a className="mobile-resume" href={profile.resume} target="_blank" rel="noreferrer">View résumé ↗</a></nav>}</header>
}
