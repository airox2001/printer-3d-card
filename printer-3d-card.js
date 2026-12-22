/* 3D Printer Card — animated 3D printer for Home Assistant. Works with any integration that exposes a status sensor
 * (Elegoo, Bambu Lab, OctoPrint, Moonraker/Klipper, PrusaLink...): progress, temperatures, layers, time left, light,
 * pause/resume/cancel buttons, smart plug with today's kWh and cost. Styles: futuristic, industrial, sport, retro. */
const P3C_VERSION = "1.0.0";
(()=>{ if(!document.getElementById('hac-font-2')){ const l=document.createElement('link'); l.id='hac-font-2'; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;700&family=Righteous&display=swap'; document.head.appendChild(l); } })();

const P3C_T = {
  it:{off:'Spenta',un:'Non connessa',idle:'Pronta',prep:'Preparazione',print:'In stampa',pause:'In pausa',done:'Finita!',stop:'Annullata',err:'Errore',dHeat:'riscaldamento',dHome:'homing',dLevel:'calibrazione',dFile:'invio file',dLoad:'filamento',dSlice:'slicing',dStart:'avvio',
    hot:'Caldo',plug:'Presa',noz:'Ugello',bed:'Piatto',lay:'Strato',cham:'Camera',today:'Oggi',pw:'Potenza',left:'rimanente',eta:'fine',at:'alle',since:'da',clk:'ora',
    dur:'durata',pOff:'presa spenta',bPause:'Pausa',bRes:'Riprendi',bStop:'Annulla',bLight:'Luce',bOn:'Accendi',bOff:'Spegni',
    sure:'Tocca di nuovo per confermare',demo:'Stampante 3D',end:'FINE'},
  en:{off:'Off',un:'Not connected',idle:'Ready',prep:'Preparing',print:'Printing',pause:'Paused',done:'Done!',stop:'Cancelled',err:'Error',dHeat:'heating',dHome:'homing',dLevel:'levelling',dFile:'file transfer',dLoad:'filament',dSlice:'slicing',dStart:'starting',
    hot:'Hot',plug:'Plug',noz:'Nozzle',bed:'Bed',lay:'Layer',cham:'Chamber',today:'Today',pw:'Power',left:'left',eta:'ends',at:'at',since:'for',clk:'time',
    dur:'took',pOff:'plug off',bPause:'Pause',bRes:'Resume',bStop:'Cancel',bLight:'Light',bOn:'Turn on',bOff:'Turn off',
    sure:'Tap again to confirm',demo:'3D Printer',end:'DONE'}
};

/* Family look (same values as shutter-card / oven-card) */
const P3C_S = {
  futuristic:{acc:'#00E5FF',txt:'#dff8ff',mute:'#7fa6c0',hot:'#FF6A2A',font:'Orbitron,"Segoe UI",Roboto,sans-serif',num:'Orbitron,ui-monospace,Menlo,monospace',
    bg:'radial-gradient(120% 90% at 0% 0%,#00E5FF22 0%,transparent 55%),linear-gradient(160deg,#060d1f,#0a1530 60%,#050a18)',
    deco:'background:repeating-linear-gradient(0deg,#ffffff06 0 1px,transparent 1px 18px),repeating-linear-gradient(90deg,#ffffff06 0 1px,transparent 1px 18px)',
    border:'1px solid #00E5FF66',radius:'18px',pc:{off:'#6f8aa3',idle:'#dff8ff',prep:'#FF8A3D',print:'#00E5FF',pause:'#C77DFF',done:'#5CFFB0',stop:'#7fa6c0',err:'#FF4D6D'},
    btn:'border:1.5px solid #00E5FF;color:#00E5FF;background:#00E5FF14;box-shadow:0 0 10px #00E5FF55,inset 0 0 10px #00E5FF22;border-radius:10px',
    bon:'background:#00E5FF;color:#04101f;box-shadow:0 0 14px #00E5FF',bred:'border-color:#FF4D6D;color:#FF4D6D;background:#FF4D6D14;box-shadow:0 0 10px #FF4D6D55',
    tile:'background:#00E5FF0d;border:1px solid #00E5FF33;border-radius:10px',val:'color:#dff8ff',
    tm:'color:#00E5FF;text-shadow:0 0 14px #00E5FF88',ph:'text-shadow:0 0 10px var(--pc)',
    pb:'height:7px;background:#00E5FF14;border:1px solid #00E5FF44;border-radius:4px',pbf:'background:linear-gradient(90deg,#00E5FF,#C77DFF);box-shadow:0 0 10px #00E5FF',
    dsp:'font:700 14px Orbitron,ui-monospace,monospace;fill:#00E5FF;filter:drop-shadow(0 0 3px #00E5FF)'},
  industrial:{acc:'#E0A800',txt:'#f3e7c4',mute:'#a89f86',hot:'#FF6A2A',font:'"Arial Black","Arial Bold",Arial,sans-serif',num:'"Courier New",Courier,monospace',
    bg:'linear-gradient(160deg,#4a4d52,#2c2e32 60%,#1f2023)',
    deco:'background:radial-gradient(circle at 14px 14px,#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at calc(100% - 14px) 14px,#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at 14px calc(100% - 14px),#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at calc(100% - 14px) calc(100% - 14px),#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),repeating-linear-gradient(90deg,#ffffff05 0 2px,transparent 2px 6px)',
    border:'3px solid #6b6e74',radius:'10px',pc:{off:'#8d8778',idle:'#f3e7c4',prep:'#FF6A2A',print:'#E0A800',pause:'#f3e7c4',done:'#9BD35A',stop:'#a89f86',err:'#ff4a3d'},
    btn:'border:2px solid #1a1a1a;color:#1a1a1a;background:linear-gradient(#f0d27a,#b88a2a);box-shadow:inset 0 1px 0 #fff8,0 2px 0 #000a;border-radius:6px',
    bon:'background:linear-gradient(#fff6c8,#ffd23a);box-shadow:inset 0 0 0 2px #1a1a1a,0 0 16px #ffd23acc',bred:'background:linear-gradient(#e0484c,#a01016);color:#fff',
    tile:'background:#1b1c1f;border:2px solid #0d0d0e;border-radius:4px;box-shadow:inset 0 1px 0 #ffffff12',val:'color:#E0A800',
    tm:'color:#E0A800',ph:'',pb:'height:10px;background:#1b1c1f;border:2px solid #0d0d0e;border-radius:2px',
    pbf:'background:repeating-linear-gradient(-45deg,#E0A800 0 6px,#111 6px 12px)',
    dsp:'font:700 14px "Courier New",monospace;fill:#E0A800;filter:drop-shadow(0 0 2px #E0A800)'},
  sport:{acc:'#FF2A2A',txt:'#ffffff',mute:'#9a9a9a',hot:'#FF8A00',font:'Rajdhani,"Segoe UI",Roboto,sans-serif',num:'Orbitron,ui-monospace,Menlo,monospace',
    bg:'linear-gradient(135deg,#151515,#0a0a0a)',
    deco:'background:repeating-linear-gradient(45deg,#ffffff07 0 4px,transparent 4px 8px),repeating-linear-gradient(-45deg,#00000040 0 4px,transparent 4px 8px),linear-gradient(180deg,transparent 0 calc(100% - 16px),#FF2A2A calc(100% - 16px) calc(100% - 12px),transparent calc(100% - 12px) calc(100% - 8px),#FF6A00 calc(100% - 8px) calc(100% - 5px),transparent calc(100% - 5px))',
    border:'1px solid #FF2A2A88',radius:'14px',pc:{off:'#7a7a7a',idle:'#ffffff',prep:'#FF8A00',print:'#FF2A2A',pause:'#ffffff',done:'#FFB000',stop:'#9a9a9a',err:'#FF5A5A'},
    btn:'border:none;color:#fff;background:linear-gradient(135deg,#FF2A2A,#FF6A00);transform:skewX(-12deg);border-radius:4px;box-shadow:0 0 12px #FF2A2A66',
    bon:'background:linear-gradient(135deg,#FFD24D,#FFB000);color:#111;box-shadow:0 0 14px #FFB00099',bred:'background:#1d1d1d;color:#FF2A2A;box-shadow:inset 0 0 0 1.5px #FF2A2A',
    tile:'background:linear-gradient(135deg,#ffffff12,#ffffff04);border-left:3px solid #FF2A2A;border-radius:3px;transform:skewX(-8deg)',val:'color:#fff;font-style:italic',
    tm:'color:#fff;font-style:italic;text-shadow:0 0 12px #FF2A2A',ph:'font-style:italic;text-shadow:0 0 10px var(--pc)',
    pb:'height:8px;background:#ffffff12;transform:skewX(-20deg);border-radius:2px',pbf:'background:linear-gradient(90deg,#FF2A2A,#FF6A00);box-shadow:0 0 10px #FF2A2A88',
    dsp:'font:italic 700 13px Orbitron,ui-monospace,monospace;fill:#fff;filter:drop-shadow(0 0 3px #FF2A2A)'},
  retro:{acc:'#2a9d8f',txt:'#3d2b1f',mute:'#8a7560',hot:'#d05a3e',font:'Righteous,"Trebuchet MS",sans-serif',num:'Righteous,"Trebuchet MS",sans-serif',
    bg:'linear-gradient(165deg,#f3e9d2,#e6d9bb)',
    deco:'background:linear-gradient(180deg,#fbfcfd 0,#c9ccd1 2px,#9ea3ab 4px,#e4e6ea 6px,transparent 6px),radial-gradient(120% 80% at 100% 0%,#ffffff66,transparent 60%)',
    border:'2px solid #c9ccd1',radius:'22px',pc:{off:'#9a8670',idle:'#3d2b1f',prep:'#c7772a',print:'#d05a3e',pause:'#8a6a2a',done:'#1f8577',stop:'#8a7560',err:'#c0392b'},
    btn:'border:2px solid #c9ccd1;color:#fffaf0;background:linear-gradient(#36b2a3,#22867a);box-shadow:inset 0 1px 0 #ffffff66,0 3px 0 #1b6b61,0 6px 10px #3d2b1f33;border-radius:999px',
    bon:'background:linear-gradient(#f6d98e,#e2ad45);color:#3d2b1f;box-shadow:inset 0 1px 0 #fff9,0 3px 0 #b0832a,0 0 14px #e9c46a99',bred:'background:linear-gradient(#ef8a6e,#d0522f);box-shadow:inset 0 1px 0 #ffffff66,0 3px 0 #9c3b20,0 6px 10px #3d2b1f33',
    tile:'background:#fffaf0;border:1.5px solid #d9c9a3;border-radius:14px;box-shadow:inset 0 -2px 0 #efe3c8',val:'color:#3d2b1f',
    tm:'color:#3d2b1f',ph:'',pb:'height:9px;background:#efe3c8;border:1.5px solid #c9ccd1;border-radius:999px;box-shadow:inset 0 1px 2px #3d2b1f33',
    pbf:'background:linear-gradient(90deg,#2a9d8f,#e9c46a,#e76f51);border-radius:999px',dsp:''}
};

const p2=n=>String(n).padStart(2,'0');
const p3Esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const p3Tk=(cx,cy,r1,r2,n,a0,st)=>{let d='';for(let i=0;i<n;i++){const a=(a0+i*st)*Math.PI/180,s=Math.sin(a),c=-Math.cos(a);d+=`M${(cx+s*r1).toFixed(1)} ${(cy+c*r1).toFixed(1)}L${(cx+s*r2).toFixed(1)} ${(cy+c*r2).toFixed(1)}`;}return d;};
const p3Arc=(x,y,r)=>`M${(x-r*.866).toFixed(2)} ${(y+r/2).toFixed(2)}A${r} ${r} 0 1 1 ${(x+r*.866).toFixed(2)} ${(y+r/2).toFixed(2)}`;
/* Raw state of any printer integration -> phase */
const p3Ph=r=>{ const s=String(r||'').toLowerCase();
  if(!s||s==='unavailable'||s==='unknown'||s==='none') return 'na';
  if(/error|fail|fault|attention/.test(s)) return 'err';
  if(/paus/.test(s)) return 'pause';
  if(/heat|hom|level|calib|prepar|init|start|transfer|load|slic|busy|purg|clean/.test(s)) return 'prep';
  if(/stop|cancel|abort/.test(s)) return 'stop';
  if(/complete|finish|done|success/.test(s)) return 'done';
  if(/print|running|resum/.test(s)) return 'print';
  if(/^off|offline|sleep|disconn|not conn|shutdown/.test(s)) return 'off';
  return 'idle'; };
const p3Det=s=>/heat/.test(s)?'dHeat':/hom/.test(s)?'dHome':/level|calib/.test(s)?'dLevel':/transfer|upload|download/.test(s)?'dFile':/load|purg/.test(s)?'dLoad':/slic/.test(s)?'dSlice':'dStart';
/* Duration sensor (s/min/h/d, H:MM:SS) or timestamp -> ms. tick: count down (dir -1) or up (+1) since the last update */
const p3Dur=(s,now,dir,tick)=>{
  if(!s) return null; const v=String(s.state).trim(),a=s.attributes||{};
  if(a.device_class==='timestamp'||/^\d{4}-\d\d-\d\d[T ]\d/.test(v)){ const t=Date.parse(v); return isNaN(t)?null:Math.max(0,dir<0?t-now:now-t); }
  let ms; const m=/^(\d+):(\d\d)(?::(\d\d))?$/.exec(v);
  if(m) ms=(m[1]*3600+m[2]*60+(m[3]!=null?+m[3]:0))*1e3;
  else { const n=parseFloat(v); if(!isFinite(n)) return null; ms=n*({ms:1,s:1e3,sec:1e3,min:6e4,h:36e5,d:864e5}[String(a.unit_of_measurement||'min').toLowerCase()]||6e4); }
  if(tick){ const t=Date.parse(s.last_updated||s.last_changed); if(!isNaN(t)&&now>t) ms+=dir*(now-t); }
  return Math.max(0,ms); };
const p3Nm=(st,id)=>{ const f=st&&st.attributes&&st.attributes.friendly_name; return f?String(f).replace(/\s+(print(er)?\s+(status|state)|current\s+(state|status)|stato(\s+(stampa|corrente))?|status|state)$/i,'')||f:id; };

/* Printed objects, front silhouette: base y=0, top y=-70 */
const p3Gear=()=>{ const n=12,t=2*Math.PI/n,cy=-35,P=(r,a)=>`${(r*Math.cos(a)).toFixed(1)} ${(cy+r*Math.sin(a)).toFixed(1)}`,
  C=(x,y,r)=>`M${(x+r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${-2*r} 0a${r} ${r} 0 1 0 ${2*r} 0Z`; let d='';
  for(let i=0;i<n;i++){ const a=Math.PI/2+i*t; d+=(i?'L':'M')+P(28.5,a-.36*t)+'L'+P(35,a-.2*t)+'L'+P(35,a+.2*t)+'L'+P(28.5,a+.36*t); }
  d+='Z'+C(0,cy,8.5); for(let i=0;i<6;i++){ const a=i*Math.PI/3+Math.PI/6; d+=C(18*Math.cos(a),cy+18*Math.sin(a),4.2); } return d; };
const P3C_O={
  futuristic:{d:'M-13 0L-19 -16L-11 -36L-18 -54L-9 -70H9L18 -54L11 -36L19 -16L13 0Z',
    x:'<path d="M-19 -16H19M-11 -36H11M-18 -54H18M-13 0L0 -16L13 0M-19 -16L0 -36L19 -16M-11 -36L0 -54L11 -36M-18 -54L0 -70L18 -54" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width=".7"/>'},
  industrial:{d:p3Gear(),x:'<circle cx="0" cy="-35" r="13" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="1.6"/>'},
  sport:{d:'M-22 -70H22C22 -50 14 -38 4 -35V-25H11L14 -15H-14L-11 -25H-4V-35C-14 -38 -22 -50 -22 -70ZM-19 -13H19V0H-19Z',
    x:'<path d="M-21 -64C-33 -64 -32 -46 -13 -43M21 -64C33 -64 32 -46 13 -43" fill="none" stroke="url(#og)" stroke-width="3.6"/><path d="M0 -62l2.4 4.9 5.4.8-3.9 3.8.9 5.4L0 -49.6l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" fill="#fff" opacity=".4"/><path d="M-19 -6.5H19" stroke="#000" stroke-opacity=".25" stroke-width="2"/>'},
  retro:{d:'M0 -70C10 -61 15 -48 15 -32V-12H-15V-32C-15 -48 -10 -61 0 -70ZM-15 -34C-24 -28 -27 -14 -26 0L-15 -9ZM15 -34C24 -28 27 -14 26 0L15 -9ZM-7 -12H7L5 0H-5Z',
    x:'<path d="M0 -70C4 -66 7 -62 9 -57H-9C-7 -62 -4 -66 0 -70Z" fill="#2a9d8f"/><path d="M-15 -24H15" stroke="#fffaf0" stroke-width="2.4" opacity=".85"/><circle cx="0" cy="-42" r="6.5" fill="#2a9d8f" stroke="#fffaf0" stroke-width="2"/><circle cx="-2" cy="-44" r="1.8" fill="#fff" opacity=".6"/>'}
};
const p3Dc=d=>`<pattern id="ly" width="8" height="2.6" patternUnits="userSpaceOnUse"><path d="M0 2.3h8" stroke="#000" stroke-opacity=".2" stroke-width=".7"/><path d="M0 .5h8" stroke="#fff" stroke-opacity=".14" stroke-width=".5"/></pattern><clipPath id="pc"><rect id="pcr" x="-60" y="-71" width="120" height="73"/></clipPath><clipPath id="os"><path d="${d}" clip-rule="evenodd"/></clipPath>`;
/* object (clipped to the printed height) + the glowing layer being printed */
const p3Ob=(o,run,gh)=>`<g transform="translate(105 132) scale(1.115)">${gh?`<path d="${o.d}" fill="none" stroke="${gh}" stroke-opacity=".3" stroke-dasharray="2 2" fill-rule="evenodd"/>`:''}<g clip-path="url(#pc)"><path d="${o.d}" fill="url(#og)" fill-rule="evenodd"/><path d="${o.d}" fill="url(#ly)" fill-rule="evenodd"/>${o.x}</g>${run?'<g clip-path="url(#os)"><rect id="tlb" x="-40" y="-1.6" width="80" height="2.6" fill="#fff" opacity=".9"/></g>':''}</g>`;
const p3Sp=c=>[[64,72],[150,86],[138,56]].map(([x,y],i)=>`<path class="spk" d="M${x} ${y-6}l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z" fill="${c}" style="animation-delay:-${(i*.5).toFixed(1)}s"/>`).join('');
const p3Gy=(h,R)=>`<g id="gy" style="transform:translate(105px,${R.gy}px)">${h[0]}<g class="hx${R.ph==='print'?' mv':''}" style="${R.hx}">${h[1]}${R.ph==='print'?'<circle cy="0" r="1.8" fill="#fff" class="ext"/>':''}</g></g>`;
const P3C_ERR='<rect x="0" y="0" width="240" height="200" fill="#ff2a2a" opacity=".16" class="pul"/>';

/* One printer per style. R: phase, flags, gantry. Returns [svg, gauge geometry for live updates] */
const P3C_D = {
  futuristic(R,pc){
    const {ph}=R,run=ph==='print',o=P3C_O.futuristic;let u='';
    for(let i=0;i<11;i++) u+=`<rect x="214" y="${176-i*11}" width="14" height="8" rx="2"/>`;
    const hd=['<rect x="-80" y="-21" width="160" height="5" rx="2.5" fill="#0d2340" stroke="#00E5FF" stroke-opacity=".6"/>',
      `<rect x="-12" y="-28" width="24" height="20" rx="5" fill="#06122a" stroke="#00E5FF" stroke-width="1.3"/><circle cx="0" cy="-18" r="5.5" fill="none" stroke="#C77DFF" class="vg"/><path d="M-3.6 -18h7.2M0 -21.6v7.2" stroke="#C77DFF" stroke-width="1.2"${run?' class="fan"':''}/><path d="M-5 -8h10l-3 6.5h-4z" fill="${R.hot?'#FF8A3D':'#47698c'}"${R.hot?' class="hn"':''}/>`];
    return [`<svg viewBox="0 0 240 200" class="pr ${ph}"><defs>${p3Dc(o.d)}<linearGradient id="bd" x2="0" y2="1"><stop offset="0" stop-color="#10244a"/><stop offset="1" stop-color="#060c1c"/></linearGradient><linearGradient id="og" x2="0" y2="1"><stop offset="0" stop-color="#C77DFF" stop-opacity=".95"/><stop offset="1" stop-color="#00E5FF" stop-opacity=".85"/></linearGradient><radialGradient id="lg" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#cff8ff" stop-opacity=".4"/><stop offset="1" stop-color="#00E5FF" stop-opacity="0"/></radialGradient><pattern id="hg" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" fill="none" stroke="#00E5FF" stroke-opacity=".09"/></pattern><linearGradient id="tg" gradientUnits="userSpaceOnUse" x1="0" y1="186" x2="0" y2="64"><stop offset="0" stop-color="#00E5FF"/><stop offset=".55" stop-color="#C77DFF"/><stop offset="1" stop-color="#FF4D6D"/></linearGradient><clipPath id="wc"><rect x="20" y="16" width="168" height="134" rx="10"/></clipPath><clipPath id="tc"><rect id="tcr" x="200" y="186" width="40" height="0"/></clipPath></defs>
<path d="M206 40C192 46 196 8 160 7" fill="none" stroke="#C77DFF" stroke-opacity=".75" stroke-width="1.6" class="vg"/>
<rect x="8" y="6" width="192" height="186" rx="16" fill="url(#bd)" stroke="#00E5FF" stroke-width="1.5" class="ng"/>
<g clip-path="url(#wc)"><rect x="20" y="16" width="168" height="134" fill="#030814"/><rect x="20" y="16" width="168" height="134" fill="url(#hg)"/>${R.li?'<rect x="20" y="16" width="168" height="134" fill="url(#lg)"/>':''}${ph==='err'?P3C_ERR:''}
<rect x="64" y="18" width="80" height="3" rx="1.5" fill="${R.li?'#e8fbff':'#12304d'}"${R.li?' class="ng"':''}/>
<path d="M30 20v128M178 20v128M30 137h20M158 137h20" stroke="#16304f" stroke-width="4"/><path d="M30 20v128M178 20v128" stroke="#00E5FF" stroke-opacity=".35"/>
<rect x="48" y="132" width="112" height="6" rx="2" fill="#0d2340" stroke="#00E5FF" stroke-opacity=".7"/>${R.bh?'<rect x="48" y="132" width="112" height="6" rx="2" fill="#FF4D6D" opacity=".6" class="pul"/>':''}<path d="M54 135h100" stroke="#00E5FF" stroke-opacity=".6" stroke-dasharray="1 4"/>
${p3Ob(o,run,'#00E5FF')}${ph==='done'?p3Sp('#5CFFB0'):''}${p3Gy(hd,R)}
<path d="M52 16h22L42 150H20z" fill="#fff" opacity=".035"/></g>
<rect x="20" y="16" width="168" height="134" rx="10" fill="none" stroke="#00E5FF" stroke-opacity=".55" stroke-width="1.5"/>
<path d="M20 34v-8a10 10 0 0 1 10-10h8M170 16h8a10 10 0 0 1 10 10v8M188 132v8a10 10 0 0 1-10 10h-8M38 150h-8a10 10 0 0 1-10-10v-8" fill="none" stroke="#C77DFF" stroke-width="2.2" class="vg"/>
<rect x="20" y="158" width="168" height="26" rx="8" fill="#030814" stroke="#00E5FF" stroke-opacity=".35"/>
<path d="M30 165h11v4H30zM32.5 169h6l-1.5 4h-3z" fill="none" stroke="#C77DFF" stroke-width="1.4" stroke-linejoin="round" class="vg"/>
<text id="dsp" x="104" y="176" text-anchor="middle" class="dsp${ph==='done'||ph==='pause'||ph==='err'?' bl':''}"></text>
<circle cx="174" cy="171" r="3.4" fill="${pc}"${run?' class="pil"':''}/>
<g class="sp${run?' rot':''}"><circle cx="221" cy="32" r="16" fill="#06122a" stroke="#00E5FF" stroke-width="1.5" class="ng"/><circle cx="221" cy="32" r="10.5" fill="none" stroke="#C77DFF" stroke-width="6" stroke-opacity=".75"/><circle cx="221" cy="32" r="3.4" fill="#00E5FF"/><path d="M221 18v4M221 42v4M207 32h4M231 32h4" stroke="#00E5FF" stroke-opacity=".7" stroke-width="1.4"/></g>
<rect x="208" y="58" width="26" height="134" rx="13" fill="#030814" stroke="#00E5FF" stroke-opacity=".5"/>
<g fill="#0d2340">${u}</g><g fill="url(#tg)" clip-path="url(#tc)">${u}</g></svg>`,{t:'v',y:186,l:122}];
  },
  industrial(R,pc){
    const {ph}=R,run=ph==='print',busy=run||ph==='prep',o=P3C_O.industrial,
      rv=p=>p.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#c4c8ce" stroke="#2a2b2e"/>`).join('');
    let tk='';for(let y=70;y<=174;y+=8) tk+=`M209 ${y}h${(y-70)%32?3:5}`;
    const hd=['<rect x="-80" y="-23" width="160" height="8" fill="#7b7f86" stroke="#1a1a1a" stroke-width="1.2"/><path d="M-80 -19h160" stroke="#4a4d52" stroke-width="1.5"/>',
      `<rect x="-14" y="-31" width="28" height="23" rx="2" fill="#55595f" stroke="#1a1a1a" stroke-width="1.5"/><path d="M-10 -27h20M-10 -23h20M-10 -19h20M-10 -15h20" stroke="url(#bs)" stroke-width="2"/><circle cx="-10.5" cy="-11" r="1.3" fill="#c4c8ce"/><circle cx="10.5" cy="-11" r="1.3" fill="#c4c8ce"/><path d="M-5 -8h10l-3 6.5h-4z" fill="${R.hot?'#ff6a2a':'url(#bs)'}" stroke="#1a1a1a" stroke-width=".8"${R.hot?' class="hn"':''}/>`];
    return [`<svg viewBox="0 0 240 200" class="pr ${ph}"><defs>${p3Dc(o.d)}<linearGradient id="bd" x2="1"><stop offset="0" stop-color="#55595f"/><stop offset=".5" stop-color="#7b7f86"/><stop offset="1" stop-color="#45484d"/></linearGradient><pattern id="br" width="6" height="3" patternUnits="userSpaceOnUse"><path d="M0 1h6" stroke="#fff" stroke-opacity=".07"/></pattern><linearGradient id="bs" x2="0" y2="1"><stop offset="0" stop-color="#f0d27a"/><stop offset="1" stop-color="#a87a22"/></linearGradient><pattern id="hp" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="10" fill="#E0A800"/><rect x="5" width="5" height="10" fill="#111"/></pattern><linearGradient id="og" x2="0" y2="1"><stop offset="0" stop-color="#f6c235"/><stop offset="1" stop-color="#c98a00"/></linearGradient><radialGradient id="lg" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff1c4" stop-opacity=".42"/><stop offset="1" stop-color="#fff1c4" stop-opacity="0"/></radialGradient><clipPath id="wc"><rect x="20" y="16" width="168" height="134" rx="3"/></clipPath><clipPath id="tc"><rect id="tcr" x="200" y="176" width="40" height="0"/></clipPath></defs>
<path d="M207 38C192 44 194 8 160 7" fill="none" stroke="#E0A800" stroke-width="1.8"/>
<rect x="8" y="6" width="192" height="186" rx="5" fill="url(#bd)" stroke="#1c1d20" stroke-width="2.5"/><rect x="8" y="6" width="192" height="186" rx="5" fill="url(#br)"/>${rv([[14,12],[194,12],[14,186],[194,186]])}
<g clip-path="url(#wc)"><rect x="20" y="16" width="168" height="134" fill="#0b0b0c"/>${R.li?'<rect x="20" y="16" width="168" height="134" fill="url(#lg)"/>':''}${ph==='err'?P3C_ERR:''}
<rect x="72" y="17" width="64" height="6" rx="1" fill="${R.li?'#ffe08a':'#2e2f33'}" stroke="#111"${R.li?' class="lmp"':''}/><path d="M80 17v6M88 17v6M96 17v6M104 17v6M112 17v6M120 17v6M128 17v6" stroke="#111" stroke-width="1.2"/>
<path d="M30 18v132M178 18v132" stroke="#8d9299" stroke-width="5"/><path d="M30 18v132M178 18v132" stroke="#4a4d52" stroke-width="5" stroke-dasharray="1.2 2"/>
<rect x="27" y="133" width="22" height="7" fill="url(#bs)" stroke="#1a1a1a"/><rect x="159" y="133" width="22" height="7" fill="url(#bs)" stroke="#1a1a1a"/>
<rect x="46" y="132" width="116" height="8" rx="1" fill="#6b7078" stroke="#1a1a1a" stroke-width="1.2"/>${R.bh?'<rect x="46" y="132" width="116" height="5" fill="#ff3b1a" opacity=".55" class="pul"/>':''}<rect x="46" y="137" width="116" height="3" fill="${busy?'url(#hp)':'#3a3c40'}"/>
${p3Ob(o,run)}${ph==='done'?p3Sp('#9BD35A'):''}${p3Gy(hd,R)}</g>
<rect x="20" y="16" width="168" height="134" rx="3" fill="none" stroke="#1a1a1a" stroke-width="5"/>${rv([[24,20],[184,20],[24,146],[184,146]])}
<rect x="18" y="156" width="172" height="28" rx="2" fill="#26282c" stroke="#111" stroke-width="2"/>
<rect x="27" y="162" width="17" height="16" rx="2" fill="#141414" stroke="#3d3d3d"/><path d="M35.5 172l${ph==='off'?'-5':'5'} -7" stroke="url(#bs)" stroke-width="3.2" stroke-linecap="round"/><circle cx="35.5" cy="172" r="2.4" fill="#2b2b2b" stroke="#000"/>
<rect x="56" y="161" width="96" height="18" rx="1.5" fill="#0d0805" stroke="#000" stroke-width="1.5"/>
<text id="dsp" x="104" y="174.5" text-anchor="middle" class="dsp${ph==='done'||ph==='pause'||ph==='err'?' bl':''}"></text>
<circle cx="171" cy="170" r="6" fill="${ph==='off'?'#4a1410':pc}" stroke="url(#bs)" stroke-width="1.8"${run?' class="pil"':''}/><circle cx="169" cy="168" r="1.6" fill="#fff" opacity=".45"/>
<rect x="14" y="186" width="180" height="4" fill="${busy?'url(#hp)':'#2a2b2e'}"/>
<g class="sp${run?' rot':''}"><circle cx="221" cy="32" r="16" fill="#3a3c40" stroke="#1a1a1a" stroke-width="2"/><circle cx="221" cy="32" r="12" fill="#d69e00"/><circle cx="221" cy="32" r="9.5" fill="none" stroke="#9a6f00" stroke-dasharray="1 2" stroke-width="5" opacity=".6"/><circle cx="221" cy="32" r="5" fill="url(#bs)" stroke="#1a1a1a"/><path d="M221 27v10M216 32h10" stroke="#1a1a1a" stroke-width="1.2"/></g>
<rect x="207" y="56" width="28" height="136" rx="4" fill="url(#bs)" stroke="#1a1a1a" stroke-width="1.5"/><path d="${tk}" stroke="#4a3608"/>
<rect x="215" y="62" width="12" height="114" rx="6" fill="#efe8d4" stroke="#5a4a1e"/><rect x="217.5" y="64" width="7" height="116" rx="3.5" fill="#c0161c" clip-path="url(#tc)"/>
<circle cx="221" cy="182" r="7.5" fill="${ph==='off'?'#5a1c1c':'#c0161c'}" stroke="#1a1a1a" stroke-width="1.5"/><circle cx="218.5" cy="179.5" r="2" fill="#fff" opacity=".35"/></svg>`,{t:'v',y:176,l:110}];
  },
  sport(R,pc){
    const {ph}=R,run=ph==='print',o=P3C_O.sport;let u='';
    for(let i=0;i<11;i++){ const y=176-i*11; u+=`<path d="M${(216-(y-60)*4/120).toFixed(1)} ${y}h13l-2 8h-13z"/>`; }
    const hd=['<path d="M-80 -21h160l-1.5 5h-160z" fill="#1a1a1a" stroke="#FF2A2A" stroke-opacity=".6"/>',
      `<path d="M-13 -30H15L11 -8H-17Z" fill="url(#rg)" stroke="#000" stroke-opacity=".4"/><path d="M-3 -30h5l-4 22h-5z" fill="#fff" opacity=".85"/><path d="M-5 -8h9l-3 6.5h-4z" fill="${R.hot?'#FFB000':'#555'}"${R.hot?' class="hn"':''}/>`];
    return [`<svg viewBox="0 0 240 200" class="pr ${ph}"><defs>${p3Dc(o.d)}<pattern id="cf" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#121212"/><path d="M0 0h3v3H0zM3 3h3v3H3z" fill="#212121"/></pattern><linearGradient id="gs" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="rg" x2="1"><stop offset="0" stop-color="#FF2A2A"/><stop offset="1" stop-color="#FF6A00"/></linearGradient><linearGradient id="og" x2="0" y2="1"><stop offset="0" stop-color="#FFC93C"/><stop offset="1" stop-color="#FF6A00"/></linearGradient><radialGradient id="lg" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="tg" gradientUnits="userSpaceOnUse" x1="0" y1="186" x2="0" y2="64"><stop offset="0" stop-color="#FFB000"/><stop offset=".5" stop-color="#FF6A00"/><stop offset="1" stop-color="#FF2A2A"/></linearGradient><clipPath id="wc"><path d="M36 16H190L174 150H20Z"/></clipPath><clipPath id="tc"><rect id="tcr" x="200" y="186" width="40" height="0"/></clipPath></defs>
<path d="M206 40C192 46 196 8 160 7" fill="none" stroke="#FF6A00" stroke-width="1.8"/>
<rect x="8" y="6" width="192" height="186" rx="12" fill="url(#cf)" stroke="#FF2A2A" stroke-opacity=".75" stroke-width="1.5"/><rect x="8" y="6" width="192" height="186" rx="12" fill="url(#gs)"/>
<g clip-path="url(#wc)"><rect x="18" y="14" width="174" height="138" fill="#060606"/>${R.li?'<rect x="18" y="14" width="174" height="138" fill="url(#lg)"/>':''}${ph==='err'?P3C_ERR:''}
<path d="M72 17h64l-1 3H71z" fill="${R.li?'#fff':'#2a2a2a'}"${R.li?' class="lmp"':''}/>
<path d="M42 18v132M168 18v132M42 137h9M159 137h9" stroke="#2a2a2a" stroke-width="4"/><path d="M42 18v132M168 18v132" stroke="#FF2A2A" stroke-opacity=".5"/>
<path d="M52 132h108l-2 7H50z" fill="#1a1a1a" stroke="#333"/>${R.bh?'<path d="M52 132h108l-1 4H51z" fill="#FF2A2A" opacity=".6" class="pul"/>':''}<path d="M55 136.5h60" stroke="#FF2A2A" stroke-width="1.6"/><path d="M120 136.5h36" stroke="#FF6A00" stroke-width="1.6"/>
${p3Ob(o,run)}${ph==='done'?p3Sp('#FFB000'):''}${p3Gy(hd,R)}
<path d="M58 16h20L46 150H26z" fill="#fff" opacity=".04"/></g>
<path d="M36 16H190L174 150H20Z" fill="none" stroke="url(#rg)" stroke-width="2"/>
<path d="M28 158H192L186 184H22Z" fill="#0a0a0a" stroke="#333"/>
<g fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${[0,1,2].map(i=>`<path d="M${33+i*7} 165l5 6-5 6" stroke="${i?'#FF6A00':'#FF2A2A'}"${run?` class="chg" style="animation-delay:${(i*.2).toFixed(1)}s"`:''}/>`).join('')}</g>
<text id="dsp" x="110" y="176" text-anchor="middle" class="dsp${ph==='done'||ph==='pause'||ph==='err'?' bl':''}"></text>
<path d="M162 166h20l-2 8h-20z" fill="${pc}"${run?' class="pil"':''}/>
<path d="M22 186h100l-1 3H21z" fill="#FF2A2A"/><path d="M127 186h58l-1 3h-58z" fill="#FF6A00"/>
<g class="sp${run?' rot':''}"><circle cx="221" cy="32" r="16" fill="url(#cf)" stroke="#FF2A2A" stroke-width="1.5"/><circle cx="221" cy="32" r="10.5" fill="none" stroke="#FF6A00" stroke-width="5.5"/><circle cx="221" cy="32" r="4" fill="#ddd"/><path d="M219 18l-1 5M223 46l1-5M207 34l5-1M235 30l-5 1" stroke="#FF2A2A" stroke-width="1.6"/></g>
<path d="M213 56h22l-5 136h-22z" fill="#0a0a0a" stroke="#333"/>
<g fill="#262626">${u}</g><g fill="url(#tg)" clip-path="url(#tc)">${u}</g></svg>`,{t:'v',y:186,l:122}];
  },
  retro(R,pc){
    const {ph}=R,run=ph==='print',o=P3C_O.retro,
      kn=(x,g,a)=>`<circle cx="${x}" cy="172" r="11.5" fill="url(#${g})" stroke="#2b1a10" stroke-width=".8"/><path d="M${x} 172v-9" stroke="#f3e9d2" stroke-width="2.2" stroke-linecap="round" transform="rotate(${a} ${x} 172)"/><circle cx="${x}" cy="172" r="3.6" fill="url(#cr)"/>`,
      dl=(x,y,r,f,n)=>`<circle cx="${x}" cy="${y}" r="${r+2.6}" fill="url(#cr)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fffaf0"/><path d="${p3Arc(x,y,r-2.4)}" fill="none" stroke="#eadfc6" stroke-width="3.2"/><path id="${f}" d="${p3Arc(x,y,r-2.4)}" fill="none" stroke="url(#ga)" stroke-width="3.2" pathLength="100" stroke-dasharray="0 100"/><path d="${p3Tk(x,y,r-5.2,r-4,9,-120,30)}" stroke="#3d2b1f" stroke-width=".8"/><g transform="translate(${x} ${y})"><path id="${n}" d="M0 2v-${r-4}" stroke="#e76f51" stroke-width="1.6" stroke-linecap="round"/></g><circle cx="${x}" cy="${y}" r="2.2" fill="#3d2b1f"/>`,
      busy=run||ph==='prep'||ph==='pause';
    const hd=['<rect x="-80" y="-21" width="160" height="5" rx="2.5" fill="url(#cr)" stroke="#8e939b" stroke-width=".6"/>',
      `<rect x="-13" y="-30" width="26" height="22" rx="10" fill="url(#btv)" stroke="#1b6b61"/><rect x="-13" y="-21" width="26" height="3" fill="url(#cr)"/><circle cx="-6" cy="-26" r="1.6" fill="#fff" opacity=".55"/><path d="M-4.5 -8h9l-2.5 6.5h-4z" fill="${R.hot?'#e76f51':'#c9ccd1'}" stroke="#8e939b" stroke-width=".6"${R.hot?' class="hn"':''}/>`];
    return [`<svg viewBox="0 0 240 200" class="pr ${ph}"><defs>${p3Dc(o.d)}<linearGradient id="en" x2="0" y2="1"><stop offset="0" stop-color="#fdf7e8"/><stop offset="1" stop-color="#e2d2ae"/></linearGradient><linearGradient id="cr" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".45" stop-color="#c9ccd1"/><stop offset=".55" stop-color="#9ea3ab"/><stop offset="1" stop-color="#e9ebee"/></linearGradient><linearGradient id="ch" x2="1"><stop offset="0" stop-color="#9ea3ab"/><stop offset=".4" stop-color="#fbfcfd"/><stop offset="1" stop-color="#8e939b"/></linearGradient><radialGradient id="bk" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8a5a3a"/><stop offset="1" stop-color="#2b1a10"/></radialGradient><radialGradient id="bt" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#6fd0c3"/><stop offset="1" stop-color="#1b6b61"/></radialGradient><linearGradient id="btv" x2="0" y2="1"><stop offset="0" stop-color="#5cc4b6"/><stop offset="1" stop-color="#1f7a6f"/></linearGradient><linearGradient id="ga" x2="1"><stop offset="0" stop-color="#2a9d8f"/><stop offset=".55" stop-color="#e9c46a"/><stop offset="1" stop-color="#e76f51"/></linearGradient><linearGradient id="og" x2="0" y2="1"><stop offset="0" stop-color="#ef8a6e"/><stop offset="1" stop-color="#d0522f"/></linearGradient><radialGradient id="lg" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffe9c2" stop-opacity=".45"/><stop offset="1" stop-color="#ffe9c2" stop-opacity="0"/></radialGradient><clipPath id="wc"><rect x="22" y="16" width="164" height="130" rx="24"/></clipPath></defs>
<path d="M206 40C192 46 196 8 160 7" fill="none" stroke="#e76f51" stroke-width="1.8"/>
<rect x="26" y="186" width="18" height="9" rx="3" fill="#3d2b1f"/><rect x="164" y="186" width="18" height="9" rx="3" fill="#3d2b1f"/>
<rect x="8" y="6" width="192" height="184" rx="22" fill="url(#en)" stroke="#cdb98e" stroke-width="1.5"/><path d="M30 10.5h148" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/>
<g clip-path="url(#wc)"><rect x="22" y="16" width="164" height="130" fill="#2a1d14"/>${R.li?'<rect x="22" y="16" width="164" height="130" fill="url(#lg)"/>':''}${ph==='err'?P3C_ERR:''}
<rect x="80" y="19" width="48" height="4" rx="2" fill="${R.li?'#fff3d6':'#5a4636'}"${R.li?' class="lmp"':''}/>
<path d="M34 18v128M174 18v128" stroke="url(#ch)" stroke-width="4"/><rect x="34" y="134" width="13" height="4" fill="#2a9d8f"/><rect x="161" y="134" width="13" height="4" fill="#2a9d8f"/>
<rect x="46" y="132" width="116" height="7" rx="3.5" fill="url(#cr)" stroke="#8e939b" stroke-width=".8"/>${R.bh?'<rect x="46" y="132" width="116" height="4" rx="2" fill="#e76f51" opacity=".55" class="pul"/>':''}
${p3Ob(o,run)}${ph==='done'?p3Sp('#e9c46a'):''}${p3Gy(hd,R)}
<path d="M60 16h18L48 146H30z" fill="#fff" opacity=".05"/></g>
<rect x="22" y="16" width="164" height="130" rx="24" fill="none" stroke="url(#cr)" stroke-width="5"/>
<rect x="8" y="150" width="192" height="5" fill="url(#cr)"/>
${kn(40,'bk',ph==='off'?-130:40)}
<circle cx="72" cy="172" r="4.6" fill="url(#cr)"/><circle cx="72" cy="172" r="3.2" fill="${ph==='off'?'#b9a88c':pc}"${run?' class="pil"':''}/>
${dl(104,172,13.5,'pf','pn')}
<circle cx="136" cy="172" r="4.6" fill="url(#cr)"/><circle cx="136" cy="172" r="3.2" fill="${R.li?'#e9c46a':'#b9a88c'}"/>
${kn(168,'bt',busy?80:ph==='off'?-130:-30)}
<g class="sp${run?' rot':''}"><circle cx="221" cy="32" r="16" fill="#fffaf0" stroke="url(#cr)" stroke-width="3"/><circle cx="221" cy="32" r="11" fill="#e76f51"/><circle cx="221" cy="32" r="8.5" fill="none" stroke="#c4553a" stroke-dasharray="1 2" stroke-width="5"/><circle cx="221" cy="32" r="4" fill="url(#cr)"/></g>
<path d="M200 104h8" stroke="url(#cr)" stroke-width="4"/>${dl(221,104,13.5,'tf','tn')}
<text x="221" y="125" text-anchor="middle" style="font:9px Righteous,'Trebuchet MS',sans-serif;fill:#8a7560">°C</text></svg>`,{t:'d'}];
  }
};

const P3C_IC={pa:'<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/>',pl:'<path d="M8 5v14l11-7z" fill="currentColor"/>',
  st:'<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',
  li:'<path d="M9.5 18h5M10.5 21h3M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  pw:'<path d="M12 3v8M6.6 6.6a7.5 7.5 0 1 0 10.8 0" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  lk:'<path d="M7.5 11V8a4.5 4.5 0 0 1 9 0v3M5.5 11h13v10h-13z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>'};

class Printer3dCard extends HTMLElement {
  static getStubConfig(h){ const s=(h&&h.states)||{},e=Object.keys(s).find(k=>/^sensor\..*(print_status|printer_state|print_state|current_state)$/.test(k)); return e?{entity:e}:{demo:true}; }
  setConfig(c){
    if(!c||typeof c!=='object') throw new Error('Invalid configuration');
    if(!c.entity&&!c.demo) throw new Error('entity is required: the printer status sensor (e.g. sensor.my_printer_print_status), or set demo: true');
    const n=parseFloat(c.hot_above);
    this.c=Object.assign({style:'futuristic',lang:'it'},c,{demo:!!c.demo,hot_above:isFinite(n)?n:50});
    if(!this.shadowRoot){ this.attachShadow({mode:'open'}); this.shadowRoot.addEventListener('click',e=>this._click(e));
      this.shadowRoot.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('.art')){ e.preventDefault(); this._click(e); } }); }
    this._k=null; this._ad=0; this._td=null; this._tf=0; this._d0=null; this._dl=1; this._ds='on';
    if(this._h) this.hass=this._h;
  }
  getCardSize(){ return 6; }
  getGridOptions(){ return {columns:12,rows:'auto'}; }
  connectedCallback(){ this._go(); }
  disconnectedCallback(){ clearInterval(this._iv); clearTimeout(this._at); this._iv=this._at=null; this._arm=0; }
  _go(){ if(!this._iv&&this.isConnected&&this._h) this._iv=setInterval(()=>this._render(),1000); }
  set hass(h){
    this._h=h; const c=this.c; if(!c||!h) return;
    if(!c.demo&&!this._ad){ this._ad=1; this._auto(); }
    this._render(); this._go();
    if(c.energy&&!c.demo&&Date.now()-this._tf>3e5){ this._tf=Date.now(); this._today(); }
  }

  /* Fill the keys not given from the status sensor's siblings (same prefix), as most integrations name them */
  _auto(){
    const c=this.c,h=this._h; if(c.auto===false||!c.entity||!h.states) return;
    const pf=(c.entity.split('.')[1]||'').replace(/_(print_status|printer_state|print_state|current_state|current_status|printer_status|status|state)$/,'');
    const f=(k,dm,sf)=>{ if(c[k]) return; for(const s of sf) for(const d of dm){ const id=d+'.'+pf+s; if(id!==c.entity&&h.states[id]){ c[k]=id; return; } } },S=['sensor'],SN=['sensor','number'];
    f('progress',S,['_progress','_print_progress','_percent_complete','_job_percentage','_progress_percentage']);
    f('nozzle',S,['_nozzle_temperature','_extruder_temperature','_hotend_temperature','_actual_tool0_temp','_nozzle_temp','_tool0_temperature']);
    f('nozzle_target',SN,['_target_nozzle_temperature','_target_nozzle_temp','_nozzle_target_temperature','_extruder_target','_target_tool0_temp','_extruder_target_temperature']);
    f('bed',S,['_bed_temperature','_heatbed_temperature','_actual_bed_temp','_heater_bed_temperature','_bed_temp']);
    f('bed_target',SN,['_target_bed_temperature','_target_bed_temp','_bed_target_temperature','_bed_target','_heater_bed_target','_target_heatbed_temperature']);
    f('chamber',S,['_chamber_temperature','_box_temp','_enclosure_temperature','_chamber_temp']);
    f('remaining',S,['_remaining_print_time','_remaining_time','_print_time_left','_time_remaining','_print_eta','_estimated_finish_time','_print_finish','_end_time']);
    f('elapsed',S,['_current_print_time','_print_duration','_print_time','_elapsed_time']);
    f('layer',S,['_current_layer']); f('total_layers',S,['_total_layers','_total_layer_count','_total_layer']);
    f('error',S,['_error_status_reason','_print_error','_error']);
    f('light',['light','switch'],['_chamber_light','_light','_led','_chamber_led']);
    f('pause',['button'],['_pause_print','_pause_printing','_pause_job','_pause']);
    f('resume',['button'],['_resume_print','_resume_printing','_resume_job','_resume']);
    f('stop',['button'],['_stop_print','_stop_printing','_stop_job','_cancel_print','_cancel_job','_stop']);
  }

  /* ---- readings: one snapshot per tick ---- */
  _num(id){ const s=id&&this._h.states[id],v=s?parseFloat(s.state):NaN; return isFinite(v)?v:null; }
  _u(id){ const s=id&&this._h.states[id]; return s&&s.attributes?s.attributes.unit_of_measurement:''; }
  _pr(){ const p=this.c.price; if(p==null||p==='') return this.c.demo?.27:null; const n=Number(p); return isNaN(n)?this._num(p):n; }
  _read(now){
    const c=this.c,h=this._h; if(c.demo) return this._demo(now);
    const S=id=>id&&h.states[id]||null,N=id=>this._num(id),st=S(c.entity),sw=S(c.switch),raw=st?String(st.state):'';
    let ph=p3Ph(raw),un=0;
    if(sw&&sw.state==='off') ph='off'; else if(ph==='na'){ ph='off'; un=1; }
    const run=ph==='print',lay=N(c.layer),tot=N(c.total_layers),L=S(c.light),lc=st?Date.parse(st.last_changed):NaN;
    let p=N(c.progress); if(p==null&&lay!=null&&tot>0&&ph!=='idle') p=lay/tot*100; if(ph==='done') p=100;
    if(p!=null) p=Math.max(0,Math.min(100,p));
    let er=null; if(ph==='err'){ const e=S(c.error),v=e?String(e.state):''; er=v&&!/^(unknown|unavailable|none|ok|0|normal|no.?error)$/i.test(v)?v:/^error$/i.test(raw)?null:raw; }
    let w=N(c.power); if(w!=null&&this._u(c.power)==='kW') w*=1e3;
    return {ph,un,det:ph==='prep'?p3Det(raw.toLowerCase()):null,p,noz:N(c.nozzle),nt:N(c.nozzle_target),bed:N(c.bed),bt:N(c.bed_target),ch:N(c.chamber),lay,tot,
      rem:p3Dur(S(c.remaining),now,-1,run),el:p3Dur(S(c.elapsed),now,1,run),li:L&&(L.state==='on'||L.state==='off')?+(L.state==='on'):null,
      sw:sw?sw.state:null,w,since:isFinite(lc)?lc:null,er,td:this._td};
  }
  /* demo loop for videos, 48 s: ready 5 s -> homing and heating 8 s -> printing 26 s (a 96-minute job) -> done 9 s */
  _demo(now){
    if(this._d0==null) this._d0=now; const t=(now-this._d0)%48000/1e3,J=96*6e4;
    let ph='idle',p=null,noz=24,bed=22,det=null,w=6,rem=null,el=null,lay=null,since=null;
    if(t>=5&&t<13){ const f=(t-5)/8; ph='prep'; noz=24+196*Math.min(1,f*1.15); bed=22+38*Math.min(1,f*1.3); det=f<.25?'dHome':'dHeat'; w=320; p=0; }
    else if(t>=13&&t<39){ const f=(t-13)/26; ph='print'; p=f*100; noz=220; bed=60; w=138+Math.round(t*7)%17; rem=J*(1-f); el=J*f; lay=Math.max(1,Math.round(f*186)); }
    else if(t>=39){ const f=(t-39)/9; ph='done'; p=100; noz=220-150*f; bed=60-25*f; w=9; el=J; lay=186; since=now-(t-39)*1e3; }
    if(this._ds==='off'){ ph='off'; p=null; w=0; }
    const k=t<13?0:t<39?(t-13)/26:1;
    return {ph,un:0,det,p,noz:ph==='off'?null:noz,nt:ph==='prep'||ph==='print'?220:null,bed:ph==='off'?null:bed,bt:ph==='prep'||ph==='print'?60:null,ch:ph==='off'?null:27+Math.round(k*6),
      lay,tot:ph==='off'?null:186,rem,el,li:ph==='off'?null:this._dl,sw:this._ds,w,since,er:null,td:.38+k*.17};
  }
  async _today(){
    let v=null;
    try{ const r=await this._h.callWS({type:'recorder/statistic_during_period',statistic_id:this.c.energy,calendar:{period:'day'},types:['change']});
      if(r&&r.change!=null&&isFinite(r.change)) v=Number(r.change)/(this._u(this.c.energy)==='Wh'?1e3:1); }catch(e){}
    this._td=v; this._k=null; this._render();
  }

  /* ---- actions (all double tap) ---- */
  _click(e){
    const b=e.target.closest('.bt'); if(b){ e.stopPropagation(); this._press(b.dataset.k); return; }
    const c=this.c; if(e.target.closest('.art,.nm')&&c.entity&&!c.demo){ const ev=new Event('hass-more-info',{bubbles:true,composed:true}); ev.detail={entityId:c.entity}; this.dispatchEvent(ev); }
  }
  _press(k){
    const b=(this._B||[]).find(x=>x.k===k); if(!b||b.dis) return;
    clearTimeout(this._at);
    if(this._arm!==k){ this._arm=k; this._at=setTimeout(()=>{ this._arm=0; this._render(); },3000); }
    else { this._arm=0; this._act(k); }
    this._render();
  }
  _act(k){
    const c=this.c,h=this._h;
    if(c.demo){ if(k==='light') this._dl=this._dl?0:1; if(k==='sw') this._ds=this._ds==='on'?'off':'on'; return; }
    const id=k==='sw'?c.switch:c[k]; if(!id||!h) return; const d=id.split('.')[0];
    if(k==='light'||k==='sw'){ const on=(h.states[id]||{}).state==='on'; h.callService(['light','switch','input_boolean','fan'].includes(d)?d:'homeassistant',on?'turn_off':'turn_on',{entity_id:id}); }
    else if(d==='button'||d==='input_button') h.callService(d,'press',{entity_id:id});
    else h.callService(d==='script'||d==='scene'?d:'homeassistant','turn_on',{entity_id:id});
  }
  _mkB(R,T){
    const c=this.c,d=c.demo,B=[],act=R.ph==='print'||R.ph==='prep',busy=act||R.ph==='pause';
    if((c.pause||d)&&act) B.push({k:'pause',i:'pa',l:T.bPause});
    if(c.resume&&R.ph==='pause') B.push({k:'resume',i:'pl',l:T.bRes});
    if((c.stop||d)&&busy) B.push({k:'stop',i:'st',l:T.bStop,r:1});
    if((c.light||d)&&R.li!=null) B.push({k:'light',i:'li',l:T.bLight,on:R.li===1});
    if((c.switch||d)&&R.sw!=null){ const on=R.sw==='on',lk=on&&busy; B.push({k:'sw',i:lk?'lk':'pw',l:lk?T.plug:on?T.bOff:T.bOn,on,dis:!(on||R.sw==='off')||lk}); }
    return B;
  }

  /* ---- view ---- */
  _render(){
    const h=this._h,c=this.c; if(!h||!c) return;
    const now=Date.now(),T=this.T=P3C_T[c.lang]||P3C_T.it,R=this._R=this._read(now),st=c.entity&&h.states[c.entity];
    R.hot=R.noz!=null&&R.noz>=c.hot_above; R.bh=R.bed!=null&&R.bed>=40;
    const name=c.name||(c.demo?T.demo:p3Nm(st,c.entity)),B=this._B=this._mkB(R,T),td=(c.energy||c.demo)&&R.td!=null;
    const k=[c.style,c.lang,name,R.ph,R.un,R.det,R.hot,R.bh,R.li,R.sw,this._arm,B.map(b=>b.k+(b.on?1:0)+(b.dis?1:0)).join(),td].join('|');
    if(k!==this._k){ this._k=k; this._paint(R,name,B,td); }
    this._live(R,now);
  }
  _pos(R){ /* gantry height follows the layer being printed; parked on top otherwise */
    const lo=R.ph==='print'||R.ph==='pause'||R.ph==='err'||R.ph==='stop',f=lo&&R.p!=null?R.p/100:R.ph==='done'?1:0;
    return {f,gy:lo?+(132-78*f-1).toFixed(1):54,hx:R.ph==='print'?'':R.ph==='prep'?'transform:translateX(0px)':lo?'transform:translateX(6px)':'transform:translateX(-44px)'};
  }
  _paint(R,name,B,td){
    const c=this.c,T=this.T,st=P3C_S[c.style]?c.style:'futuristic',S=P3C_S[st],ph=R.ph,A=ph==='print'||ph==='prep',RT=st==='retro';
    Object.assign(R,this._pos(R));
    const [svg,g]=P3C_D[st](R,S.pc[ph]); this._g=g;
    const sh=RT?`0 10px 24px #3d2b1f45,0 2px 5px #3d2b1f26,inset 0 1px 0 #fff${A?`,0 0 0 1px ${S.hot}66`:''}`:`0 0 ${A?24:14}px ${A?S.pc[ph]+'66':S.acc+'2a'}`;
    const tl=this._tl=[];
    if(c.nozzle||c.demo) tl.push(['noz',T.noz]); if(c.bed||c.demo) tl.push(['bed',T.bed]);
    if((c.layer&&c.total_layers)||c.demo) tl.push(['lay',T.lay]); else if(c.chamber) tl.push(['cha',T.cham]);
    if(td||c.power) tl.push(['en',td?T.today:T.pw]);
    const arm=this._arm,hasArm=B.some(b=>b.k===arm);
    const _cm=[...this.shadowRoot.children].filter(n=>n.localName==='card-mod');this.shadowRoot.innerHTML=`<style>
:host{display:block}
ha-card{display:block;position:relative;overflow:hidden;padding:14px 14px ${st==='sport'?24:st==='industrial'?18:16}px;color:${S.txt};font-family:${S.font};background:${S.bg};border:${S.border};border-radius:${S.radius};box-shadow:${sh};container-type:inline-size;--pc:${S.pc[ph]}}
ha-card::before{content:'';position:absolute;inset:0;${S.deco};pointer-events:none}
${st==='futuristic'?'ha-card::after{content:"";position:absolute;left:0;right:0;height:40%;top:-40%;background:linear-gradient(180deg,transparent,#00E5FF12,transparent);animation:p3scan 5s linear infinite;pointer-events:none}':''}
.hz{${st==='industrial'&&A?'position:absolute;left:0;right:0;bottom:0;height:7px;background:repeating-linear-gradient(-45deg,#E0A800 0 10px,#111 10px 20px);background-size:28px 7px;animation:p3hz 1s linear infinite':'display:none'}}
.row{display:flex;gap:14px;align-items:center;position:relative;z-index:1}
.art{flex:0 0 45%;max-width:300px;cursor:pointer;-webkit-tap-highlight-color:transparent;outline:none;border-radius:12px}
.art:focus-visible{box-shadow:0 0 0 2px var(--pc)}
.art svg{width:100%;height:auto;display:block}
.info{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}
.top{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:21px}
.nm{font-size:12px;letter-spacing:2px;text-transform:uppercase;opacity:.8;font-weight:700;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hp{flex:none;display:flex;align-items:center;gap:5px;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:3px 8px;border-radius:999px;border:1px solid;color:${S.hot};background:${S.hot}1c}
.hp svg{filter:drop-shadow(0 0 4px ${S.hot})}
.ht{animation:p3b 1s ease-in-out infinite}
.phw{display:flex;align-items:baseline;gap:4px 10px;flex-wrap:wrap;min-width:0}
.ph{font-size:${st==='sport'?23:18}px;line-height:1.1;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--pc);white-space:nowrap;${A||ph==='done'||ph==='err'?S.ph:''}}
.ph.dn{animation:p3pop 1.4s ease-in-out infinite;transform-origin:0 50%}
.ph.er{animation:p3b 1.1s ease-in-out infinite}
.sub{font-size:11px;letter-spacing:1px;text-transform:uppercase;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;max-width:100%}
.tmw{display:flex;align-items:center;gap:6px 12px;flex-wrap:wrap}
.tm{font:${st==='industrial'?700:900} 36px/1 ${S.num};${S.tm};font-variant-numeric:tabular-nums;white-space:nowrap}
.off .tm{opacity:.4}
.tc{display:flex;flex-direction:column;font-size:11px;letter-spacing:1px;text-transform:uppercase;opacity:.8;line-height:1.4;min-width:0;font-variant-numeric:tabular-nums}
.tc span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pb{position:relative;overflow:hidden;${S.pb}}
.pb i{position:absolute;left:0;top:0;bottom:0;width:0;transition:width 1s linear;${S.pbf}}
.tiles{display:grid;grid-template-columns:repeat(${tl.length===4?2:Math.max(1,tl.length)},minmax(0,1fr));gap:6px}
.tl{padding:6px 8px;min-width:0;${S.tile}}
.tl>*{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis${st==='sport'?';transform:skewX(8deg)':''}}
.tl em{font-style:normal;font-size:9.5px;letter-spacing:1px;text-transform:uppercase;opacity:.7}
.tl b{font:700 16px/1.3 ${S.num};${S.val}}
.tl b i{font-size:10px;font-style:normal;margin-left:3px;opacity:.75}
.tl small{font-size:10.5px;opacity:.75;min-height:13px}
.bts{display:flex;gap:8px;margin-top:12px;position:relative;z-index:1}
.bt{all:unset;box-sizing:border-box;flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:7px;padding:9px 6px;cursor:pointer;font:700 12.5px ${S.font};letter-spacing:1.2px;text-transform:uppercase;text-align:center;${S.btn}}
.bt span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bt svg{flex:none}
.bt.on{${S.bon}}
.bt.rd{${S.bred}}
.bt:active{filter:brightness(1.25)}
.bt.arm{flex:4 1 0;animation:p3b .8s ease-in-out infinite}
.bts.ar .bt:not(.arm) span{display:none}
.bt.dis{opacity:.45;cursor:default}
.pr.off{filter:${RT?'saturate(.4) brightness(.86)':'brightness(.6) saturate(.45)'}}
.ng{filter:drop-shadow(0 0 3px #00E5FF)}
.vg{filter:drop-shadow(0 0 2px #C77DFF)}
.off .ng,.off .vg{filter:none}
.dsp{${S.dsp};letter-spacing:1px}
#gy{transition:transform 1s linear}
#pcr,#tlb{transition:transform 1s linear}
.mv{animation:p3x 2.2s ease-in-out infinite alternate}
.fan,.rot{transform-box:fill-box;transform-origin:center;animation:p3r .5s linear infinite}
.rot{animation-duration:6s}
.hn{filter:drop-shadow(0 0 3px #FF6A2A)}
.ext{filter:drop-shadow(0 0 3px #fff);animation:p3b .45s ease-in-out infinite}
.lmp{filter:drop-shadow(0 0 4px #ffe08a)}
.pul{animation:p3p 1.6s ease-in-out infinite}
.pil,.bl{animation:p3b 1.1s ease-in-out infinite}
.spk{transform-box:fill-box;transform-origin:center;animation:p3k 1.5s ease-in-out infinite}
.chg{animation:p3b .9s ease-in-out infinite}
@keyframes p3x{from{transform:translateX(-17px)}to{transform:translateX(17px)}}
@keyframes p3r{to{transform:rotate(360deg)}}
@keyframes p3p{50%{opacity:.2}}
@keyframes p3b{50%{opacity:.35}}
@keyframes p3k{0%,100%{transform:scale(.3);opacity:.2}50%{transform:scale(1);opacity:1}}
@keyframes p3scan{to{top:110%}}
@keyframes p3hz{to{background-position:28px 0}}
@keyframes p3pop{50%{transform:scale(1.07)}}
@container (max-width:470px){.row{flex-direction:column;align-items:stretch}.art{flex:none;width:82%;max-width:300px;margin:0 auto}}
@container (max-width:340px){.tl{padding:5px 6px}.tl b{font-size:13px}.tl small{font-size:9.5px}.tm{font-size:30px}.bt{font-size:11px;letter-spacing:.5px}}
@media (prefers-reduced-motion:reduce){ha-card *,ha-card::after{animation:none!important;transition:none!important}}
</style><ha-card class="${st} ${ph}"><span class="hz"></span>
<div class="row"><div class="art" tabindex="0" role="button" aria-label="${p3Esc(name)}">${svg}</div><div class="info">
<div class="top"><div class="nm">${p3Esc(name)}</div>${R.hot&&ph!=='off'?`<div class="hp"><svg viewBox="0 0 24 24" width="12" height="12"><path d="M5 3h14v7H5zM8.5 10h7L13 16h-2z" fill="currentColor"/><path d="M12 18.5v3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" class="ht"/></svg>${T.hot}</div>`:''}</div>
<div class="phw"><span class="ph${ph==='done'?' dn':ph==='err'?' er':''}">${ph==='off'&&R.un?T.un:T[ph]}</span><span class="sub" id="sub"></span></div>
<div class="tmw"><span class="tm" id="tm"></span><span class="tc"><span id="tc1"></span><span id="tc2"></span></span></div>
${ph==='off'||ph==='idle'?'':'<div class="pb"><i id="pbf"></i></div>'}
${tl.length?`<div class="tiles">${tl.map(([i,l])=>`<div class="tl"><em>${l}</em><b id="v_${i}"></b><small id="v_${i}2"></small></div>`).join('')}</div>`:''}
</div></div>
${B.length?`<div class="bts${hasArm?' ar':''}">${B.map(b=>`<button class="bt${b.k===arm?' arm':''}${b.on?' on':''}${b.r?' rd':''}${b.dis?' dis':''}" data-k="${b.k}" title="${p3Esc(b.l)}"><svg viewBox="0 0 24 24" width="15" height="15">${P3C_IC[b.i]}</svg><span>${b.k===arm?T.sure:b.l}</span></button>`).join('')}</div>`:''}
</ha-card>`;_cm.forEach(n=>this.shadowRoot.appendChild(n));
  }
  /* Values that change every second or with every reading: updated in place, no re-render */
  _live(R,now){
    const r=this.shadowRoot,q=i=>r.getElementById(i),c=this.c,T=this.T,en=c.lang==='en',ph=R.ph,pr=this._pr(),P=this._pos(R);
    const set=(i,v)=>{ const e=q(i); if(e&&e.innerHTML!==v) e.innerHTML=v; },sty=(i,v)=>{ const e=q(i); if(e&&e.style.transform!==v) e.style.transform=v; };
    const dec=(n,d)=>n.toFixed(d).replace('.',en?'.':','),hm=t=>{ const d=new Date(t); return p2(d.getHours())+':'+p2(d.getMinutes()); };
    const du=ms=>{ const t=Math.max(0,Math.round(ms/1e3)),H=Math.floor(t/3600),M=Math.floor(t/60)%60,s=t%60; return H?H+':'+p2(M)+':'+p2(s):M+':'+p2(s); };
    const dg=v=>v==null?'—':Math.round(v)+'°',pc=R.p==null?null:Math.floor(R.p),job=ph==='print'||ph==='pause'||ph==='err'||ph==='stop';
    let tm,t1='',t2='',ds='',sb='';
    if(ph==='off'){ tm='--:--'; t1=R.un||!c.switch&&!c.demo?'':T.pOff; }
    else if(ph==='idle'){ tm=hm(now); t1=T.clk; ds=hm(now); }
    else if(ph==='prep'){ tm=dg(R.noz); t1=T.noz; t2=R.nt>0?'→ '+Math.round(R.nt)+'°':''; ds=dg(R.noz); sb=T[R.det]; }
    else if(ph==='done'){ tm='100%'; t1=R.el!=null?T.dur+' '+du(R.el):''; t2=R.since?T.at+' '+hm(R.since):''; ds=T.end; }
    else { tm=pc==null?'—':pc+'%'; ds=ph==='err'?'ERR':ph==='stop'?'STOP':ph==='pause'?'II '+(pc==null?'':pc+'%'):pc==null?'':pc+'%';
      if(R.rem!=null&&ph!=='stop'){ t1=du(R.rem)+' '+T.left; if(ph==='print') t2=T.eta+' '+hm(now+R.rem); }
      if(ph==='pause'&&R.since) sb=T.since+' '+Math.max(1,Math.round((now-R.since)/6e4))+' min';
      else if(ph==='stop'&&R.since) sb=T.at+' '+hm(R.since); else if(ph==='err') sb=p3Esc(String(R.er||'').replace(/_/g,' ')); }
    set('tm',tm); set('tc1',t1); set('tc2',t2); set('sub',sb); set('dsp',ds);
    const pb=q('pbf'),wd=(ph==='done'?100:job||ph==='prep'?pc||0:0)+'%'; if(pb&&pb.style.width!==wd) pb.style.width=wd;
    /* tiles */
    const tt=(v,t)=>[dg(v),t>0?'→ '+Math.round(t)+'°':''];
    for(const [i] of this._tl||[]){ let b='—',s='';
      if(i==='noz') [b,s]=tt(R.noz,R.nt); else if(i==='bed') [b,s]=tt(R.bed,R.bt); else if(i==='cha') b=dg(R.ch);
      else if(i==='lay'){ b=R.tot>0&&R.lay!=null&&ph!=='idle'&&ph!=='off'?Math.round(R.lay)+'<i>/ '+Math.round(R.tot)+'</i>':'—'; s=R.ch!=null?T.cham+' '+dg(R.ch):''; }
      else if(i==='en'){ const w=R.w!=null?Math.round(R.w)+' W':'';
        if((c.energy||c.demo)&&R.td!=null){ b=dec(R.td,R.td<10?2:1)+'<i>kWh</i>'; s=[pr!=null?(en?'€'+dec(R.td*pr,2):dec(R.td*pr,2)+' €'):'',w].filter(Boolean).join(' · '); }
        else if(R.w!=null) b=Math.round(R.w)+'<i>W</i>'; }
      set('v_'+i,b); set('v_'+i+'2',s); }
    /* drawing */
    sty('gy',`translate(105px,${P.gy}px)`); sty('pcr',`translateY(${((1-P.f)*71).toFixed(1)}px)`); sty('tlb',`translateY(${(-70*P.f).toFixed(1)}px)`);
    const g=this._g,f=R.noz==null?0:Math.max(0,Math.min(1,R.noz/300));
    if(g&&g.t==='v'){ const e=q('tcr'); if(e){ e.setAttribute('y',(g.y-g.l*f).toFixed(1)); e.setAttribute('height',(g.l*f+40).toFixed(1)); } }
    else if(g){ const a=(i,n,v)=>{ const x=q(i),y=q(n); if(x) x.setAttribute('stroke-dasharray',(v*100).toFixed(1)+' 100'); if(y) y.setAttribute('transform',`rotate(${(-120+240*v).toFixed(1)})`); };
      a('tf','tn',f); a('pf','pn',ph==='done'?1:job||ph==='prep'?(pc||0)/100:0); }
  }
}

if(!customElements.get('printer-3d-card')) customElements.define('printer-3d-card',Printer3dCard);
window.customCards=window.customCards||[];
if(!window.customCards.find(x=>x.type==='printer-3d-card')) window.customCards.push({type:'printer-3d-card',name:'3D Printer Card',description:'Animated 3D printer for any integration (Elegoo, Bambu Lab, OctoPrint, Moonraker, PrusaLink): progress, layers, temperatures, time left, light, pause/cancel and smart plug with daily kWh and cost. Styles: futuristic, industrial, sport, retro.',preview:true});
console.info(`%c PRINTER-3D-CARD %c v${P3C_VERSION} `,'color:#04101f;background:#00E5FF;font-weight:700','color:#00E5FF;background:#04101f');
