import React, {useState} from 'react'
import {NavLink, Link, useLocation} from 'react-router-dom'
import {CalendarDays, LayoutDashboard, Compass, Ticket, Shield, Menu, X, Bell, Plus} from 'lucide-react'
import {useStore} from '../store'
const nav=[['Overview','/dashboard',LayoutDashboard],['Explore events','/events',Compass],['My registrations','/registrations',Ticket]]
export default function Layout({children}) {
 const [open,setOpen]=useState(false); const {registrations}=useStore(); const loc=useLocation()
 const active=loc.pathname==='/admin'?'Administration':loc.pathname==='/events'?'Explore events':loc.pathname==='/registrations'?'My registrations':loc.pathname==='/dashboard'?'Overview':''
 return <div className="app-shell">
  <aside className={`sidebar ${open?'sidebar-open':''}`}>
   <Link to="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark"><CalendarDays size={21}/></span><span>campus<span className="brand-light">connect</span><small>STUDENT LIFE, IN SYNC</small></span></Link>
   <div className="side-label">WORKSPACE</div>
   <nav>{nav.map(([name,path,Icon])=><NavLink key={path} to={path} onClick={()=>setOpen(false)} className={({isActive})=>`nav-link ${isActive?'active':''}`}><Icon size={18}/><span>{name}</span>{path==='/registrations'&&registrations.length>0&&<b className="nav-count">{registrations.length}</b>}</NavLink>)}</nav>
   <div className="side-label side-label-lower">MANAGE</div>
   <NavLink to="/admin" onClick={()=>setOpen(false)} className={({isActive})=>`nav-link ${isActive?'active':''}`}><Shield size={18}/><span>Admin console</span></NavLink>
   <div className="sidebar-bottom"><div className="help-card"><div className="help-icon">✦</div><strong>Make campus count.</strong><p>Find your people. Learn something new. Make a memory.</p><Link to="/events">Discover events <span>↗</span></Link></div><div className="profile-mini"><div className="avatar">AM</div><div><strong>Alex Morgan</strong><small>Student account</small></div><span className="online-dot"/></div></div>
  </aside>
  {open&&<button className="mobile-scrim" onClick={()=>setOpen(false)} aria-label="Close menu"/>}
  <main className="main-area"><header className="topbar"><button className="menu-toggle icon-button" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button><div className="breadcrumb">CampusConnect <span>/</span> <b>{active||'Home'}</b></div><div className="top-actions"><span className="semester-pill"><span/> FALL / WINTER 2026</span><button className="icon-button notification" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">AM</div></div></header><div className="page-content">{children}</div><footer className="footer"><span>© 2026 CampusConnect</span><span>Made for campus life <b>✳</b></span></footer></main>
 </div>
}