'use client';
import {useState,useRef} from 'react';
import {motion, useReducedMotion, MotionConfig} from 'framer-motion';
import {content as c} from './content';
import {Bunny} from './Bunny';
import {Sky} from './Sky';

function Title({value}:{value:string}){
 const [first,last]=value.split('My Baby');
 return <>{first}<em>My Baby</em><span className="love">{last}</span></>
}
function Sprinkles({burst=false}:{burst?:boolean}){
 return <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
 {Array.from({length:burst?16:42},(_,i)=>
  <motion.span key={i} className="absolute" style={{color:['#ea6890','#ecad52','#b995d1','#fa907c'][i%4],left:burst?'50%':(i*31%100)+'%',top:burst?'59%':'1%',fontSize:burst?25:16}}
    initial={{opacity:0}} whileInView={{opacity:[0,1,1,0],x:burst?Math.sin(i*2.4)*(95+i*11):[0,28,-18,8],y:burst?-80-i*22:'100svh',rotate:i%2?170:-170}}
    viewport={{once:true}} transition={{duration:burst?1.45:5+i%3,delay:burst?i*.018:i%13*.19}}>
    {burst?'♥':i%3?'✦':'❀'}
  </motion.span>)}
 </div>
}
export default function Home(){
 const reduced=useReducedMotion();
 const letter=useRef<HTMLElement>(null);
 const [opening,setOpening]=useState(false);
 const [hug,setHug]=useState(0);
 function open(){
  if(opening)return;
  setOpening(true);
  setTimeout(()=>{
   letter.current?.focus({preventScroll:true});
   letter.current?.scrollIntoView({behavior:reduced?'instant':'smooth'});
   setTimeout(()=>setOpening(false),reduced?0:750);
  },reduced?0:960);
 }
 return <MotionConfig reducedMotion="user"><Sky/>
 <main className="relative">
  <section className="stage">
   <div className="intro">
    <div className="eyebrow">{c.title}</div>
    <h1><Title value={c.greeting}/></h1>
    <p>{c.intro}</p>
   </div>
   <button className={'post '+(opening?'opening':'')} onClick={open} aria-label="Open the envelope"><Bunny/></button>
   <button className="action" onClick={open}>{c.open}</button>
  </section>
  <section className="px-4 py-12 outline-none" tabIndex={-1} ref={letter} aria-label={c.from}>
   <article className="mx-auto relative">
    <h2 className="eyebrow">{c.from}</h2>
    {c.letter.map((p,i)=><motion.p key={p} initial="hidden" variants={{hidden:{opacity:0,y:12},show:{opacity:1,y:0}}}
     animate={reduced?'show':undefined} whileInView="show" viewport={{once:true,amount:.06}} transition={{duration:reduced?0:.52, delay:reduced?0:i%4*.055}}>
     {p}</motion.p>)}
   </article>
  </section>
  <section className="stage finale relative overflow-hidden">
   {!reduced&&<Sprinkles/>}
   <div className="eyebrow">{c.date}</div>
   <motion.h2 initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:reduced?0:.8}}><Title value={c.birthday}/></motion.h2>
   <div className="relative"><Bunny final hug={hug}/><span aria-hidden className="flower">❀</span><span aria-hidden className="flower right">❀</span></div>
   <p className="whitespace-pre-line">{c.sign}</p>
   <button className="action" onClick={()=>setHug(h=>h+1)}>{c.hug}</button>
   <div role="status" className="h-6 mt-4">{hug>0&&<span key={hug} className="block intro">{c.response}</span>}</div>
   {hug>0&&!reduced&&<Sprinkles key={hug} burst/>}
  </section>
 </main></MotionConfig>
}
