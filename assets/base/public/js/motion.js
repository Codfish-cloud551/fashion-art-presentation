// A factory gets a fresh closure per page. Never accumulate frame differences.
export const phase=(p,start=0,end=1)=>{
 const t=Math.max(0,Math.min(1,(p-start)/(end-start)));
 return t*t*(3-2*t);
};
export function buildModel(factory,page,style,index,theme){
 const [background,ink,shift,distance]=theme;
 const model=factory({page,style,index,phase,ink,background});
 for(const key of ['setup','update','cam'])if(typeof model?.[key]!=='function')throw Error(page.model+' needs '+key);
 let scene;
 return {
 setup(group,ctx){scene=ctx.scene;model.setup(group,ctx)},
 update(p,env){scene.background.setHex(background);model.update(p,env)},
 cam(p){return {az:0,el:.1,d:distance,shift,...model.cam(p)}}
 };
}
