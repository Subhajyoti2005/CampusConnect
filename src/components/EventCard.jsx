import React from 'react'
import {Link} from 'react-router-dom'
import {CalendarDays,MapPin,ArrowUpRight,Users} from 'lucide-react'
export default function EventCard({event}) {
 const date=new Date(event.date+'T00:00:00')
 const pct=Math.min(100,Math.round(event.registered/event.capacity*100))
 return <article className="event-card">
  <div className={`event-art art-${event.color||'violet'}`}><span className="art-kicker">{event.category}</span><span className="art-symbol">{({Technology:'⌘',Music:'♫',Workshop:'✳',Sports:'↗',Networking:'◎',Arts:'✿'})[event.category]||'✦'}</span><span className="art-date">{date.toLocaleDateString('en-US',{month:'short',day:'2-digit'})}</span></div>
  <div className="event-card-body"><div className="event-meta"><span><CalendarDays size={13}/>{date.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</span><span className="event-category">{event.category}</span></div><Link className="event-title" to={`/events/${event.id}`}>{event.title}<ArrowUpRight size={16}/></Link><p className="event-desc">{event.description}</p><div className="event-location"><MapPin size={14}/>{event.venue}</div><div className="capacity-row"><span><Users size={13}/>{event.registered} attending</span><span>{event.capacity-event.registered} spots left</span></div><div className="capacity-track"><i style={{width:`${pct}%`}}/></div></div>
 </article>
}