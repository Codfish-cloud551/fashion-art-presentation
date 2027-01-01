import {book,style} from './book.js';
import {models} from './models.js';
import {buildModel} from './motion.js';
import {sculpture,overlay,spec} from './render.js';
import {compose} from './layouts.js';
export const scenes=book.pages.map((page,i)=>{
 let im;
 if(page.image){im=new Image();im.src=page.image}
 const model=page.layout==='model';
 return {id:'studio-'+(i+1),title:page.title,steps:page.steps,alt:page.alt,
 ...(model?(page.model?buildModel(models[page.model],page,style,i,spec[style]):sculpture(style,i)):{}),draw(d,p){if(model)return overlay(d,p,page,style,i,book.pages.length);compose(d,p,page,style,i,book.pages.length,im)}};
});
export const i18n={title:book.title,h1:book.title,sub:book.sub,langs:book.langs||['zh','en'],
 howto:{zh:'滚动推进 · 拖动旋转三维 · Ctrl 加滚轮缩放 · 放映时大屏仅显示舞台',en:'Scroll to advance. Drag 3D objects to rotate. Ctrl + wheel to zoom.'},
 end:{zh:'谢谢观看 · 欢迎提问',en:'Thank you for listening. Questions?'}};
