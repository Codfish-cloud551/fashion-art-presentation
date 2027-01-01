import {readFileSync,writeFileSync,cpSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const dir=new URL('../assets/margiela/',import.meta.url),read=f=>readFileSync(new URL(f,dir),'utf8'),out=process.argv[2];
if(!out)throw Error('Specify a new directory');
mkdirSync(out);cpSync(new URL('../base/',dir),out,{recursive:true});
const data=read('data.js'),draw=read('draw.js')+read('atelier.js'),pic=readFileSync(new URL('plates.png',dir));
writeFileSync(out+'/Margiela.html',read('view.html').replace('LIVE',()=>read('live.js').replace('LIBRARY',readFileSync(new URL('../base/public/vendor/three.module.min.js',dir)).toString('base64')).replace('ROOMJS',readFileSync(new URL('../base/public/vendor/RoomEnvironment.js',dir)).toString('base64'))).replace('DATA',()=>data).replace('DRAW',()=>draw).replace('PLATES',()=> 'data:image/png;base64,'+pic.toString('base64')));
writeFileSync(out+'/public/plates.png',pic);
writeFileSync(out+'/public/js/scenes.js',data+draw+`
const img=new Image();img.src='./plates.png';
export const scenes=pages.map(([zh,en,ref,u,v,a,b],i)=>({id:'mm'+i,title:{zh,en},steps:[{zh:u,en:a},{zh:v,en:b}],alt:{zh,en},...([4,7].includes(i)?piece(i):{}),draw(d,p){if(i===4||i===7)return caption(d.g,i,p,d.T({zh:"zh",en:"en"})==="en");plate(d.g,img,i,Math.min(1,p*1.32),d.T({zh:'zh',en:'en'})==='en')}}));
const title={zh:'四针之后 · Maison Margiela',en:'After four stitches · Maison Margiela'};
export const i18n={title,h1:title,sub:{zh:'从线迹、人台与分趾读解构',en:'Stitches, dress forms and split toes'},howto:{zh:'滚动讲解',en:'Scroll to advance'},end:{zh:'谢谢',en:'Thank you'}};
`);
execFileSync(process.execPath,['tools/export-text.mjs'],{cwd:out,stdio:'inherit'});
