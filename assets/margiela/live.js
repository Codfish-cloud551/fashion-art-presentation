const code=b=>URL.createObjectURL(new Blob([b],{type:'text/javascript'})),lib=code(atob('LIBRARY')),T=await import(lib),{RoomEnvironment}=await import(code(atob('ROOMJS').replace("'three'",JSON.stringify(lib))));
const world=new T.Scene(),camera=new T.PerspectiveCamera(32,16/9,.05,200),web=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
web.setSize(1920,1080,false);web.toneMapping=T.ACESFilmicToneMapping;world.background=new T.Color();
world.environment=new T.PMREMGenerator(web).fromScene(new RoomEnvironment(),.04).texture;
const lamp=new T.DirectionalLight(0xffffff,2.2);lamp.position.set(2,3,2.5);world.add(lamp,new T.HemisphereLight(0xcfe3ff,0x0b0e16,.55));
const models={};for(const j of [4,7]){let group=new T.Group();world.add(group);let sc=piece(j);sc.setup(group,{THREE:T,scene:world});models[j]={group,sc,az:0,el:0,zoom:1}}
function paint(i,p){
 const o=models[i];Object.values(models).forEach(a=>a.group.visible=o===a);
 o.sc.update(p);const b=o.sc.cam(p),d=b.d*o.zoom,h=Math.max(-1.4,Math.min(1.4,b.el+o.el)),a=b.az+o.az;
 camera.position.set(d*Math.sin(a)*Math.cos(h),d*Math.sin(h),d*Math.cos(a)*Math.cos(h));camera.lookAt(0,0,0);camera.setViewOffset(1920,1080,-1920*b.shift,0,0+1920,1080);
 web.render(world,camera);g.drawImage(web.domElement,0,0);caption(g,i,p,en)
}
