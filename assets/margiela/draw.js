function plate(g,img,i,p,en){
const t=(a,b)=>en?b:a,s='Times New Roman, Songti SC, serif',f='Helvetica Neue, PingFang SC, sans-serif',m='Menlo, monospace',black='#191815',paper='#f5f3ed',neg=[0,5,9].includes(i),ink=neg?paper:black,back=neg?black:paper;
const q=Math.min(1,Math.max(0,p)),k=q*q*(3-2*q);
g.save();g.fillStyle=back;g.fillRect(0,0,1920,1080);
function word(v,x,y,z,font=f,max=1710,col=ink,a=1){g.save();g.globalAlpha=a;g.font=z+'px '+font;g.fillStyle=col;g.textBaseline='alphabetic';g.fillText(v,x,y,max);g.restore()}
function rule(x,y,w,c=ink){g.fillStyle=c;g.fillRect(x,y,w,1.5)}
function photo(n,x,y,w,h,zoom=1){if(!img.naturalWidth)return;let b=img.naturalWidth/2,u=(b-10)/zoom,r=Math.min(1,w/h)*u,l=Math.min(1,h/w)*u;g.drawImage(img,b*(n%2+.5)-r/2,b*(Math.floor(n/2)+.5)-l/2,r,l,x,y,w,h)}
const small=(v,x,y)=>word(v,x,y,24,m),title=(v,x,y,z,w)=>word(v,x,y,z,s,w);
const label=t('AI 概念图，非馆藏照片','AI STUDY    /    NOT AN ARCHIVAL PHOTO');
const frame=()=>{small('MAISON MARGIELA     /     '+t('解构研究','DECONSTRUCTION'),86,75);small(String(i+1).padStart(2,'0')+'    /    11',1642,75);rule(86,108,1748);small('REF.   '+pages[i][2],86,1015)};
if(i===0){
 photo(0,0,0,1920,1080,1);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,0,1920,1080);
 small('FASHION STUDIES    /    01',80,79);small(label,1240,79);
 title('Maison Margiela',153,603,238,1610);word(t('四针之后，如何读懂解构？','After four stitches, how do we read deconstruction?'),164,966,48,s,1500,ink,.8+.2*k)
}else if(i===1){
 frame();title(t('衣服的反面','A stitch'),96,294,102,770);title(t('留下了署名。','becomes a signature.'),96,426,102,790);
 word(t('白棉标在内，四针在外。','The label is inside. Four stitches remain outside.'),100,655,40,f,740);
 word(t('当固定的动作被认出来，匿名也有了标志。','Recognition turns a fastening into a sign.'),100,735,36,f,740,ink,k);
 photo(0,970,159,855,769);g.save();g.globalAlpha=1-k;g.fillStyle=paper;g.fillRect(1154,397,490,290);g.restore();small(t('示意   /   内侧到外侧','DIAGRAM   /   INSIDE TO OUTSIDE'),972,982);small(label,972,1020)
}else if(i===2){
 frame();small('ALISON GILL     /     FASHION THEORY     /     1998',92,216);
 title(t('看见毛边，','A raw edge'),91,448,165,1660);title(t('就能说是解构吗？','is not enough.'),90,650,165,1670);
 rule(92,759,1736);word(t('我的判断标准','MY TEST'),92,852,34);word(t('原来隐藏了什么？','What was hidden?'),548,856,50,s,630);
 word(t('它怎样被改变？','What changed?'),1220,856,50,s,590,ink,k)
}else if(i===3){
 photo(1,0,0,972,1080);small('       TAILORING                         04 / 11',1040,88);rule(1040,124,790);
 title(t('省道与肩线','Dart & shoulder'),1038,327,104,785);
 small('1989    /    PALAIS GALLIERA',1042,483);word(t('外露省道让收量的位置可见。','A visible dart shows where fabric is taken in.'),1042,551,38,f,766);
 word('1990–91    /    THE MET',1042,688,24,m,750,ink,k);
 word(t('收窄的垫肩重新界定上身比例。','Narrow padding redraws the upper body.'),1042,757,38,f,765,ink,k);
 small(label,1040,938);small('REF. 04, 05    /    '+t('两件不同的馆藏','TWO DISTINCT OBJECTS'),1040,996)
}else if(i===4){
 frame();title(t('肩线的构造','Anatomy of a shoulder'),85,250,88,1390);
 const shape=(d,x,y,c)=>{g.save();g.translate(x,y);g.lineWidth=2.4;g.strokeStyle=ink;g.fillStyle=c;if(typeof Path2D==='undefined'){g.restore();return}let path=new Path2D(d);g.fill(path);g.stroke(path);g.restore()};
 g.save();g.translate(928,330);
 shape('M-90 0 Q-60 71 20 62 L241 131 Q147 236 242 298 L211 462 L236 547 L-85 547 Z',-320*k,0,'#e4e0d6');
 shape('M240 131 Q313 145 327 262 L418 535 L303 556 L242 298 Q147 236 240 131Z',251*k,0,'#cecabf');
 shape('M25 61 Q141 52 242 130 L225 165 Q133 115 25 84Z',0,-64*k,'#999184');
 g.restore();word(t('前片','Front'),186,560,44,s);rule(185,592,255);word(t('肩垫','Shoulder pad'),1030,316,34,f,250,ink,k);
 word(t('衣袖','Sleeve'),1654,558,42,s);rule(1587,592,188);small(t('裁剪原理示意，非原版纸样','SCHEMATIC   /   NOT AN ORIGINAL PATTERN'),975,1015)
}else if(i===5){
 photo(2,879,0,1041,1080);small('1997   /   STUDY FOR A DRESS     06 / 11',76,85);
 title('42',68,482,405,670);word(t('谁的尺码？','Whose size?'),85,615,84,s);
 word(t('裁缝给人台穿衣。','The tailor dresses the form.'),87,758,41,f,740);
 word(t('现在，人穿上了人台。','Now the wearer puts on the form.'),87,830,41,f,745,ink,k);
 small('REF. 06',84,960);small(label,84,1006)
}else if(i===6){
 frame();small('ARTISANAL    /    PALAIS GALLIERA    /    PL. 03',92,220);
 title('1950s',92,525,204,696);title('1991',1102,525,204,680);
 rule(92,590,1720);word(t('舞会裙','Ball gown'),96,700,68,s);word(t('背心','Waistcoat'),1105,700,68,s,690,ink,k);
 word(t('同一批材料，从礼服改作背心。','The same material moves from gown to waistcoat.'),92,899,48,s,1710,ink,k)
}else if(i===7){
 photo(3,0,0,932,1080);small('08   /   11          TABI     /     1989',1020,87);rule(1020,120,808);
 title('Tabi',1014,427,225,770);word(t('分趾就是解构吗？','Is a split toe enough?'),1020,572,70,s,795);
 word(t('日本足袋已经有分趾。','Japanese tabi socks already split the toe.'),1022,713,36,f,786);
 word(t('这里还发生了从袜到靴的转译。','The shift from sock to boot matters.'),1022,780,36,f,784,ink,k);
 small(label,1020,950);small('REF. 07, 02',1020,1005)
}else if(i===8){
 frame();title(t('每件作品，改变了什么？','What changed?'),87,287,103,1700);
 const rows=en?[['Object','Operation','Reading'],['Dart','Leave the seam visible','Shaping becomes legible'],['Dress form','Wear a studio tool','The ideal body is constructed'],['Ball gown','Cut a waistcoat','An earlier use survives'],['Tabi','Translate sock to boot','A limit to the argument']]:[['对象','操作','我的解读'],['省道','让缝线外露','塑形过程变得可读'],['人台','将制衣工具穿在身上','理想比例也由人制定'],['舞会裙','把旧裙改为背心','材料保留上一段用途'],['Tabi','把分趾从袜移到靴','转译未必等于解构']];
 rows.forEach((r,j)=>{let y=394+j*127;rule(89,y+35,1735);r.forEach((v,l)=>word(v,[94,551,1180][l],y,j?44:30,j?s:f,[421,587,644][l],ink,j===4?k:1))})
}else if(i===9){
 photo(0,0,0,1920,1080);small('10   /   11      REF. 01, 03',83,79);small(label,1210,79);
 word(t('如果四针已经成了标志，','If four stitches are a logo,'),545,516,66,s,844);
 word(t('匿名还可能吗？','can a garment stay anonymous?'),545,619,66,s,836,ink,k)
}else{
 small('11   /   11',1660,83);title(t('文献与图像','Sources & images'),80,147,91,1440);
 refs.forEach(([a,b],j)=>{let y=257+j*96;rule(87,y-58,1735);small('0'+(j+1),91,y);word(a,236,y,32,f,675);word(b,960,y,34,s,849)});
 rule(87,874,1735);word(t('图像说明　AI 概念图与自建三维模型仅作教学示意。馆藏记录见 04、05、06。','AI studies and two 3D models illustrate the argument. See 04–06 for museum records.'),92,947,33,f,1710);small(t('离线版点选文献行可联网查阅原文','SELECT A ROW IN THE OFFLINE EDITION TO OPEN THE SOURCE'),92,1016)
}
g.restore()
}
