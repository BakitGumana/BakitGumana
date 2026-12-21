const fs=require('fs'),write=(name,content)=>fs.writeFileSync('assets/'+name+'.svg',content)
let lines=''
for(let i=0;i<25;i++){
let d='';for(let x=0;x<=2180;x+=5){
let y=675+i*4-125*Math.exp(-(((x-940)/320)**2))-210*Math.exp(-(((x-1730)/375)**2))+Math.sin(x*.014+i*.13)*35+Math.sin(x*.036+i*.12)*9
d+=(x?'L':'M')+x+' '+Math.round(y)
}
lines+='<path d="'+d+'" opacity="'+(0.2+i*.016)+'" style="animation-delay:-'+(i*.14)+'s"/>'
}
write('kyo-motion',`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 2172 724" width="2172" height="724">
<title>KYO — Security Engineering</title>
<style>
@keyframes sweep{from{transform:translateX(-650px)}to{transform:translateX(2550px)}}
@keyframes trace{to{stroke-dashoffset:-3200}}
@keyframes pulse{0%{r:5px;opacity:1}100%{r:48px;opacity:0}}
.light{animation:sweep 10s linear infinite}.rays path{animation:trace 13s linear infinite}.ping{animation:pulse 4s ease-out infinite}
@media(prefers-reduced-motion:reduce){.light,.rays,.ping{display:none}}
</style>
<defs>
<linearGradient id="beam"><stop stop-color="white" stop-opacity="0"/><stop offset=".5" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
<mask id="s"><rect class="light" y="0" width="625" height="724" fill="url(#beam)"/></mask>
<clipPath id="range"><path d="M0 605L790 477L802 387L1100 295L1275 265L1400 103L1490 185L1770 40L2172 165V724H0Z"/></clipPath>
<image id="base" width="2172" height="724" xlink:href="data:image/png;base64,${fs.readFileSync('assets/kyo.png').toString('base64')}"/>
</defs><use xlink:href="#base"/>
<g clip-path="url(#range)"><use xlink:href="#base" style="filter:brightness(1.85) saturate(1.25)" mask="url(#s)"/></g>
<g class="rays" stroke="#65cbff" stroke-width="1.8" stroke-dasharray="220 2980" stroke-dashoffset="360" fill="none">${lines}</g>
<circle cx="1761" cy="84" r="5" fill="#fff"/><circle class="ping" cx="1761" cy="84" r="5" stroke="#85cbff" fill="none" stroke-width="2"/>
</svg>`)
const projects=[
['SENTRIX-XDR','ENDPOINTS','Monitor endpoints and investigate alerts.','M2 14h6l4-10 6 21 5-11h7'],
['ZERQON','WEB SECURITY','Review web findings and their evidence.','M5 5h22L5 27h22M10 16h12'],
['ORACULIS','OSINT','Map digital footprints from public sources.','M2 16Q16 -5 30 16Q16 37 2 16M21 16a5 5 0 1 1-10 0a5 5 0 1 1 10 0'],
['HONEYTRAP','DECEPTION','Track interactions with decoy services.','M16 2l13 7v14l-13 7-13-7V9ZM3 9l13 7 13-7M16 16v14']]
projects.forEach(([name,tag,desc,icon],i)=>{
let graphic=''
for(let j=0;j<16;j++)graphic+='<path d="M255 110 Q'+(360-j*5)+' '+(95-j*3)+' 389 '+(38+j*2)+' T540 '+(i*20+j*5)+'" />'
write(name.toLowerCase(),`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="164" viewBox="0 0 480 164">
<defs><linearGradient id="bg" x2="1" y2=".6"><stop stop-color="#101f35"/><stop offset="1" stop-color="#0c131f"/></linearGradient></defs>
<rect x="1" y="1" width="478" height="162" rx="15" fill="url(#bg)" stroke="#294262" stroke-width="2"/>
<g stroke="#388bff" fill="none" opacity=".22">${graphic}</g>
<g stroke="#66baff" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.3" fill="none"><path transform="translate(24 20)" d="${icon}"/><path d="M438 42l14-14m-14 0h14v14"/></g>
<text x="70" y="42" font-family="monospace" font-size="14" letter-spacing="2" fill="#85beff">${tag}</text>
<g font-family="Arial,sans-serif"><text x="24" y="98" font-weight="700" fill="#f1f6ff" font-size="29">${name}</text><text x="24" y="135" font-size="19" fill="#bed0e6">${desc}</text></g></svg>`)
})

