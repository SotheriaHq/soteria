// Original decorative vector; no external images, scripts or animation dependencies.
export default function HeroArt(){
  const ribbons=Array.from({length:19},(_,i)=>{
    const t=i/18;
    return <path key={i} d={`M ${116+46*t} ${503-10*t} C ${352+58*t} ${464-55*t}, ${477-22*t} ${364-42*t}, ${332-24*t} ${281-25*t} C ${203-12*t} ${211-23*t}, ${180+31*t} ${141-34*t}, ${311+39*t} ${75+12*t} C ${379+36*t} ${43+14*t}, ${452+22*t} ${64+22*t}, ${502-17*t} ${123+32*t}`} stroke="url(#ribbon-filament)" strokeWidth={i%5===0?1.8:0.85} opacity={.35+t*.55}/>;
  });
  return <div className="hero-sculpture" aria-hidden="true">
    <svg viewBox="0 0 570 570" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <defs>
        <linearGradient id="ribbon-face" x1="100" y1="480" x2="460" y2="60" gradientUnits="userSpaceOnUse"><stop stopColor="#8D9E82"/><stop offset=".22" stopColor="#154A3A"/><stop offset=".46" stopColor="#355F4E"/><stop offset=".67" stopColor="#C2B293"/><stop offset=".85" stopColor="#E3D6B9"/><stop offset="1" stopColor="#678471"/></linearGradient>
        <linearGradient id="ribbon-filament" x1="100" y1="500" x2="520" y2="50" gradientUnits="userSpaceOnUse"><stop stopColor="#829E8A"/><stop offset=".42" stopColor="#D8CAA7"/><stop offset=".68" stopColor="#F1E4C6"/><stop offset="1" stopColor="#A5B9A1"/></linearGradient>
        <radialGradient id="sculpture-light"><stop stopColor="#ACB6A0" stopOpacity=".15"/><stop offset="1" stopColor="#ACB6A0" stopOpacity="0"/></radialGradient>
      </defs>
      <circle cx="290" cy="277" r="246" fill="url(#sculpture-light)"/>
      <g className="sculpture-orbits" stroke="#BEB69E" strokeOpacity=".25">
        <circle cx="287" cy="284" r="225" strokeDasharray="2 8"/><circle cx="287" cy="284" r="192"/><ellipse cx="287" cy="284" rx="248" ry="105" transform="rotate(-29 287 284)"/>
        <path d="M287 38V65M287 503V530M41 284H68M506 284H533" strokeOpacity=".55"/>
      </g>
      <path d="M119 502 C349 465 481 368 332 281 C203 211 180 141 311 75 C379 43 452 64 502 123 L485 155 C437 93 376 85 350 87 C213 107 191 188 308 256 C445 333 407 414 162 493 Z" fill="url(#ribbon-face)" opacity=".88"/>
      <g className="sculpture-filaments">{ribbons}</g>
      <g fill="#E5D8B8"><circle cx="502" cy="123" r="3"/><circle cx="119" cy="502" r="3"/><circle cx="287" cy="59" r="2.2"/></g>
      <g stroke="#C2B79C" strokeOpacity=".65"><path d="M502 123H545M119 502H48M48 502V483"/><path d="M281 284H293M287 278V290"/></g>
    </svg>
    <div className="sculpture-caption"><span>01 / GENESIS</span><span>THE ART OF BECOMING</span></div>
  </div>;
}
