'use client';
import {useEffect,useRef,useState} from 'react';
const where='Sona Haveli, Bari Road, Dholpur, Rajasthan 328001';
function ics(){const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AS//Wedding//EN','BEGIN:VEVENT','UID:as-wedding-20270118','DTSTAMP:20261224T000000Z','DTSTART;VALUE=DATE:20270118','DTEND;VALUE=DATE:20270119','SUMMARY:Special Wedding','LOCATION:'+where.replace(/,/g,'\\,'),'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:Wedding tomorrow','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='wedding.ics';a.click()}
export default function Finale(){
 const save=useRef<HTMLElement>(null);const[day,setDay]=useState(0),[left,setLeft]=useState<number|null>(null),[env,setEnv]=useState(false),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false),[sent,setSent]=useState(false);
 useEffect(()=>{let raf=0,t0=0;const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();const f=(t:number)=>{t0||=t;const k=Math.min(1,(t-t0)/5000);setDay(1+Math.floor(k*17));if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)},{threshold:.5});o.observe(save.current!);
  const tick=()=>setLeft(Math.max(0,Math.floor((Date.parse('2027-01-18T00:00:00+05:30')-Date.now())/1000)));tick();const i=setInterval(tick,1000);return()=>{o.disconnect();clearInterval(i);cancelAnimationFrame(raf)}},[]);
 async function send(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setMsg('');const f=Object.fromEntries(new FormData(e.currentTarget) as unknown as Iterable<[string,string]>);
  try{let id=localStorage.getItem('rsvpId');if(!id){id=crypto.randomUUID();localStorage.setItem('rsvpId',id)}
   const r=await fetch('/api/rsvp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...f,id})});const j=await r.json();setMsg(j.message);if(r.ok)setSent(true)}
  catch{setMsg('Could not send. Please check your internet and try again.')}setBusy(false)}
 return <>
 <section ref={save}><h2>Save the Date</h2><p>January 2027</p><div className="cal">{['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=><b key={d}>{d}</b>)}{[0,1,2,3,4].map(i=><span key={'e'+i}/>)}{Array.from({length:31},(_,i)=><span key={i} className={day===i+1?(day===18?'end':'h'):''}>{day===i+1?(day===18?'18♥':'♥'):i+1}</span>)}</div>
 <button onClick={ics}>♡ Add to Calendar</button><a className="b" target="_blank" rel="noreferrer" href={'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Special+Wedding&dates=20270118/20270119&ctz=Asia/Kolkata&location='+encodeURIComponent(where)}>Google Calendar</a></section>
 <section className="f"><h2>{left===0?'🎉 Congratulations!':'Counting down'}</h2>{!!left&&<h2>{left/86400|0}d {left/3600%24|0}h {left/60%60|0}m {left%60}s</h2>}
 <div className="box"><h2>Kindly Reply</h2><p>RSVP<br/>Confirm your attendance &amp; send your warm wishes.</p>
 {sent?<p role="status">💐 {msg}</p>:!env?<button onClick={()=>setEnv(true)}>✉ Open envelope</button>:<form onSubmit={send}><input name="name" required maxLength={80} placeholder="Your name" aria-label="Your name"/>
 {[['accept','Joyfully Accept'],['decline','Regretfully Decline']].map(([v,l])=><label key={v}><input type="radio" name="attendance" value={v} required style={{width:'auto'}}/>{l} </label>)}
 <textarea name="wishes" maxLength={500} placeholder="Warm wishes" aria-label="Warm wishes"/><button disabled={busy}>{busy?'Sending…':'Send Reply'}</button><p role="status">{msg}</p></form>}</div></section>
 <section className="f"><h2>Sona Haveli</h2><p>{where}</p><iframe title="Venue map" loading="lazy" src={'https://www.google.com/maps?output=embed&q='+encodeURIComponent(where)}/><a className="b" target="_blank" rel="noreferrer" href={'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(where)}>Get Directions</a></section></>}
