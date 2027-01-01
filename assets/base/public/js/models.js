// Replace or extend this registry in a project copy. Each scene owns its meshes.
export const models={
 pleat({phase,page}){
  const strips=[],count=16,width=.13;
  return {
   setup(group,{THREE:T}){
    const geometry=new T.BoxGeometry(width,1.72,.005);
    const cloth=new T.MeshStandardMaterial({color:page.fabric||0x95342c,roughness:.76});
    for(let i=0;i<count;i++){
     const mesh=new T.Mesh(geometry,cloth);strips.push(mesh);group.add(mesh)
    }
   },
   update(p){
    const angle=.12+phase(p,.09,.89)*1.02;
    strips.forEach((mesh,i)=>{
     mesh.rotation.y=i%2?angle:-angle;
     mesh.position.x=(i-(count-1)/2)*width*Math.cos(angle);
    })
   },
   cam(p){return {az:.26,el:.13+.52*phase(p,.44,.96),d:5.35}}
  }
 }
};
