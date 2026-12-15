export function Sky(){
 return <div className="sky fixed inset-0 overflow-hidden pointer-events-none" aria-hidden>
  <svg className="clouds absolute bottom-0 w-full" viewBox="0 0 1440 400" preserveAspectRatio="none">
   <defs><linearGradient id="cloud" x2="0" y2="1"><stop stopColor="#fffdf8"/><stop offset="1" stopColor="#ffe4ed" stopOpacity=".2"/></linearGradient></defs>
   <path fill="url(#cloud)" opacity=".67" d="M0 37Q105 25 148 135Q261 103 297 212Q418 176 468 284Q748 250 900 323Q951 243 1040 244Q1090 137 1190 166Q1218 94 1308 110Q1350 27 1440 38V400H0Z"/>
   <path fill="url(#cloud)" opacity=".85" d="M0 177Q52 163 93 218Q194 165 254 266Q348 247 390 330Q491 287 551 379H892Q952 304 1030 332Q1103 228 1228 266Q1254 191 1330 208Q1368 157 1440 170V400H0Z"/>
   <path fill="#fffaf3" opacity=".77" d="M0 263Q100 237 145 329Q255 287 322 384Q403 369 434 400H975Q1070 349 1133 370Q1212 296 1298 333Q1340 251 1440 265V400H0Z"/>
  </svg>
  {[[8,25,39],[18,13,25],[82,15,30],[92,29,47]].map(([left,height,size],i)=>
   <div key={left} className="charm" style={{left:left+'%',height:height+'%',animationDelay:-i+'s'}}>
    <svg width={size} viewBox="0 0 50 50"><path fill="#ffda8d" stroke="#e9ab5e" strokeLinejoin="round" strokeWidth="2" d={i===3?'M32 3A22 22 0 1 0 47 32Q12 40 32 3Z':'M25 4L32 18L47 21L36 32L38 47L25 40L12 47L14 32L3 21L18 18Z'}/></svg>
   </div>)}
  {Array.from({length:55},(_,i)=><i key={i} className={i%5?'star':'dust'} style={{left:(i*37.31%100)+'%',top:(i*i*7.13%99)+'%',animationDelay:-i*.71+'s',width:4+i%4*4}}/>)}
  {[[15,54],[80,65],[26,37],[88,42],[9,79],[73,25]].map(([left,top],i)=><span className="absolute drift" key={left} style={{left:left+'%',top:top+'%',fontSize:17+i%2*12,rotate:(i%2?22:-22)+'deg',color:'#ff95ab',opacity:.55,animationDelay:-i+'s'}}>♥</span>)}
 </div>
}
