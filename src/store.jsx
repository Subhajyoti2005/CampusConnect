import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const Store = createContext(null)
const seed = [
 {id:'e1',title:'TechNova 2026',category:'Technology',date:'2026-12-18',time:'10:00',venue:'Innovation Auditorium',description:'A full-day technology summit bringing together builders, designers and curious minds. Explore emerging ideas, meet student founders and take part in hands-on sessions.',organizer:'Computer Science Society',capacity:240,registered:128,color:'violet',featured:true},
 {id:'e2',title:'Rhythm & Roots',category:'Music',date:'2026-12-21',time:'17:30',venue:'Open Air Theatre',description:'An evening of live performances, campus bands and collaborative music. Bring your friends and discover the sound of our campus.',organizer:'Cultural Committee',capacity:500,registered:342,color:'orange',featured:true},
 {id:'e3',title:'Design for Good',category:'Workshop',date:'2026-12-26',time:'11:00',venue:'Design Studio · Block B',description:'A practical design thinking workshop focused on solving real community challenges through research, prototyping and collaboration.',organizer:'Design Club',capacity:60,registered:39,color:'green',featured:true},
 {id:'e4',title:'Inter-College Football',category:'Sports',date:'2027-01-04',time:'09:00',venue:'University Sports Ground',description:'Cheer on our university team in a spirited inter-college tournament. Students are welcome to join the stands and support the players.',organizer:'Sports Council',capacity:800,registered:516,color:'blue'},
 {id:'e5',title:'The Startup Mixer',category:'Networking',date:'2027-01-09',time:'15:00',venue:'Founders Hub',description:'Meet aspiring founders, alumni mentors and early-stage teams. Share ideas, find collaborators and learn what it takes to get started.',organizer:'E-Cell',capacity:120,registered:74,color:'pink'},
 {id:'e6',title:'Canvas & Coffee',category:'Arts',date:'2027-01-13',time:'14:00',venue:'Central Lawn',description:'Take a creative break with an open-air painting session. All materials are provided; no previous experience is needed.',organizer:'Fine Arts Society',capacity:80,registered:80,color:'yellow'}
]
const read = (key, fallback) => { try { const v=localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback } }
export function StoreProvider({children}) {
 const [events,setEvents]=useState(()=>read('cc_events',seed))
 const [registrations,setRegistrations]=useState(()=>read('cc_registrations',[]))
 const [student,setStudent]=useState(()=>read('cc_student',{name:'Alex Morgan',email:'alex.morgan@campus.edu',course:'BCA · Year 2',studentId:'TIU2026-1042'}))
 useEffect(()=>localStorage.setItem('cc_events',JSON.stringify(events)),[events])
 useEffect(()=>localStorage.setItem('cc_registrations',JSON.stringify(registrations)),[registrations])
 useEffect(()=>localStorage.setItem('cc_student',JSON.stringify(student)),[student])
 const register = id => { if(registrations.some(r=>r.eventId===id)) return false; const e=events.find(x=>x.id===id); if(!e || e.registered>=e.capacity) return false; setRegistrations(p=>[...p,{id:crypto.randomUUID(),eventId:id,createdAt:new Date().toISOString(),status:'Confirmed'}]); setEvents(p=>p.map(x=>x.id===id?{...x,registered:x.registered+1}:x)); return true }
 const cancel = id => { const r=registrations.find(x=>x.id===id); if(!r)return; setRegistrations(p=>p.filter(x=>x.id!==id)); setEvents(p=>p.map(x=>x.id===r.eventId?{...x,registered:Math.max(0,x.registered-1)}:x)) }
 const saveEvent = event => setEvents(p=>p.some(x=>x.id===event.id)?p.map(x=>x.id===event.id?event:x):[event,...p])
 const deleteEvent = id => { setEvents(p=>p.filter(x=>x.id!==id)); setRegistrations(p=>p.filter(r=>r.eventId!==id)) }
 const value=useMemo(()=>({events,registrations,student,setStudent,register,cancel,saveEvent,deleteEvent}),[events,registrations,student])
 return <Store.Provider value={value}>{children}</Store.Provider>
}
export const useStore=()=>useContext(Store)
