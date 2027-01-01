import {cpSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,basename} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const assets=fileURLToPath(new URL('../assets/',import.meta.url));
const [dest,style,input=assets+style+'.json',moduleFile]=process.argv.slice(2);
if(!dest||!['editorial','luxury','gallery','research','experimental'].includes(style))throw Error('create.mjs NEW_DIR STYLE [book.json] [models.js]');
const book=JSON.parse(readFileSync(input,'utf8'));
if(!book.title||!book.sub||!book.pages?.length||book.pages.some(p=>!p.title||!p.steps?.length))throw Error('Missing book or page fields');
for(const p of book.pages){
 if(p.model&&p.layout!=='model')throw Error('Set layout to model');
 if(p.layout==='model'&&process.argv[4]&&!p.model&&input!==assets+style+'.json'&&!p.demo)console.warn('Legacy style demo. Specify a subject-specific model for new work.');
 if(p.layout&&!['model','spread','compare','object','question','closing','ledger','sequence'].includes(p.layout))throw Error('Unknown layout');
 if(p.layout==='ledger'&&(!p.rows?.length||p.rows.length>5||p.rows.some(r=>r.length!==3)))throw Error('ledger requires 1–5 rows of three values');
 if(p.layout==='sequence'&&(!p.sequence?.length||p.sequence.length>4||p.sequence.some(r=>r.length!==2)))throw Error('sequence requires 1–4 pairs');
 if(['spread','compare','object'].includes(p.layout)&&!p.image)throw Error('Missing image');
}
const out=resolve(dest);
mkdirSync(out);
cpSync(assets+'base',out,{recursive:true});
cpSync(assets+'render.js',out+'/public/js/render.js');
if(moduleFile)cpSync(resolve(moduleFile),out+'/public/js/models.js');
for(const [i,p] of book.pages.entries())if(p.image){
 if(!/\.(png|jpe?g|webp)$/i.test(p.image))throw Error('Use PNG, JPG or WebP');
 const name=i+'-'+basename(p.image);
 cpSync(resolve(dirname(input),p.image),out+'/public/'+name);p.image='./'+name;
}
writeFileSync(out+'/public/js/book.js','export const style='+JSON.stringify(style)+', book='+JSON.stringify(book,null,2)+';\n');
execFileSync(process.execPath,['tools/export-text.mjs'],{cwd:out,stdio:'inherit'});
