function piece(i){
 const suit=i===4,{sin,cos,PI,abs,exp,pow}=Math,tau=2*PI;
 const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x)),phase=p=>smooth((p-.06)/.86);
 let move,world;
 return {
 setup(root,{THREE:T,scene}){
 world=scene;
 const vec=(...p)=>new T.Vector3(...p);
 function part(parent=root){const o=new T.Group();parent.add(o);return o}
 function finish(color,roughness=.8,metalness=0){return new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide})}
 const wool=finish(0x252427),satin=finish(0x121217,.38),edge=finish(0x111014),canvas=finish(0xcac0a9),thread=finish(0xb3a993),button=finish(0x161416,.22,.18),leather=finish(0x191619,.43),base=finish(0x100d0d,.62),lining=finish(0x604634);
 let noise=new Uint8Array(256*256),seed=78;for(let j=0;j<noise.length;j++){seed=(1664525*seed+1013904223)>>>0;noise[j]=seed>>>24}
 let map=new T.DataTexture(noise,256,256,T.RedFormat);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(4,4);map.needsUpdate=true;
 for(const a of [leather,wool,canvas]){a.bumpMap=map;a.bumpScale=.0008}
 function mesh(o,geo,m){const a=new T.Mesh(geo,m);o.add(a);return a}
 function patch(o,m,n,h,fn){
 let geo=new T.PlaneGeometry(1,1,n,h),pos=geo.attributes.position;let a=mesh(o,geo,m);a.frustumCulled=false;
 function build(p){for(let j=0,k=0;j<=h;j++)for(let l=0;l<=n;l++,k++)pos.setXYZ(k,...fn(l/n,j/h,p));pos.needsUpdate=true;geo.computeVertexNormals()}
 build(0);return build}
 function cord(o,m,r,fn,n=40){let pts=Array.from({length:n+1},(_,j)=>vec(...fn(j/n)));return mesh(o,new T.TubeGeometry(new T.CatmullRomCurve3(pts),n,r,6,false),m)}
 function oval(o,m,pos,dim){let a=mesh(o,new T.SphereGeometry(1,48,26),m);a.scale.set(...dim);a.position.set(...pos);return a}
 if(suit){
 let pieces=[];
 for(let side of [-1,1]){
 const front=part(),sleeve=part(),lapel=part(),pad=part(),back=part();
 pieces.push({front,sleeve,lapel,pad,back,side});
 const body=(u,v,rear=false)=>{
 let cut=rear?0:.57*pow(clamp(1-v/.57),1.32)+.1*smooth((v-.85)/.15);
 let a=cut+(PI/2-cut)*u,waist=exp(-(((v-.56)/.23)**2)),rx=.744-.113*waist+.032*v,rz=.377-.071*waist+.015*cos(v*9);
 let x=rx*sin(a),z=rz*cos(a),y=1.16-2.38*v-.217*pow(sin(a),2)*(1-v)**6+.105*(1-u)**8*v**14;
 return [side*x,y,(rear?-1:1)*z+.01*sin(19*a)*v*v]};
 for(let rear of [false,true]){
 const o=rear?back:front,fn=(u,v)=>body(u,v,rear);
 patch(o,wool,58,64,fn);
 for(let a of [0,.61,1])cord(o,edge,.0036,v=>fn(a,v));
 for(let v of [0,1])cord(o,edge,.006,u=>fn(u,v));
 }
 patch(back,satin,28,12,(u,v)=>[side*(.38+.043*sin(v*PI))*cos(u*PI/2),1.08-.24*v+.07*u,.34*sin(u*PI/2)]);
 patch(back,wool,32,8,(u,v)=>[side*(.36+.36*u),1.11-.152*u-.024*(2*v-1)**2,(v-.5)*.61*(1-.48*u)]);
 patch(back,satin,38,8,(u,v)=>[side*.38*sin(u*PI/2),1.13+.132*v-.06*u,-.366*cos(u*PI/2)]);
 const sleeveFn=(u,v)=>{
 let a=tau*u,r=.177+.022*sin(v*PI*2)-.046*v,cap=.215*(1-v)**14;
 return [side*(.726+.283*v+r*cos(a)),.80-1.94*v+cap+.05*cos(a)*(1-v)**8+.024*cos(3*a)*v**10,.181*v*v+(r+.072*(1-v)**3)*sin(a)+.012*sin(v*40)*sin(a)*sin(PI*v)]};
 patch(sleeve,wool,54,76,sleeveFn);
 for(let v of [0,.94,1])cord(sleeve,edge,.006,u=>sleeveFn(u,v));
 cord(sleeve,edge,.004,v=>sleeveFn(.03,v));
 oval(sleeve,wool,[side*.726,.966,0],[.176,.064,.243]);
 for(let k=0;k<4;k++){let pos=sleeveFn(.12,.87+k*.033);oval(sleeve,button,pos,[.026,.026,.023])}
 const collar=(u,v)=>{
 let x=.339*(1-v)**1.28+.014+u*(.16+.098*sin(PI*v))*pow(1-v,.66);
 return [side*x,1.165-v*1.32-.063*u*(1-v),.397-.18*x*x+.068*sin(u*PI)-.064*v]};
 const notch=(u,v)=>{let a=collar(u,v);a[0]+=side*u*(.085*exp(-(((v-.22)/.07)**2))-.135*clamp(1-abs(v-.16)/.035));return a};
 patch(lapel,satin,26,90,notch);cord(lapel,edge,.006,v=>notch(1,v),90);cord(lapel,wool,.006,v=>notch(.04,v));
 const padFn=(u,v)=>[side*(.29+.53*u),1.013-.162*u-.06*(v-.5)**2+.033*sin(PI*u)-.07*(2*v-1)**2,(v-.5)*(.68-.26*u)];
 patch(pad,canvas,40,24,padFn);
 for(let j=0;j<8;j++)cord(pad,thread,.003,u=>padFn(u,(j+.5)/8));
 for(let v of [0,1])cord(pad,thread,.012,u=>padFn(u,v));
 patch(front,wool,32,5,(u,v)=>{let a=body(.18+.48*u,.675+.047*v-.034*u);a[2]+=.022;return a});
 cord(front,edge,.009,u=>{let a=body(.18+.48*u,.721-.034*u);a[2]+=.023;return a});
 if(side===1)for(let v of [.563,.67]){let a=body(.036,v);a[2]+=.022;oval(front,button,a,[.047,.047,.019])}
 }
 move=k=>pieces.forEach(({front,sleeve,lapel,pad,back,side:s})=>{
 sleeve.position.set(s*.91*k,-.06*k,.01);sleeve.rotation.z=s*.08*k;
 front.position.set(s*.43*k,-.072*k,.49*k);front.rotation.y=s*.31*k;
 lapel.position.set(s*.08*k,.12*k,.86*k);pad.visible=k>.055;pad.position.set(s*.38*k,.42*k,.13*k);
 back.position.z=-.57*k;back.position.x=s*.04*k;
 });
 }else{
 const upper=part(),sole=part(),heel=part(),dynamic=[];
 const profile=(t,a)=>{
 const keys=[[0,.452,1.43,-1.04],[.065,.475,1.45,-1.06],[.18,.46,1.398,-1.075],[.27,.414,1.23,-1.07],[.36,.362,.44,-1.04],[.49,.317,-.207,-.99],[.62,.32,-.27,-.972],[.82,.343,-.248,-.991],[1,.372,-.21,-1.02]];
 let j=1;while(t>keys[j][0]&&j<keys.length-1)j++;let b=keys[j-1],c=keys[j],h=(t-b[0])/(c[0]-b[0]);
 return b[a]+(c[a]-b[a])*h};
 function skin(u,v,k){
 let a=tau*(u-.5),co=cos(a),si=sin(a),w=profile(v,1),front=profile(v,2),rear=profile(v,3);
 let z=(front+rear)/2+(front-rear)/2*Math.sign(co)*abs(co)**.72;
 let x=w*Math.sign(si)*abs(si)**.78*(1-.22*(1-smooth((z+.25)/.65))*(1-smooth(v/.45)));
 let notch=smooth((co-.45)/.42)*(1-smooth((v-.15)/.22)),dx=x+.112;
 z-=notch*(.055+.448*k)*exp(-((dx/(.028+.027*k))**2));
 z-=notch*(.035+.05*k)*sin((x+.14)*7);
 let y=-1.12+v*2.52+(.63*(1-smooth((z+.55)/1.16))+.065*smooth((z-1)/.45))*(1-v)**2;
 const fold=exp(-(((v-.525)/.105)**2))*.018*sin(v*102+4*si);
 return [x+si*fold,y,z+co*fold]};
 dynamic.push(patch(upper,leather,260,90,skin));
 patch(upper,lining,96,12,(u,v)=>{let a=skin(u,1-v*.35,0);return [a[0]*.963,a[1],(a[2]+.62)*.96-.62]});
 cord(upper,base,.012,u=>skin(u,1,0),100);
 cord(upper,edge,.009,v=>skin(.75,v,0),80);
 cord(upper,edge,.009,v=>skin(.25,v,0),80);
 cord(upper,thread,.008,v=>skin(0,.88+v*.082,0));
 for(let j=0;j<7;j++)oval(upper,button,skin(.025,.45+j*.068,0),[.023,.012,.018]);
 for(let j=0;j<2;j++){
 dynamic.push(patch(sole,j?base:lining,260,4,(u,v,k)=>{let a=skin(u,0,k);return [a[0]*(1.035-.015*v),a[1]-.025-j*.026-v*(j?.068:.027),a[2]*1.01]}))}
 for(let j=0;j<2;j++)dynamic.push(patch(sole,j?base:lining,198,30,(u,v,k)=>{
 let a=skin(.25+.5*u,0,k),b=skin(.25-.5*u,0,k),z=a[2]*(1-v)+b[2]*v;
 return [(a[0]*(1-v)+b[0]*v)*1.025,-1.12+.63*(1-smooth((z+.55)/1.16))+.065*smooth((z-1)/.45)-.026-j*.092,z*1.01]}));
 for(let j=0;j<2;j++){let h=mesh(heel,new T.CylinderGeometry(j?.275:.297,.275,j?.043:.64,80),j?base:leather);h.position.set(0,j?-1.208:-.885,-.748)}
 let old=-1;move=k=>{let split=smooth(k*1.6),lift=smooth((k-.58)/.42);
 if(old!==split){dynamic.forEach(fn=>fn(split));old=split}
 upper.position.y=.285*lift;sole.position.y=-.105*lift;heel.position.y=-.485*lift;heel.position.z=-.11*lift};
 }
 },
 update(p){world.background.setHex(0xf5f3ed);move(phase(p))},
 cam(p){let k=phase(p);return suit?{az:.14-k*.09,el:.08+.16*k,d:5.85+1.75*k,shift:.114}:{az:-.94+.54*smooth(k*1.7)-.46*smooth((k-.56)/.44),el:.16+.33*sin(PI*k),d:6.55+1.24*k,shift:.1}}
 }
}
function caption(g,i,p,en){
 const suit=i===4;g.save();g.fillStyle='#201e1b';
 const txt=(s,y,size,w,font='Helvetica Neue, PingFang SC, sans-serif')=>{g.font=size+'px '+font;g.fillText(s,67,y,w)};
 txt(suit?'05   /   11       TAILORING':'08   /   11       TABI',88,24,460,'Menlo, monospace');
 txt(suit?(en?'Tailoring':'肩线的构造'):'Tabi',315,88,393,'Times New Roman, Songti SC, serif');
 const lines=suit?(en?['Sleeve and front','Shoulder pad','Lapel and back']:['衣袖与前片','肩垫','驳领与后片']):(en?['Split toe','Outsole','Cylindrical heel']:['分趾鞋头','外底','圆柱跟']);
 lines.forEach((s,j)=>{g.globalAlpha=p>=.27*j?1:.55;txt(s,435+j*60,35,336)});g.globalAlpha=1;
 txt(en?'Drag to rotate':'拖动旋转',862,27,380);
 txt(en?'Scroll to separate':'滚动拆解 · 回滚复原',912,27,380);
 txt((suit?'REF. 05    ':'REF. 07    ')+(en?'3D STUDY':'三维结构示意'),1012,23,420,'Menlo, monospace');g.restore()
}
