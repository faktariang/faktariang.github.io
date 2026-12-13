// Sprite piksel Abu Chibi (Fakta Riang)
const COL={X:'#2B1B0E',O:'#E06E1F',U:'#FFD8A8',T:'#C8A26B',t:'#9C7A45',N:'#5B3A1E',E:'#8B5E34',e:'#B3854F',J:'#23232F',j:'#15151D',K:'#1A1A1A',Q:'#2E2E2E',M:'#4A1414',k:'#141414',s:'#E7B48A',S:'#C98F63',h:'#2B2B2B',H:'#444444',c:'#21AEC9',C:'#0E7F99',w:'#FFFFFF',b:'#2B3A55',B:'#1E2A40',d:'#3A3A3A',p:'#FF9FB0',m:'#8A2E2E',r:'#E8452E',R:'#B3261E',g:'#43B649',G:'#2E8B3A',y:'#FFC531',o:'#FF8A3D',l:'#9BE3F2',f:'#F07C6A',F:'#D45A4A'};
function mk(W,H){return Array.from({length:H},()=>Array(W).fill(null))}
function abu(pose){
 const W=26,H=38,OX=3,OY=5;const g=mk(W,H);
 const S=(x,y,c)=>{x+=OX;y+=OY;if(y>=0&&y<H&&x>=0&&x<W)g[y][x]=c};
 const R=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)S(x,y,c)};
 const red=pose.red;const sk=red?'f':'s',skS=red?'F':'S';
 R(5,27,8,28,'b');R(11,27,14,28,'b');R(8,27,8,28,'B');R(14,27,14,28,'B');R(4,29,8,29,'d');R(11,29,15,29,'d');
 R(5,23,14,26,'b');R(13,23,14,26,'B');
 R(5,16,14,22,'c');R(13,16,14,22,'C');R(8,16,11,16,'w');S(9,17,'w');S(10,17,'w');
 const A=pose.arms||'idle';
 if(A==='idle'){R(3,16,4,18,'c');R(3,19,4,20,sk);R(15,16,16,18,'C');R(15,19,16,20,sk)}
 if(A==='point'){R(3,16,4,18,'c');R(3,19,4,20,sk);R(15,16,18,17,'C');R(19,16,20,17,sk);S(21,16,sk)}
 if(A==='pointL'){R(1,16,4,17,'C');R(-1,16,0,17,sk);S(-2,16,sk);R(15,16,16,18,'C');R(15,19,16,20,sk)}
 if(A==='up'){R(2,10,3,15,'c');R(2,8,3,9,sk);R(16,10,17,15,'C');R(16,8,17,9,sk);S(4,15,'c');S(15,15,'C')}
 if(A==='palm'){R(3,16,4,18,'c');R(3,19,4,20,sk);R(16,11,17,16,'C');R(15,7,18,10,sk);S(15,16,'C')}
 if(A==='palmL'){R(15,16,16,18,'C');R(15,19,16,20,sk);R(2,11,3,16,'c');R(1,7,4,10,sk);S(4,16,'c')}
 if(A==='finger'){R(3,16,4,18,'c');R(3,19,4,20,sk);R(16,11,17,16,'C');R(16,9,17,10,sk);R(17,5,17,8,sk);S(15,16,'C')}
 if(A==='fingerL'){R(15,16,16,18,'C');R(15,19,16,20,sk);R(2,11,3,16,'c');R(2,9,3,10,sk);R(2,5,2,8,sk);S(4,16,'c')}
 if(A==='thumb'){R(3,16,4,18,'c');R(3,19,4,20,sk);R(16,11,17,16,'C');R(16,9,17,10,sk);S(17,8,sk);S(15,16,'C')}
 R(4,3,15,14,sk);[[4,3],[15,3],[4,14],[15,14]].forEach(([x,y])=>S(x,y,null));R(15,4,15,13,skS);R(5,14,14,14,skS);
 S(3,8,sk);S(3,9,sk);S(16,8,skS);S(16,9,skS);
 R(4,2,15,4,'h');R(5,1,14,1,'h');R(4,5,6,5,'h');R(9,5,12,5,'h');R(14,5,15,5,'h');R(4,6,4,7,'h');R(15,6,15,7,'h');S(10,0,'h');S(11,0,'h');R(6,1,8,1,'H');
 const f=pose.face||'smile';
 if(f==='wink'){S(6,10,'k');S(7,10,'k');S(12,9,'k');S(12,10,'k')}
 else if(f==='squint'){S(6,9,'k');S(7,10,'k');S(6,11,'k');S(13,9,'k');S(12,10,'k');S(13,11,'k')}
 else if(f==='wide'){R(6,9,7,10,'k');R(12,9,13,10,'k');S(6,9,'w');S(12,9,'w')}
 else {S(7,9,'k');S(7,10,'k');S(12,9,'k');S(12,10,'k')}
 if(f!=='squint'&&f!=='sad'){const by=pose.browUp?6:7;S(6,by,'h');S(7,by,'h');S(12,by,'h');S(13,by,'h')}
 const mo=pose.mouth||0;
 if(mo===1){R(9,12,10,13,'M')}
 else if(mo===2){R(8,12,11,13,'M');S(9,13,'r');S(10,13,'r');S(8,12,'M')}
 else if(f==='smile'||f==='wink'){S(8,12,'m');S(9,13,'m');S(10,13,'m');S(11,12,'m')}
 else if(f==='o'||f==='wide'){R(9,12,10,13,'m')}
 else if(f==='flat'){S(9,12,'m');S(10,12,'m');S(11,12,'m')}
 else if(f==='sad'){S(8,13,'m');S(9,12,'m');S(10,12,'m');S(11,13,'m')}
 if(f==='sad'){S(6,7,null);S(13,7,null);S(6,8,'h');S(7,7,'h');S(12,7,'h');S(13,8,'h')}
 if(!red){S(5,11,'p');S(14,11,'p')}
 if(A==='think'){R(15,16,16,18,'C');R(15,19,16,20,sk);R(3,15,4,17,'c');R(5,14,6,15,'c');R(7,13,8,14,sk)}
 (pose.extra||[]).forEach(([x,y,c])=>S(x,y,c));
 if(pose.post)pose.post(g,S,R,sk,skS);
 if(pose.costume)pose.costume(g,S,R);
 const out=g.map(r=>r.slice());
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(g[y][x])continue;const nb=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const yy=y+b,xx=x+a;return yy>=0&&yy<H&&xx>=0&&xx<W&&g[yy][xx]&&!(pose.noOut||[]).includes(g[yy][xx])});if(nb)out[y][x]='k'}
 return out;
}
const SHIRT_FONT={A:[".X.","X.X","XXX","X.X","X.X"],B:["XX.","X.X","XX.","X.X","XX."],U:["X.X","X.X","X.X","X.X","XXX"]};
function draw(cv,g,size,ox,oy,opt={}){const c=cv.getContext('2d');
 if(!opt.noShadow){c.fillStyle='rgba(0,0,0,.14)';c.beginPath();c.ellipse(ox+13*size,oy+35.2*size,8*size,1.4*size,0,0,7);c.fill()}
 g.forEach((row,y)=>row.forEach((col,x)=>{if(!col)return;c.fillStyle=COL[col];c.fillRect(ox+x*size,oy+y*size,size+.5,size+.5)}));
 const txt=opt.shirt===undefined?'ABU':opt.shirt;
 if(txt){const k=size*0.62,w=txt.length*4-1;const x0=ox+13*size-w*k/2,y0=oy+23.4*size;
  [...txt].forEach((ch,i)=>SHIRT_FONT[ch].forEach((row,ry)=>[...row].forEach((v,rx)=>{if(v!=='X')return;const X=x0+(i*4+rx)*k,Y=y0+ry*k;c.fillStyle='#0B4E61';c.fillRect(X+k*.3,Y+k*.3,k+.4,k+.4);c.fillStyle='#FFFFFF';c.fillRect(X,Y,k+.4,k+.4)})))}
}
