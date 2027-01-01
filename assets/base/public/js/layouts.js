export function compose(d,p,page,style,i,n,im){
const g=d.g,night=page.dark===true,ink=night?'#f6f3ef':'#1a1917',paper=night?'#181716':'#f6f5f0';
const family={editorial:'Didot, Songti SC, serif',luxury:'Baskerville, Songti SC, serif',gallery:'Helvetica Neue, sans-serif',research:'Helvetica Neue, sans-serif',experimental:'Arial Black, sans-serif'}[style],mono='Menlo, monospace';
const reveal=page.steps.length<2?1:Math.min(1,Math.max(0,(p-.42)*6));
g.save();g.fillStyle=paper;g.fillRect(0,0,1920,1080);
function text(v,x,y,s,room,f=family,alpha=1){
 if(!v)return;g.font='400 '+s+'px '+f;
 const w=Math.max(...d.T(v).split('\n').map(l=>g.measureText(l).width));
 d.text(v,x,y,{s:Math.floor(Math.min(s,s*room/Math.max(1,w))),c:ink,f,w:400,alpha});
}
function picture(x,y,w,h,crop=false){
 if(!im?.naturalWidth)return;const a=im.naturalWidth,b=im.naturalHeight;
 const r=(crop?Math.max:Math.min)(w/a,h/b);
 if(crop)g.drawImage(im,(a-w/r)/2,(b-h/r)/2,w/r,h/r,x,y,w,h);
 else g.drawImage(im,x+(w-a*r)/2,y+(h-b*r)/2,a*r,b*r);
}
const rule=(y)=>{g.fillStyle=ink;g.fillRect(92,y,1736,1.5)};
let mode=page.layout||(im?{editorial:'spread',gallery:'object',luxury:'object',research:'compare',experimental:'spread'}[style]:'question');
text(page.label,92,69,25,1390,mono);text(String(i+1).padStart(2,'0')+' / '+n,1640,69,24,180,mono);
text(page.credit,92,1010,24,1720,mono);
if(mode==='spread'){
 picture(0,122,1920,687,!!page.crop);text(page.title,88,902,94,985);text(page.caption,1120,905,37,700,'Helvetica, sans-serif',reveal);
}else if(mode==='object'||mode==='compare'){
 const flip=mode==='compare',x=flip?98:1190;
 picture(flip?900:95,133,995,798);text(page.title,x,407,99,629);text(page.caption,x,613,37,632,'Helvetica, sans-serif',reveal);
}else if(mode==='ledger'){
 rule(123);text(page.title,93,234,86,1700);
 page.rows.forEach((row,j)=>{rule(324+119*j);row.forEach((v,l)=>text(v,[94,611,1210][l],384+119*j,37,[485,560,614][l],family,j===page.rows.length-1?reveal:1))})
}else if(mode==='sequence'){
 rule(140);text(page.title,87,305,102,1710);rule(510);
 page.sequence.forEach(([a,b],j)=>{let w=1700/page.sequence.length,x=99+j*w;const k=j===0?1:Math.min(1,Math.max(0,p*page.sequence.length-j+.4));text(a,x,604,61,w-35,mono,k);text(b,x,736,44,w-35,family,k)});
 text(page.caption,93,895,35,1700,family,reveal)
}else{
 rule(132);text(page.title,77,472,mode==='closing'?130:176,1730);text(page.caption,97,775,55,1660,family,reveal);
}
g.restore()
}
