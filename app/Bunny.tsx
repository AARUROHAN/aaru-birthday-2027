const heart = "M0 17 C-6 12 -22 3 -18 -9 Q-13 -21 0 -12 Q13 -21 18 -9 C22 3 6 12 0 17Z";

export function Bunny({final=false,hug=0}:{final?:boolean;hug?:number}) {
 const id=final?'hug':'mail';
 const paint=(name:string)=>'url(#'+id+name+')';
 return <svg aria-hidden="true" viewBox="0 0 400 340" className="bunny">
  <defs>
   {Object.entries({paper:['#fff6ed','#ffd5d4'],fold:['#fff1e6','#ffb5bd'],base:['#ffced0','#ff9fb2'],seal:['#ff8991','#da365e']}).map(([key,pair])=>
    <linearGradient key={key} id={id+key} x2="0" y2="1"><stop stopColor={pair[0]}/><stop offset="1" stopColor={pair[1]}/></linearGradient>)}
   <radialGradient id={id+'fur'} cy=".32" r=".7"><stop stopColor="#fffdf7"/><stop offset=".76" stopColor="#fff8ed"/><stop offset="1" stopColor="#f6d7cc"/></radialGradient>
   <radialGradient id={id+'cheek'}><stop stopColor="#ff9b9b"/><stop offset="1" stopColor="#ffabab" stopOpacity="0"/></radialGradient>
  </defs>
  {[-1,1].map(s=><g key={s} transform={s===1?'':'translate(400) scale(-1 1)'}>
    <g className="drift"><path d={heart} transform="translate(68 116) rotate(-19) scale(.73)" fill={paint('seal')}/>
    <path d={heart} transform="translate(106 68) rotate(13) scale(.36)" fill="#ffabb4"/></g>
    <path d="M34 183 Q45 183 46 166 Q47 183 58 183 Q47 184 46 200 Q45 184 34 183" fill="#edb15d"/>
    <path d="M78 138l-12 -5m14 16-11 1" stroke="#ec9b85" strokeWidth="3" strokeLinecap="round"/>
  </g>)}
  <g className="pet" stroke="#a16359" strokeWidth="2.7" strokeLinejoin="round">
   {[-1,1].map(s=><g key={s} transform={s===1?'':'translate(400) scale(-1 1)'}>
     <g className="ear"><path fill={paint('fur')} d="M151 99C127 63 127 9 151 8C174 5 185 60 183 88Z"/>
     <path fill="#ffc0bd" stroke="none" d="M155 88C137 44 147 19 155 27Q168 37 171 82Z"/></g>
   </g>)}
   <path fill={paint('fur')} d="M200 69C144 69 110 99 108 139C104 185 155 197 200 197S296 185 292 139C290 99 256 69 200 69Z"/>
   {[144,256].map(x=><ellipse key={x} cx={x} cy="146" rx="23" ry="15" fill={paint('cheek')} stroke="none"/>)}
   {[162,238].map(x=><g key={x} className="eyes" stroke="none"><ellipse cx={x} cy="128" rx="6.6" ry="8.5" fill="#583635"/><circle cx={x-2} cy="125" r="2.2" fill="white"/></g>)}
   <path d="M186 139q6 10 14 -1q8 11 14 1" stroke="#593737" strokeLinecap="round" fill="none" strokeWidth="3.2"/>
   <path d="M195 133Q200 130 205 133Q200 142 195 133" fill="#aa5c58" stroke="none"/>
   <g transform="translate(265 83) rotate(27)" fill="#ff99a6" stroke="#bb646e" strokeWidth="2">
   <path d="M0 0Q-28 -23 -26 -3T0 0Q28 -23 26 -3T0 0"/><circle r="6"/></g>
  </g>
  {final?<g key={hug} className={hug?'squeeze':''}><path d={heart} fill={paint('seal')} transform="translate(200 237) scale(5.1)"/></g>:
  <g stroke="#df8990" strokeWidth="1.7">
   <rect x="71" y="163" width="258" height="154" rx="13" fill={paint('base')}/>
   <g className="inside"><rect x="83" y="171" width="234" height="135" rx="6" fill="#fffbf0"/><path d={heart} fill={paint('seal')} transform="translate(200 198) scale(.7)"/></g>
   <path fill={paint('fold')} d="M72 171L179 246L72 308ZM328 171L221 246L328 308Z"/>
   <path fill={paint('paper')} d="M73 310L187 230Q200 221 213 230L327 310Q325 317 316 317H84Q75 317 73 310Z"/>
   <path className="flap" fill={paint('paper')} d="M72 170Q76 163 84 163H316Q325 163 328 170L213 253Q200 262 187 253Z"/>
   <g className="seal"><g transform="translate(200 244) scale(1.4)"><path d={heart} fill={paint('seal')} stroke="#d74662"/><path d="M-14 -6Q-13 -11 -8 -11" fill="none" stroke="#ffd4cc" strokeWidth="2.6" strokeLinecap="round"/></g></g>
  </g>}
  <g key={'arms'+hug} className={hug?'cuddle':'paws'}>
   {[136,264].map(x=><ellipse key={x} cx={x} cy={final?225:166} rx={final?24:18} ry={final?19:15} fill={paint('fur')} stroke="#ac7260" strokeWidth="2.6"/>)}
  </g>
 </svg>
}
