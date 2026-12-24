'use client';
import {useEffect,useRef,useState} from 'react';
export function Logo(){const[on,set]=useState(false);return <><button className={'mono'+(on?' on':'')} style={{border:0,padding:0,background:'none'}} aria-label="Tap to reveal names" onClick={()=>set(!on)}><div className="half"/><div className="half"/><div className="nm">Anirudh<br/>♥<br/>Shantanu</div></button><p>Tap Here</p><span className="tap">☝</span></>}
export default function Intro(){
 const[drag,setDrag]=useState(0),[pulled,setPulled]=useState(false),[open,setOpen]=useState(false);
 const y=useRef<number|null>(null);
 const song=useRef<HTMLAudioElement>(null),[playing,setPlaying]=useState(false);
 const play=()=>{const a=song.current!;if(a.ended)a.currentTime=0;return a.play()};
 const[started,setStarted]=useState(false),[blocked,setBlocked]=useState(false);
 const start=()=>{play().catch(()=>{});setStarted(true)};
 useEffect(()=>{play().then(()=>setStarted(true)).catch(()=>setBlocked(true))},[]);
 const pull=()=>{setPulled(true);setTimeout(()=>setOpen(true),1500)};
 const fam=(name:string,body:string[],img?:string)=><div className="box f"><h2>{name}</h2>{img?<img className="p fam" src={img} alt={name+' family'}/>:<p style={{padding:50,border:'2px dashed #c6a15b'}}>Family photo to come</p>}<p>{body.map(t=><span key={t}>{t}<br/></span>)}</p></div>;
 const[load,setLoad]=useState(true);
 return <>
 <audio ref={song} src="/assets/song.mpeg" preload="auto" onEnded={()=>{play().catch(()=>{})}} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
 <button data-song aria-label={playing?'Pause song':'Play song'} onClick={()=>playing?song.current!.pause():start()} style={{position:'fixed',right:16,bottom:16,zIndex:10,width:52,height:52,borderRadius:'50%',fontSize:22}}>{playing?'⏸':'▶'}</button>
 {load&&<div id="load">{!started?(blocked&&<button data-song onClick={start} style={{fontSize:22,padding:'14px 26px'}}>♪ Tap to open invitation</button>):<><video src="/assets/loading.mp4" autoPlay muted playsInline onEnded={()=>setLoad(false)} onError={()=>setLoad(false)} style={{width:'100%',height:'100%',objectFit:'cover'}}/><button onClick={()=>setLoad(false)} style={{position:'absolute',bottom:24,right:18}}>Skip ›</button></>}</div>}
 <style>{`.card{height:auto;width:300px}.door{z-index:3}.in{position:relative;inset:auto;min-height:500px;align-items:center;gap:8px;padding:12px 0}.in .cur img.p{display:block;max-height:420px;max-width:270px!important}.in h2{font-size:34px}.open .cur i{transform:translateY(-105%);transition-delay:2s}`}</style>
 <section><img id="g" src="/assets/ganesha.jpg" alt="Lord Ganesha"/><p>॥ श्री गणेशाय नमः ॥</p><Logo/><div className="glass">18-01-2027</div></section>
 <section><p>Pull the Ribbon (नीचे खींचो)</p><div className="stage">{[0,1].map(i=><div key={i} className="r" style={{[i?'right':'left']:0,transform:pulled?`translateX(${i?110:-110}%) rotate(${i?-20:20}deg)`:undefined}}/>)}
 <div id="bow" role="button" tabIndex={0} style={{transform:`translateY(${drag}px)`,opacity:pulled?0:1}} onKeyDown={e=>e.key==='Enter'&&pull()}
  onPointerDown={e=>{y.current=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>y.current!==null&&setDrag(Math.max(0,Math.min(100,e.clientY-y.current)))}
  onPointerUp={()=>{y.current=null;drag>70?pull():setDrag(0)}}>🎀<br/>⚜</div></div>
 <div className={'card'+(open?' open':'')}><div className="in"><div className="cur"><img className="p" src="/assets/couple.jpg" alt="Anirudh and Shantanu"/><i/></div><h2>Anirudh &amp; Shantanu</h2></div><div className="door l" style={{left:0,transformOrigin:'left'}}/><div className="door rt" style={{right:0,transformOrigin:'right'}}/></div></section>
 <section>{fam('Anirudh Tiwari',['S/o','Mr. Krishan Kant Tiwari (Govt. Teacher)','Mrs. Babli Tiwari','Jagner Wale','Dhara Singh Nagar, Dholpur'],'/assets/groom-family.jpg')}{fam('Shantanu Sharma',['D/o','Mr. Kedarnath Sharma','Mrs. Usha Sharma','Shyam Bhavan, Malak Pade, Badi, Dholpur'],'/assets/bride-family.jpg')}</section></>}