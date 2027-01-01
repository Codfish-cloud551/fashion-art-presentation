const themes={
 editorial:['#f5efe7','#231b19','#b52e24','Didot, "Songti SC", serif', [990,0,930,1080],100,398,810,145],
 luxury:['#f8f5ed','#302821','#77583e','Baskerville, "Songti SC", serif',[1160,142,570,796],180,466,890,93],
 gallery:['#ecece9','#191919','#545455','Helvetica, sans-serif',[104,112,930,856],1120,525,710,75],
 research:['#edf1fa','#102445','#154ac8','Helvetica, sans-serif',[976,225,844,650],100,356,795,96],
 experimental:['#191427','#faf3ff','#ceff40','Arial Black, Helvetica, sans-serif',[1050,0,870,1080],86,428,910,138]
};
function render(d,p,page,style,i,n,im){
 const g=d.g,[bg,ink,accent,font,[x,y,w,h],left,top,max,size]=themes[style];
 const rect=(a,b,c,e,col)=>{g.fillStyle=col;g.fillRect(a,b,c,e)};
 g.save();rect(0,0,1920,1080,bg);
 if(style==='research'){
 for(let k=0;k<1920;k+=60)rect(k,0,1,1080,'#dce4f3');
 rect(100,158,1720,3,accent);rect(100,870,790,4,ink);
 }
 if(style==='gallery'){g.shadowColor='#0003';g.shadowBlur=32;rect(x-18,y-18,w+36,h+36,'white');g.shadowBlur=0}
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 if(im?.naturalWidth){
 const r=Math.min(w/im.naturalWidth,h/im.naturalHeight),a=r*im.naturalWidth,b=r*im.naturalHeight;
 g.drawImage(im,x+(w-a)/2,y+(h-b)/2,a,b);
 }else{
 const colors={editorial:['#ef9e84','#821317'],luxury:['#e8d7c0','#735642'],gallery:['#f9f8f3','#353a43'],research:['#c9e0ff','#1638a6'],experimental:['#d3ff48','#632be9']}[style];
 const period=w/(i===1?3:7);
 g.translate(x+w/2,y+h/2);g.rotate((style==='experimental'?-.64:.27)+.08*p);
 for(let j=-24;j<24;j++){
 const t=period*(j+p*.35),grad=g.createLinearGradient(t,0,t+period,0);
 grad.addColorStop(0,colors[1]);grad.addColorStop(.24,colors[0]);grad.addColorStop(1,colors[1]);
 rect(t,-1800,period+1,3600,grad);
 }
 }
 g.restore();
 if(style==='experimental')rect(84,175,580+270*p,24,accent);
 if(style==='editorial')rect(left,160,max,2,ink);
 const type=(s,Y,S,c,f='Helvetica, sans-serif',weight=400,alpha=1)=>{
 if(!s)return;
 const str=d.T(s);g.font=weight+' '+S+'px '+f;
 const width=Math.max(...str.split('\n').map(t=>g.measureText(t).width));
 d.text(s,left,Y,{s:Math.min(S,Math.floor(S*max/Math.max(width,1))),f,w:weight,c,alpha});
 };
 type(page.label,style==='gallery'?360:105,28,accent,'Menlo, monospace');
 type(page.title,top,size,ink,font,['research','experimental'].includes(style)?800:400);
 type(page.caption,top+190,39,accent,undefined,500,page.steps.length===1?1:Math.min(1,Math.max(0,(p*page.steps.length-.94)*4)));
 type(page.credit,947,24,ink);
 type(String(i+1).padStart(2,'0')+'   /   '+String(n).padStart(2,'0'),1005,23,accent,'Menlo, monospace');
 g.restore();
}
export {render};