// Toolkit card — four columns in the same visual language as the project cards.
// Tools render as icon tiles: self-contained skillicons SVGs inlined into the card
// (external <image> refs would not load once GitHub proxies the SVG through camo).
// Security tools without skillicons icons are hand-drawn in the project-card stroke style.
const customIcons={
nmap:'<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="1.5"/>',
wireshark:'<path d="M7 15c1-5.5 4-9.5 6-11.5.5 4 4 8.5 4 11.5"/><path d="M3 20c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0"/>',
zap:'<circle cx="12" cy="13.5" r="3"/><circle cx="12" cy="8" r="1.7"/><path d="M9.6 12 5 8.5M14.4 12 19 8.5M9.4 15 4.5 17M14.6 15l4.9 2M10.2 16.4 7.5 21M13.8 16.4l2.7 4.6"/>',
ghidra:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"/>'}
const toolkit=[
['LANGUAGES',[['py','js','ts'],['go','rust','bash']]],
['FRONTEND',[['html','css','tailwind'],['react','vite']]],
['WORKFLOW',[['git','github','vscode']]],
['SECURITY',[['nmap','wireshark','zap','ghidra']]]]
const tile=(slug,x,y,size)=>{
let s=fs.readFileSync('assets/icons/'+slug+'.svg','utf8')
const m=s.match(/<svg[^>]*width="256" height="256"[\s\S]*?<\/svg>/)
let inner=m[0].replace(/<svg([^>]*)>/,(mm,attrs)=>'<svg x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'"'+attrs.replace(/\s(width|height|x|y)="[^"]*"/g,'')+'>')
const p=slug.replace(/[^a-z0-9]/g,'')
inner=inner.replace(/id="([^"]+)"/g,(mm,id)=>'id="'+p+'_'+id+'"').replace(/url\(#([^)]+)\)/g,(mm,id)=>'url(#'+p+'_'+id+')')
return inner
}
const customTile=(slug,x,y,size)=>{
return '<svg xmlns="http://www.w3.org/2000/svg" x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'" viewBox="0 0 256 256" fill="none"><rect width="256" height="256" fill="#242938" rx="60"/><g transform="translate(51,51) scale(6.4)"><g stroke="#66baff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round">'+customIcons[slug]+'</g></g></svg>'
}
const tkTile=(slug,x,y,size)=>customIcons[slug]?customTile(slug,x,y,size):tile(slug,x,y,size)
let tk=''
for(let j=0;j<14;j++)tk+='<path d="M735 122 Q'+(845-j*6)+' '+(106-j*4)+' 905 '+(58+j*3)+' T1095 '+(28+j*7)+'" />'
const TS=56,GAP=18,ROW0=66
let tkCols=''
toolkit.forEach(([tag,rows],i)=>{
const x=24+i*360
tkCols+='<text x="'+x+'" y="46" font-family="monospace" font-size="14" letter-spacing="2" fill="#85beff">'+tag+'</text>'
const flat=rows.flat()
const startY=rows.length>1?ROW0:103
rows.forEach((row,r)=>{row.forEach((slug,j)=>{tkCols+=tkTile(slug,x+j*(TS+GAP),(rows.length>1?ROW0+r*(TS+GAP):startY),TS)})})
if(i)tkCols+='<line x1="'+(i*360)+'" y1="30" x2="'+(i*360)+'" y2="190" stroke="#294262" stroke-width="2"/>'
})
write('toolkit',`<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="220" viewBox="0 0 1440 220">
<defs><linearGradient id="tbg" x2="1" y2=".6"><stop stop-color="#101f35"/><stop offset="1" stop-color="#0c131f"/></linearGradient></defs>
<rect x="1" y="1" width="1438" height="218" rx="15" fill="url(#tbg)" stroke="#294262" stroke-width="2"/>
<g stroke="#388bff" fill="none" opacity=".16">${tk}</g>
<g stroke="#66baff" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.3" fill="none"><path transform="translate(1390 18)" d="M2 12h6l3-8 5 16 3-8h7"/></g>
${tkCols}
</svg>`)
