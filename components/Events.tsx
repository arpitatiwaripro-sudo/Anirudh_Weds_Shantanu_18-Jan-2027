'use client';
import {useEffect,useRef,useState} from 'react';
import {Logo} from './Intro';
const photos=['couple.jpg','groom-family.jpg','Img1.JPG','Img2.JPG','Img3.JPG','Img4.JPG','Img5.JPG','Img6.JPG','Img7.JPG','Img8.JPG','Img9.JPG','Img10.JPG','Img11.JPG','Img12.JPG','Img13.JPG','Img14.JPG'];
const fns=[['हल्दी','रविवार, 17 जनवरी 2027','सायं 4:00 बजे','वर निवास','हल्दी की रस्म में आपका स्नेहपूर्ण स्वागत है','परिधान: नीला'],
['लगन','सोमवार, 18 जनवरी 2027','दोपहर 2:00 बजे','वर निवास','शुभ लगन की मंगल बेला में आप सादर आमंत्रित हैं'],
['प्रीतिभोज','सोमवार, 18 जनवरी 2027','सायं 5:00 बजे','सोना हवेली','स्नेह भोज में सपरिवार पधारकर हमें अनुगृहीत करें'],
['फेरे','मंगलवार, 19 जनवरी 2027','रात्रि 1:00 बजे','सोना हवेली','सात फेरों के पावन अवसर पर वर-वधू को आशीर्वाद दें'],
['वधू स्वागत','मंगलवार, 19 जनवरी 2027','प्रातः 9:00 बजे','वर निवास','नववधू के मंगल गृह प्रवेश पर आप सादर आमंत्रित हैं'],
['आशीर्वाद समारोह','बुधवार, 20 जनवरी 2027','दोपहर 3:00 बजे','वर निवास','आशीर्वाद समारोह में आपकी गरिमामयी उपस्थिति प्रार्थनीय है']];
export default function Events(){
 const cv=useRef<HTMLCanvasElement>(null),row=useRef<HTMLDivElement>(null),dlg=useRef<HTMLDialogElement>(null);
 const[view,setView]=useState('');
 useEffect(()=>{const c=cv.current!.getContext('2d')!;c.fillStyle='#c6a15b';c.fillRect(0,0,260,80);c.globalCompositeOperation='destination-out'},[]);
 const slide=(n:number)=>row.current!.scrollBy({left:n*row.current!.clientWidth,behavior:'smooth'});
 return <>
 <section className="f"><h1>शुभ विवाह</h1><Logo/><h2>Anirudh Weds Shantanu ♥</h2><p>Scratch It to Reveal the Date</p>
 <div style={{position:'relative',width:260,height:80}}><h2 style={{lineHeight:'80px'}}>18-01-2027</h2><canvas ref={cv} width={260} height={80} style={{position:'absolute',inset:0,touchAction:'none'}} onPointerMove={e=>{if(!e.buttons)return;const r=e.currentTarget.getBoundingClientRect(),c=e.currentTarget.getContext('2d')!;c.beginPath();c.arc(e.clientX-r.left,e.clientY-r.top,18,0,7);c.fill()}}/></div>
 <div style={{width:'100%',overflow:'hidden'}}><div className={'track'+(view?' paused':'')}>{[...photos,...photos,...photos,...photos].map((p,i)=><button key={i} className="shot" onClick={()=>{setView(p);dlg.current!.showModal()}}><img src={`/assets/${p}`} alt=""/><span>Click to View</span></button>)}</div></div>
 <dialog ref={dlg} onClose={()=>setView('')}>{view&&<img src={`/assets/${view}`} alt="Wedding photo" style={{maxWidth:'80vw',maxHeight:'75vh'}}/>}<br/><button onClick={()=>dlg.current!.close()}>Close</button></dialog></section>
 <section><h2>विवाह कार्यक्रम</h2><div className="row" ref={row}>{fns.map(([n,d,t,v,line,x],i)=><div key={n} className="fn" style={{backgroundImage:`url(/assets/fn${i+1}.jpg)`}}><div className="gl"><h2>{n}</h2><p>{line}</p><p><b>{d}<br/>{t}</b></p><p>स्थान: {v}</p>{x&&<p>{x}</p>}</div></div>)}</div>
 <div><button onClick={()=>slide(-1)}>‹ पीछे</button> <button onClick={()=>slide(1)}>आगे ›</button></div></section></>}