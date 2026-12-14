import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'

function ScrollManager(){const {pathname,hash}=useLocation();useEffect(()=>{if(hash){const id=hash.slice(1);const t=window.setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'}),80);return()=>window.clearTimeout(t)}window.scrollTo(0,0)},[pathname,hash]);return null}
export default function App(){const {pathname}=useLocation();return <><a className="skip-link" href="#main">Skip to content</a><ScrollManager/><Navbar/><main id="main" key={pathname}><Routes><Route path="/" element={<Home/>}/><Route path="/projects/:slug" element={<ProjectDetail/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/></>}
