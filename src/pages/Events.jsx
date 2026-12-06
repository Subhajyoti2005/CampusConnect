import React,{useMemo,useState} from 'react'
import {Search,SlidersHorizontal,CalendarDays,ArrowUpRight} from 'lucide-react'
import {useStore} from '../store'
import EventCard from '../components/EventCard'
export default function Events(){
 const {events}=useStore(); const [q,setQ]=useState(''); const [category,setCategory]=useState('All'); const [sort,setSort]=useState('date')
 const categories=['All',...new Set(events.map(e=>e.category))]
 const filtered=useMemo(()=>events.filter(e=>(category==='All'||e.category===category)&&`${e.title} ${e.description} ${e.venue}`.toLowerCase().includes(q.toLowerCase())).sort((a,b)=>sort==='date'?a.date.localeCompare(b.date):b.registered-a.registered),[events,q,category,sort])
 return <><div className="page-intro"><div><div className="eyebrow dark-eyebrow">THE CAMPUS HAPPENING</div><h1>Explore <em>events.</em></h1><p>Find the rooms, stages and people you'll remember.</p></div><div className="intro-count"><b>{filtered.length.toString().padStart(2,'0')}</b><span>EVENTS TO EXPLORE</span></div></div>
 <div className="filter-panel"><div className="search-box"><Search size={18}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search events, venues, keywords…"/></div><div className="filter-right"><label><SlidersHorizontal size={15}/><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label><CalendarDays size={15}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="date">Soonest first</option><option value="popular">Most popular</option></select></label></div></div>
 <div className="filter-chips">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'chip active-chip':'chip'}>{c}</button>)}</div>
 {filtered.length?<div className="event-grid events-grid">{filtered.map(e=><EventCard key={e.id} event={e}/>)}</div>:<div className="empty-state"><span>⌕</span><h3>No events found</h3><p>Try another keyword or choose a different category.</p><button className="btn btn-dark" onClick={()=>{setQ('');setCategory('All')}}>Clear filters</button></div>}
 </>}
