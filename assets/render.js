const {sin,cos,PI,pow}=Math,tau=2*PI;
const spec={
 editorial:[0xe8e3da,'#271814',.16,6.15, 'Didot, "Songti SC", serif'],
 luxury:[0x251811,'#f6e6c8',.155,5.4,'Baskerville, "Songti SC", serif'],
 gallery:[0xdad8d2,'#22211e',-.15,6.2,'Helvetica Neue, sans-serif'],
 research:[0xf3f1eb,'#142c52',.184,5.9,'Helvetica Neue, sans-serif'],
 experimental:[0x3724fc,'#e0ff42',.18,6.1,'Helvetica Neue, sans-serif']
};
function sculpture(style,index){
 const [bg,,offset,dist]=spec[style];
 let animate=()=>{};
 return {
 setup(group,{THREE:T,scene}){
 const mat=(color,metalness,roughness,more={})=>new T.MeshPhysicalMaterial({color,metalness,roughness,side:T.DoubleSide,...more});
 const add=(geo,m)=>{let obj=new T.Mesh(geo,m);group.add(obj);return obj};
 const metal=mat(0xffbd64,1,.17,{clearcoat:.5});
 const surface=(a,b,m)=>{
 const geo=new T.PlaneGeometry(1,1,a,b),pos=geo.attributes.position;
 const o=add(geo,m);o.frustumCulled=false;
 return fn=>{for(let j=0,k=0;j<=b;j++)for(let i=0;i<=a;i++,k++)pos.setXYZ(k,...fn(i/a*tau,j/b));pos.needsUpdate=true;geo.computeVertexNormals()};
 };
 if(style==='editorial'){
 const silk=mat(0xb30919,.18,.42,{sheen:.65,sheenColor:new T.Color(0xf32b21),sheenRoughness:.45});
 const layers=[surface(240,80,silk),surface(240,60,mat(0x790018,.1,.46))];
 animate=(p,t)=>{group.rotation.y=p*1.6+.05*sin(t);
 layers.forEach((set,l)=>set((u,v)=>{
 const q=Math.max(0,(v-.31)/.69),a=u+q*(.6+p*.8)+l*.12;
 const r=.19+.15*pow(Math.max(0,1-v/.31),1.5)+(.69+.4*p)*pow(q,1.13)+(.02+.088*q)*sin(26*u+q*1.3)+.09*q*sin(5*u+t*.48)-l*.04;
 return [r*cos(a)+.18*q*q,1.08-2.13*v+.115*(1-v)**9*cos(3*u)+q*q*(.13*sin(4*u+p*4)+.06*cos(9*u))-l*.086,r*sin(a)*.79]
 }))};
 }else if(style==='luxury'){
 const set=surface(256,56,metal);
 animate=(p,t)=>{group.rotation.set(.35+p*.64,.24+.48*p+t*.08,-.55);
 set((u,v)=>{const a=v+u*3,r=.84+(.14+.066*cos(3*u))*cos(v)*cos(a-v)-.085*sin(v)*sin(a-v);
 return [r*cos(u),r*sin(u),.18*sin(3*u)+(.14+.066*cos(3*u))*cos(v)*sin(a-v)+.085*sin(v)*cos(a-v)]})};
 }else if(style==='gallery'){
 const slabs=[],m=mat(0x635d52,.44,.48);
 for(let j=0;j<23;j++){const s=add(new T.BoxGeometry(.043,1,.44),m);slabs.push(s)}
 const ground=add(new T.PlaneGeometry(20,20),mat(0xccc8bd,0,.95));ground.rotation.x=-PI/2;ground.position.y=-1;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
 const c=canvas.getContext('2d'),grad=c.createRadialGradient(128,128,0,128,128,128);grad.addColorStop(0,'#0009');grad.addColorStop(1,'#0000');c.fillStyle=grad;c.fillRect(0,0,256,256);
 const shadow=add(new T.PlaneGeometry(4,1.8),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false}));shadow.rotation.x=-PI/2;shadow.position.y=-.998;
 animate=p=>slabs.forEach((s,j)=>{let x=(j-11)/11;s.scale.y=.33+1.56*Math.sqrt(1-x*x);s.position.set(1.25*x,-1+s.scale.y/2,.44*sin(x*4)*p);s.rotation.y=x*p*1.4});
 }else if(style==='research'){
 const mats=[mat(0x1444bf,.06,.65),mat(0xeb5123,.03,.64)];
 const threads=Array.from({length:26},(_,i)=>add(new T.BufferGeometry(),mats[+(i>=13)]));
 let last=-1;
 animate=p=>{group.rotation.set(-.25-p*.65,.1,-.22+p*.22);const frame=Math.round(p*100);if(last===frame)return;last=frame;
 threads.forEach((o,j)=>{let pts=[],b=j>=13,x=(j%13-6)*.14;
 for(let k=-36;k<=36;k++){let y=k*.035,z=(b?1:-1)*(.44*(1-p)**3+p*.071*cos(PI*y/.14)*(-1)**j*(b?-1:1));pts.push(new T.Vector3(b?y:x,b?x:y,z))}
 o.geometry.dispose();o.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(pts),84,.054,10,false)})};
 }else{
 const wire=mat(0xe4e2fa,.96,.16),rings=[];
 for(let j=0;j<128;j++)rings.push(add(new T.TorusGeometry(.29,.018,8,48),wire));
 animate=(p,t)=>{group.rotation.set(.36+t*.06,p*1.7,.24);rings.forEach((o,j)=>{const u=tau*j/128,r=.82+.39*p*cos(3*u);o.position.set(r*cos(2*u),r*sin(2*u),.56*sin(3*u)*p+(1-p)*(j/54-1.18));o.rotation.set(u*3+t*.2,u*2+p,u)})};
 }
 this.paint=(p,t)=>{scene.background.setHex(bg);animate(p,t)};
 },
 update(p,{clock}){this.paint(p,clock)},
 cam(p){return {az:style==='gallery'?.04+p*.86:.08,el:style==='gallery'?.18:.06,d:dist*(index%3===1?.76:1)*(1-.09*p),shift:offset}}
 };
}
function overlay(d,p,page,style,i,n){
 const [,ink,,,font]=spec[style],g=d.g;
 const txt=(s,x,y,size,w=400,f=font,a='left',max=820,c=ink,alpha=1)=>{
 if(!s)return;g.font=w+' '+size+'px '+f;
 const width=Math.max(...d.T(s).split('\n').map(v=>g.measureText(v).width));
 d.text(s,x,y,{s:Math.min(size,Math.floor(size*max/Math.max(width,1))),w,f,a,c,alpha})};
 const mono='Menlo, monospace',id=String(i+1).padStart(2,'0'),fade=page.steps.length===1?1:Math.min(1,Math.max(0,(p-.43)*10));
 const line=(x,y,w,h=2)=>{g.fillStyle=ink;g.fillRect(x,y,w,h)};
 g.save();
 const cap=(x,y,m=740)=>txt(page.caption,x,y,36,400,'Helvetica, sans-serif','left',m,ink,fade);
 if(style==='editorial'){
 txt(page.label,84,80,26,500,mono);line(84,124,656);
 txt(page.title,65,425,222,400,font,'left',860);cap(86,652);
 txt(id,85,928,112);txt(page.credit,260,952,24,400,mono);
 }else if(style==='luxury'){
 txt(page.label,468,153,23,400,mono,'center');txt(page.title,468,458,123,400,font,'center',750);
 line(421,575,94,1);txt(page.caption,468,666,37,400,font,'center',730,ink,fade);
 txt(page.credit,468,943,22,400,mono,'center');
 }else if(style==='gallery'){
 txt(page.label,1310,318,22,400,mono,'left',510);line(1310,355,492);
 txt(page.title,1306,452,80,500,font,'left',530);cap(1310,572,510);txt(page.credit,1310,730,23,400,mono,'left',516);
 }else if(style==='research'){
 txt(page.label,90,99,26,500,mono);line(90,146,632);
 txt(page.title,82,375,130,700,font,'left',680);cap(90,545,670);
 for(let j=0;j<=50;j++)line(92+j*12,800,2,j%5?12:30);
 line(92+p*600,779,5,60);txt(page.credit,92,910,24,400,mono);
 }else{
 txt(page.label,64,93,32,700,mono);
 txt(page.title,45,425,244,900,font,'left',876);cap(70,628);
 txt(page.credit,67,980,26,700,mono);txt(id,1810,974,72,900,font,'right');
 }
 g.restore();
}
export {sculpture,overlay,spec};
