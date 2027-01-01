
const $=id=>document.getElementById(id),W=1080,H=1920,c=$('c'),x=c.getContext('2d');
const PAL={neon:['#4df3ff','#ff4d8d','#ffd23f','#6dff6d','#b77bff','#ff8a3d'],sunset:['#ff5e5b','#ff9f1c','#ffd23f','#f72585','#b5179e'],ocean:['#00e5ff','#4895ef','#4361ee','#2ec4b6','#80ffdb'],mono:['#ff3b6b']};
let ALL=[],T=[],CAM=[],map,N=0,total=0,days=0,job=0,busy=false;
const say=t=>$('s').textContent=$('s2').textContent=t,lock=v=>{busy=v;document.querySelectorAll('select,input,button:not(#close):not(#open)').forEach(e=>e.disabled=v)};
const script=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>{e.remove();no(Error('a library failed to load, check your connection'))};document.head.append(e)});
const LL=s=>{if(!s)return null;if(typeof s=='object'){if(s.latLng)return LL(s.latLng);return s.latitudeE7!=null?[s.latitudeE7/1e7,s.longitudeE7/1e7]:null}const m=String(s).match(/-?\d+(\.\d+)?/g);return m&&m.length>1?[+m[0],+m[1]]:null};
const dist=(a,b)=>{const r=Math.PI/180,h=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;return 12742*Math.asin(Math.sqrt(h))};
function parse(d){const segs=Array.isArray(d)?d:d.semanticSegments||d.timelineObjects;if(!segs)throw Error('unrecognised format');
 const path=[];for(const s of segs)for(const p of s.timelinePath||[]){const t=p.time?Date.parse(p.time):Date.parse(s.startTime)+6e4*p.durationMinutesOffsetFromStartTime,ll=LL(p.point);if(ll&&t)path.push([t,ll])}
 path.sort((a,b)=>a[0]-b[0]);const after=t=>{let l=0,h=path.length;while(l<h){const m=l+h>>1;path[m][0]<=t?l=m+1:h=m}return l};
 const out=[];for(const s of segs){const a=s.activity||s.activitySegment;if(!a)continue;const st=s.startTime||a.duration?.startTimestamp,en=s.endTime||a.duration?.endTimestamp;
  const A=LL(a.start||a.startLocation),B=LL(a.end||a.endLocation);if(!st||!A||!B)continue;
  const t0=Date.parse(st),t1=Date.parse(en),mid=(a.waypointPath?.waypoints||[]).map(p=>[p.latE7/1e7,p.lngE7/1e7]);
  if(!mid.length)for(let i=after(t0);i<path.length&&path[i][0]<t1;i++)mid.push(path[i][1]);
  let q=[A,...mid,B];const step=Math.ceil(q.length/50);q=q.filter((_,i)=>i%step==0||i==q.length-1);
  const k=(+(a.distanceMeters??a.distance)||dist(A,B)*1000)/1000,h=(t1-t0)/36e5;
  if(k<.3||!(h>0)||k/h>1100)continue;out.push({d:st.slice(0,10),t:t0,k,ll:q})}
 return out.sort((a,b)=>a.t-b.t)}
function keys(){const n=+$('mode').value,list=[...new Set(ALL.map(t=>t.d.slice(0,n)))].reverse();$('key').hidden=!n;$('key').replaceChildren(...(n?list:['']).map(v=>new Option(v,v)))}
const fit=list=>{let a=1e9,b=1e9,d=-1e9,e=-1e9;for(const t of list){a=Math.min(a,t.box[0]);b=Math.min(b,t.box[1]);d=Math.max(d,t.box[2]);e=Math.max(e,t.box[3])}
 return[(a+d)/2,(b+e)/2,Math.max(2,Math.min(15,Math.log2(Math.min(820/256/Math.max(d-a,1e-9),1100/256/Math.max(e-b,1e-9)))))]};
const idx=g=>{let l=0,h=T.length-1;while(l<h){const m=l+h>>1;T[m].e<g?l=m+1:h=m}return l};
function prepare(){const n=+$('mode').value;let prev=null;
 T=ALL.filter(t=>!n||t.d.startsWith($('key').value)).map(t=>{const q=t.ll.map(([la,lo])=>{let u=(lo+180)/360;if(prev!=null)u+=Math.round(prev-u);prev=u;return[u,.5-Math.log(Math.tan(Math.PI/4+la*Math.PI/360))/(2*Math.PI)]});
  const us=q.map(p=>p[0]),vs=q.map(p=>p[1]);return{...t,q,box:[Math.min(...us),Math.min(...vs),Math.max(...us),Math.max(...vs)],w:1+Math.sqrt(t.k)}});
 const ws=T.reduce((a,t)=>a+t.w,0);let acc=0;total=0;for(const t of T){t.b=total;total+=t.k;t.s=acc/ws;acc+=t.w;t.e=acc/ws}
 days=new Set(T.map(t=>t.d)).size;const fps=+$('fps').value,run=(+$('dur').value-3)*fps;N=+$('dur').value*fps;
 const all=fit(T),k=1-Math.pow(.05,1/fps);let cam=fit([T[0]]);CAM=[];
 for(let f=0;f<N;f++){const g=f/run,tg=g<1?fit(T.slice(idx(g),idx(Math.min(1,g+.03))+1)):all;cam=cam.map((v,i)=>v+(tg[i]-v)*k);CAM.push(cam)}CAM[N-1]=all}
const view=([u,v,z])=>({center:[u*360-180,Math.atan(Math.sinh(Math.PI*(1-2*v)))*180/Math.PI],zoom:z-1});
const idle=()=>new Promise(r=>{if(!map||map.areTilesLoaded&&map.areTilesLoaded())return r();let done=false;const fin=()=>{if(!done){done=true;r()}};map.once('idle',fin);map.once('render',()=>{if(map.areTilesLoaded())fin()});setTimeout(fin,1200);map.triggerRepaint()});
const put=(s,px,py,sz,col,al='left',wt=700)=>{s=String(s);const mw=al=='center'?960:al=='right'?Math.max(120,px-48):Math.max(120,W-px-48);let z=sz;x.font=`${wt} ${z}px system-ui`;const w=x.measureText(s).width;if(w>mw)z=Math.max(18,Math.floor(z*mw/w));x.font=`${wt} ${z}px system-ui`;x.fillStyle=col;x.textAlign=al;x.textBaseline='alphabetic';x.fillText(s,px,py)};
function trail(P,col,live,age,f,light){const k=$('trail').value,path=(dx=0,dy=0,j=0)=>{x.beginPath();P.forEach(([a,b],i)=>{const n=j?Math.sin(i*12.9+j)*j:0;i?x.lineTo(a+dx+n,b+dy-n):x.moveTo(a+dx+n,b+dy-n)})},st=(w,al=1,c=col)=>{x.lineWidth=w;x.globalAlpha=al;x.strokeStyle=c;x.stroke()};
 x.lineCap=x.lineJoin='round';path();
 if(k=='glow'){x.globalCompositeOperation=light?'source-over':'lighter';for(const[w,a]of live?[[24,.25],[10,.7],[4,1]]:[[10,.12],[3,.8]])st(w,a)}
 else if(k=='road'){st(live?16:9,1,light?'#14213d':'#fff');st(live?9:4)}
 else if(k=='dash'){x.setLineDash([20,16]);x.lineDashOffset=-f*1.5;st(live?9:4)}
 else if(k=='dots'){x.setLineDash([0,live?22:15]);x.lineDashOffset=-f;st(live?15:8)}
 else if(k=='comet'){st(2,.25);if(age<12){const n=P.length;for(let i=1;i<n;i++){const q=i/n;x.beginPath();x.moveTo(...P[i-1]);x.lineTo(...P[i]);st(2+q*18*(1-age/12),q*(1-age/12))}}}
 else if(k=='sketch'){for(const j of[3,7]){path(0,0,j);st(2.5,.85)}}
 else{path(0,14);st(12,.45,'#000');path();st(11);st(3,.7,'#fff')}
 x.setLineDash([]);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
function marker(P,ink,f){const[a,b]=P.at(-1),[c0,d]=P.at(-2)||P.at(-1);x.save();x.translate(a,b);x.fillStyle=ink;x.beginPath();
 if(['road','ribbon','dash'].includes($('trail').value)){x.rotate(Math.atan2(b-d,a-c0));x.moveTo(24,0);x.lineTo(-16,17);x.lineTo(-7,0);x.lineTo(-16,-17);x.fill()}
 else{x.arc(0,0,10,0,7);x.fill();x.strokeStyle=ink;x.lineWidth=3;x.globalAlpha=1-f%40/40;x.beginPath();x.arc(0,0,12+f%40,0,7);x.stroke()}x.restore()}
const SL=7;
function recap(f,alpha){const p=Math.min(SL-1e-6,f/(N-1)*SL),i=f>=N-1?SL-1:Math.floor(p),r=f>=N-1?1:p-i,e=1-Math.pow(1-Math.min(1,r*2),3),sk=$('skin').value,cols=PAL[$('pal').value];
 const nf=v=>Math.round(v).toLocaleString('en-US'),sum=(key)=>{const o={};T.forEach(t=>o[key(t)]=(o[key(t)]||0)+t.k);return o};
 const M=Object.entries(sum(t=>t.d.slice(0,7))),wd=sum(t=>new Date(t.d+'T12:00').getDay()),D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],bd=Object.entries(wd).sort((a,b)=>b[1]-a[1])[0],top=T.reduce((a,t)=>t.k>a.k?t:a),bm=[...M].sort((a,b)=>b[1]-a[1])[0];
 const[kick,big,sub,viz]=[[$('title').value,'Recap',T[0].d+' to '+T.at(-1).d,'all'],['You covered',nf(total*e),'km · '+(total/40075*100).toFixed(1)+'% around Earth','ring'],['You made',nf(T.length*e),'trips on '+days+' days','dots'],['Your longest trip',(top.k*e).toFixed(1),'km on '+top.d,'one'],['Your biggest month',new Date(bm[0]+'-15').toLocaleString('en-US',{month:'long'}),nf(bm[1])+' km','bars'],['You move most on',D[bd[0]],nf(bd[1])+' km in total','week'],[$('title').value,nf(total),'km · '+T.length+' trips · '+days+' days','all']][i];
 const dark=['orbit','synth','pop'].includes(sk),ink=sk=='pop'?'#fff':dark?'#f4f6ff':'#17130f',ac=sk=='news'?'#c0261c':sk=='ticket'?'#1d4ed8':cols[i%cols.length];
 const line=(x0,y0,x1,y1,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke()},rect=(a,b,w,h,c,rad=0)=>{x.fillStyle=c;x.beginPath();x.roundRect(a,b,w,h,rad);x.fill()};
 const fit2=(s,px,py,sz,c,al,font='system-ui',max=920)=>{x.font=`800 ${sz}px ${font}`;x.fillStyle=c;x.textAlign=al;x.fillText(s,px,py,max)};
 x.clearRect(0,0,W,H);x.globalCompositeOperation='source-over';
 if(!alpha){if(sk=='pop'){rect(0,0,W,H,['#3b1cff','#e8265a','#0b7a5c','#14082b','#b84a00','#6a1fb0','#14082b'][i]);x.globalAlpha=.13;for(let k=0;k<9;k++)fit2((kick+'  ').repeat(4),(k%2?-1:1)*(f*3%700)-200,130+k*220,170,'#fff','left','system-ui',1e5);x.globalAlpha=1}
  else if(sk=='synth'){rect(0,0,W,H,'#150a2e');const g=x.createLinearGradient(0,800,0,1250);g.addColorStop(0,'#ffd23f');g.addColorStop(1,'#ff2e88');x.fillStyle=g;x.beginPath();x.arc(540,1250,380,Math.PI,0);x.fill();for(let k=0;k<7;k++)rect(100,1000+k*38,880,4+k*2,'#150a2e');rect(0,1250,W,670,'#0d0620');for(let k=-9;k<=9;k++)line(540+k*30,1250,540+k*240,H,3,'#ff2e88');for(let k=0;k<10;k++){const q=((k+f/30%1)/10)**2;line(0,1250+q*670,W,1250+q*670,3,'#ff2e88')}}
  else if(sk=='orbit'){rect(0,0,W,H,'#050816');for(let k=0;k<140;k++)rect((k*397)%W,(k*733)%H,3,3,`rgba(255,255,255,${.2+.5*Math.abs(Math.sin(f/20+k))})`);for(let k=1;k<5;k++){const R=130*k,a=f/90/k*3+k;x.strokeStyle='#ffffff22';x.lineWidth=2;x.beginPath();x.arc(540,1180,R,0,7);x.stroke();rect(540+R*Math.cos(a)-12,1180+R*Math.sin(a)-12,24,24,cols[k%cols.length],12)}}
  else if(sk=='ticket'){rect(0,0,W,H,'#1d4ed8');rect(60,180,960,1560,'#fbfaf5',40);for(const yy of[1400]){rect(30,yy-30,60,60,'#1d4ed8',30);rect(990,yy-30,60,60,'#1d4ed8',30);x.setLineDash([16,14]);line(110,yy,970,yy,4,'#999');x.setLineDash([])}let bx=130;for(let k=0;bx<950;k++){const w=4+(k*7%13);rect(bx,1500,w,150,'#17130f');bx+=w+8}}
  else{rect(0,0,W,H,'#f1ede2');line(60,170,1020,170,10,'#17130f');line(60,190,1020,190,3,'#17130f');fit2('THE TRAVEL TIMES',540,140,84,'#17130f','center','Georgia,serif');line(60,1760,1020,1760,3,'#17130f')}}
 for(let k=0;k<SL;k++)rect(70+k*136,60,124,8,k<=i?(sk=='news'?'#c0261c':'#fff'):'#8886',4);
 const mid=['synth','orbit','ticket'].includes(sk),px=mid?540:100,al=mid?'center':'left',font=sk=='news'?'Georgia,serif':sk=='ticket'?'ui-monospace,monospace':'system-ui',rise=(1-e)*80;
 fit2(kick,px,330+rise,52,ink,al,font,840);fit2(big,px,540+rise,typeof big=='string'&&big.length>6?150:220,ac,al,font,860);fit2(sub,px,668+rise,40,ink,al,font,840);
 const grow=Math.min(1,r*1.6);
 if(viz=='all'){const q=f>=N-1?1:Math.min(1,r*1.4),y0=sk=='ticket'?1330:1640,y1=sk=='ticket'?780:760,ty=y0+(y1-y0)*q,X=380;
  line(X,y0,X,y1,6,'#8884');trail([[X,y0],[X,ty]],ac,true,0,f,!dark);
  let acc=0;M.forEach(([m,v])=>{const s=acc/total;acc+=v;if(s<=q){const yy=y0+(y1-y0)*s;line(X-22,yy,X+22,yy,5,ink);if(M.length<=12||m.slice(5)=='01')fit2(new Date(m+'-15').toLocaleString('en-US',{month:'short'}),X-50,yy+12,34,ink,'right',font,220)}});
  rect(X-14,ty-14,28,28,ink,14);fit2(nf(total*q)+' km',X+60,ty+26,76,ink,'left',font,560)}
 if(viz=='one'){const q=f>=N-1?1:grow,ex=150+780*q;line(150,1060,930,1060,6,'#8884');trail([[150,1060],[ex,1060]],ac,true,0,f,!dark);
  rect(136,1046,28,28,ink,14);rect(ex-14,1046,28,28,ink,14);fit2(nf(top.k*q)+' km',540,1180,90,ink,'center',font)}
 if(viz=='ring'){x.lineCap='round';for(let k=0;k<72;k++){const a=k/72*6.283-1.57,on=k/72<grow;line(540+Math.cos(a)*250,1060+Math.sin(a)*250,540+Math.cos(a)*(on?350+25*Math.sin(f/9+k):280),1060+Math.sin(a)*(on?350+25*Math.sin(f/9+k):280),12,on?cols[k%cols.length]:'#8885')}}
 if(viz=='dots'){const n=Math.min(T.length,400),c=Math.ceil(Math.sqrt(n*1.3));for(let k=0;k<n*grow;k++)rect(150+(k%c)*780/c,760+Math.floor(k/c)*780/c,560/c,560/c,cols[k%cols.length],sk=='news'?0:99)}
 if(viz=='bars'||viz=='week'){const V=viz=='week'?D.map((n,k)=>[n.slice(0,3),wd[k]||0]):M.slice(-12).map(([m,v])=>[m.slice(5),v]),mx=Math.max(...V.map(v=>v[1])),w=840/V.length;V.forEach(([n,v],k)=>{const hh=500*v/mx*Math.min(1,Math.max(0,grow*2-k/V.length));rect(120+k*w+6,1300-hh,w-12,hh,v==mx?ac:'#8888',sk=='news'?0:18);fit2(n,120+k*w+w/2,1350,30,ink,'center',font,w)})}
 fit2('Trailreel',px,1840,34,sk=='ticket'?'#fff':ink,al,font)}
function frame(lay,o){const{num,when,info,title,col,ink,bg,km}=o,rect=(a,b,w,h,c,r=0)=>{x.fillStyle=c;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
 if(lay=='porthole'){x.fillStyle=`rgb(${bg})`;x.beginPath();x.rect(0,0,W,H);x.moveTo(1040,930);x.arc(540,930,500,0,6.2832,true);x.fill('evenodd');x.strokeStyle=col;x.lineWidth=10;x.beginPath();x.arc(540,930,520,-1.57,-1.57+6.283*o.g);x.stroke();put(title,540,240,64,ink,'center');put(num,540,1650,150,ink,'center',800);put(when,540,1730,36,col,'center')}
 if(lay=='postcard'){x.fillStyle='#f7f1e3';x.beginPath();x.rect(0,0,W,H);x.rect(60,300,960,1260);x.fill('evenodd');put('Greetings from the road',540,180,64,'#17130f','center');put(title,540,250,40,'#a33','center');put(num,70,1710,130,'#17130f');put(when,74,1790,34,'#555');x.setLineDash([10,8]);x.strokeStyle='#a33';x.lineWidth=6;x.strokeRect(830,1600,180,220);x.setLineDash([]);put('✈',920,1745,100,'#a33','center')}
 if(lay=='dash'){rect(40,1300,1000,560,`rgba(${bg},.9)`,60);x.lineCap='butt';for(let k=0;k<40;k++){const a=Math.PI+k/39*Math.PI;x.strokeStyle=k/39<=o.g?col:'#8885';x.lineWidth=46;x.beginPath();x.arc(540,1700,300,a,a+.055);x.stroke()}put(num,540,1690,100,ink,'center');put(when,540,1765,32,col,'center');put(info,540,1825,30,ink,'center',500);put(title,60,140,56,ink)}
 if(lay=='film'){for(const y of[0,1620]){rect(0,y,W,300,'#0c0c0c');for(let k=0;k<12;k++){rect((k*100-o.f*4%100),y+(y?240:20),56,40,'#eee',8)}}put(title,60,190,60,'#fff');put(when,60,250,34,col);put(num,60,1770,130,'#fff')}
 if(lay=='big'){x.save();x.translate(150,1800);x.rotate(-Math.PI/2);put(num,0,0,210,ink,'left',900);x.restore();x.save();x.translate(1030,120);x.rotate(Math.PI/2);put(title+'  '+when,0,0,40,col);x.restore()}}
function draw(f,alpha){if($('layout').value=='recap')return recap(f,alpha);const[u,v,z]=CAM[f],S=256*2**z,X=a=>(a-u)*S+W/2,Y=b=>(b-v)*S+H/2,light=!/^dark|invert/.test($('style').value),ink=light&&!alpha?'#0b1220':'#fff',bg=light&&!alpha?'255,255,255':'7,16,30',cols=PAL[$('pal').value],lay=$('layout').value;
 x.clearRect(0,0,W,H);if(!alpha){x.filter=$('style').value.split('|')[1]||'none';x.drawImage(map.getCanvas(),0,0,W,H);x.filter='none'}
 const g=Math.min(1,f/(N-3*$('fps').value)),cur=g<1?idx(g):T.length-1;let km=total,head;x.lineCap=x.lineJoin='round';x.globalCompositeOperation=light?'source-over':'lighter';
 for(let i=0;i<=cur;i++){const t=T[i],live=g<1&&i==cur,h=live?Math.max(0,(g-t.s)/(t.e-t.s)):1,m=(t.q.length-1)*h,n=Math.floor(m),pts=t.q.slice(0,n+1);
  if(n<t.q.length-1){const a=t.q[n],b=t.q[n+1];pts.push([a[0]+(b[0]-a[0])*(m-n),a[1]+(b[1]-a[1])*(m-n)])}
  if(live){km=t.b+t.k*h;head=pts.at(-1)}
  const P=pts.map(([a,b])=>[X(a),Y(b)]).filter((p,i,arr)=>!i||i==arr.length-1||Math.hypot(p[0]-arr[i-1][0],p[1]-arr[i-1][1])>2.5);trail(P,cols[i%cols.length],live,cur-i,f,light);if(live)head=P}
 x.globalCompositeOperation='source-over';if(head)marker(head,ink,f);
 const num=Math.round(km).toLocaleString('en-US')+' km',a=T[g<1?cur:0].d,z2=T.at(-1).d,when=g<1||a==z2?a:a+' — '+z2,info=(g<1?cur+1:T.length)+(T.length==1?' trip · ':' trips · ')+days+(days==1?' day':' days'),title=$('title').value,col=cols[cur%cols.length];
 const panel=(py,h,r=48,px=48)=>{x.fillStyle=`rgba(${bg},.85)`;x.beginPath();x.roundRect(px,py,W-2*px,h,r);x.fill()};
 if(lay=='card'){panel(90,150);put(title,96,185,56,ink,'left',800);panel(1410,380);put(when,96,1490,36,col);put(num,96,1640,140,ink,'left',800);put(info,96,1720,36,ink,'left',500)}
 else if(lay=='minimal'){x.shadowColor=light&&!alpha?'#fff':'#000';x.shadowBlur=18;put(num,W/2,220,130,ink,'center',800);put(when,W/2,290,38,ink,'center',500);x.shadowBlur=0}
 else if(lay=='poster'){panel(1320,600,0,0);x.fillStyle=col;x.fillRect(72,1370,140,10);put(title.toUpperCase(),72,1480,72,ink,'left',900);put(num,72,1650,170,col,'left',900);put(when,72,1730,38,ink);put(info,72,1790,34,ink,'left',500)}
 else frame(lay,{num,when,info,title,col,ink,bg,g,f});
 x.fillStyle=`rgba(${bg},.8)`;x.fillRect(0,1876,W,44);put('OpenFreeMap © OpenMapTiles · Data © OpenStreetMap contributors',W/2,1906,20,ink,'center',400)}
const move=f=>{map.jumpTo(view(CAM[f]));map.redraw()};
const blank=()=>{const k=document.createElement('canvas'),g=k.getContext('2d');k.width=9;k.height=16;g.fillStyle='#17213a';g.fillRect(0,0,9,16);return{offline:true,jumpTo(){},redraw(){},setStyle(){},on(e,f){setTimeout(f)},off(){},triggerRepaint(){},areTilesLoaded:()=>true,getCanvas:()=>k}};
async function initMap(){try{await loadMap()}catch(e){map=blank()}}
async function loadMap(){if(!map){await script('https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js');
 const el=document.createElement('div');el.style.cssText=`position:fixed;left:-20000px;top:0;width:${W}px;height:${H}px`;document.body.append(el);
 const m=new maplibregl.Map({container:el,style:'https://tiles.openfreemap.org/styles/'+$('style').value.split('|')[0],interactive:false,attributionControl:false,preserveDrawingBuffer:true,pixelRatio:1,fadeDuration:0});
 await new Promise((ok,no)=>{m.once('load',ok);setTimeout(()=>no(Error('the map is not responding')),30000)});map=m;map.style_=$('style').value.split('|')[0]}
 else if(!map.offline&&map.style_!=$('style').value.split('|')[0]){map.style_=$('style').value.split('|')[0];map.setStyle('https://tiles.openfreemap.org/styles/'+map.style_);await idle()}}
async function guard(fn){job++;if(busy)return;lock(true);try{await fn()}catch(e){say('Error: '+e.message)}lock(false);$('file').disabled=false}
async function refresh(){if(!ALL.length)return;prepare();$('seek').max=N-1;$('seek').value=N-1;say('Loading map…');await initMap();map.jumpTo(view(CAM[N-1]));await idle();draw(N-1);say(map.offline?'Map unavailable: open this page in Chrome with internet, then reload':'Ready: '+T.length+' trips')}
let slides=0;
const step=async(v,t)=>{$('bar').value=v;$('ls').textContent=t+' '+v+'%';await new Promise(r=>setTimeout(r,60))};
const read=f=>new Promise((ok,no)=>{const r=new FileReader();r.onprogress=e=>step(Math.round(e.loaded/e.total*40),'Reading file');r.onload=()=>ok(r.result);r.onerror=()=>no(Error('could not read the file'));r.readAsText(f)});
function slideshow(){const k=document.createElement('canvas');k.width=360;k.height=640;const imgs=[1,2,3,4,5].map(i=>{recap(Math.floor((i+.8)/SL*(N-1)),false);k.getContext('2d').drawImage(c,0,0,360,640);return k.toDataURL('image/jpeg',.8)});
 let i=0;const img=$('slide');img.src=imgs[0];img.hidden=false;clearInterval(slides);slides=setInterval(()=>{img.style.opacity=0;setTimeout(()=>{img.src=imgs[++i%imgs.length];img.style.opacity=1},350)},1800)}
$('file').onchange=async()=>{const f=$('file').files[0];if(!f||busy)return;job++;lock(true);document.body.dataset.screen='load';for(const id of['next','again','slide'])$(id).hidden=true;clearInterval(slides);$('lt').textContent='Building your preview';
 try{await step(0,'Reading file');const text=await read(f);await step(45,'Finding your trips');const list=parse(JSON.parse(text));if(!list.length)throw Error('no trips found in this file');
  ALL=list;$('mode').value=0;keys();prepare();$('seek').max=N-1;$('seek').value=N-1;await step(65,'Drawing your preview');slideshow();await step(80,'Loading the map');await initMap();
  await step(100,map.offline?'Map unavailable, recap still works.':'Ready.');$('lt').textContent=T.length+' trips found';$('next').hidden=false}
 catch(e){$('lt').textContent='Import failed';$('ls').textContent=e.message;$('again').hidden=false}
 lock(false);$('file').value=''};
$('next').onclick=()=>{clearInterval(slides);document.body.dataset.screen='tpl'};$('again').onclick=()=>document.body.dataset.screen='home';
for(const id of['mode','key','title','skin','trail','layout','style','pal','dur','fps'])$(id).onchange=()=>guard(async()=>{if(id=='mode')keys();await refresh()});
$('play').onclick=()=>{if(!CAM.length||!map)return;const id=++job,fps=+$('fps').value;let to,last=-1;const step=async now=>{if(id!=job)return;to??=now;const f=Math.min(N-1,Math.floor((now-to)*fps/1000));if(f!=last){last=f;move(f);await new Promise(r=>{let d=false;const fin=()=>{if(!d){d=true;r()}};map.once('render',fin);setTimeout(fin,120)});if(id!=job)return;draw(f);$('seek').value=f}if(f<N-1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const save=(blob,ext)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='trailreel.'+ext;a.click();window._last={blob,ext,url:a.href};if(window._done)window._done(ext);setTimeout(()=>URL.revokeObjectURL(a.href),600000)};
async function video(){const fps=+$('fps').value;if(!window.VideoEncoder)throw Error('video export needs a recent version of Chrome');
 if(!window.Mp4Muxer)await script('https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.js');
 const cfg={codec:'avc1.64002a',width:W,height:H,bitrate:12e6,framerate:fps};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw Error('this device cannot encode 1080×1920 video');
 const mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H},fastStart:'in-memory'});let err;
 const enc=new VideoEncoder({output:(a,m)=>mux.addVideoChunk(a,m),error:e=>err=e});enc.configure(cfg);
 for(let f=0;f<N;f++){if(err)throw err;{const cam=CAM[f],lc=window._lc;if(!lc||Math.abs(lc[0]-cam[0])>1e-9||Math.abs(lc[1]-cam[1])>1e-9||Math.abs(lc[2]-cam[2])>1e-9||!map.areTilesLoaded()){map.jumpTo(view(cam));if(!map.areTilesLoaded())await idle();map.redraw();window._lc=cam}draw(f)}
  const v=new VideoFrame(c,{timestamp:Math.round(f*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(v,{keyFrame:f%(fps*2)==0});v.close();
  while(enc.encodeQueueSize>10)await new Promise(r=>setTimeout(r,5));if(f%10==0){say('Rendering video '+Math.round(f/N*100)+'%');await new Promise(r=>setTimeout(r))}}
 await enc.flush();if(err)throw err;mux.finalize();save(new Blob([mux.target.buffer],{type:'video/mp4'}),'mp4');say('Video saved')}
for(const b of document.querySelectorAll('[data-x]'))b.onclick=()=>guard(async()=>{if(!CAM.length||!map)throw Error('import a file first');const k=b.dataset.x;if(k=='mp4')return video();
 map.jumpTo(view(CAM[N-1]));await idle();map.redraw();draw(N-1,k=='alpha');const blob=await new Promise(r=>c.toBlob(r,k=='jpg'?'image/jpeg':'image/png',.93));save(blob,k=='jpg'?'jpg':'png');say('Image saved')});

for(const id of['layout','skin','style','pal','trail']){const s=$(id),box=document.createElement('div');box.className='chips';s.hidden=true;s.after(box);
 for(const o of s.options){const b=document.createElement('button');b.type='button';b.textContent=o.text;b.dataset.v=o.value;b.setAttribute('aria-pressed',o.selected);b.onclick=()=>{if(busy)return;s.value=o.value;[...box.children].forEach(e=>e.setAttribute('aria-pressed',e==b));s.onchange()};box.append(b)}}
$('home').ondragover=e=>e.preventDefault();$('home').ondrop=e=>{e.preventDefault();if(busy)return;$('file').files=e.dataTransfer.files;$('file').onchange()};
const show=v=>document.body.dataset.screen=v;
for(const[name,l,m,pl,sk='pop',tr='glow']of[['Neon Night','card','dark','neon'],['Sunset Poster','poster','dark','sunset'],['Light Atlas','minimal','positron','ocean'],['Postcard','card','liberty','mono'],['Recap Story','recap','dark','neon'],['Boarding Pass','recap','positron','ocean','ticket','dash'],['Synthwave','recap','dark','neon','synth'],['Blueprint','porthole','positron|invert(1) sepia(1) saturate(4) hue-rotate(175deg)','ocean','pop','sketch'],['Road Movie','film','dark','sunset','pop','comet']]){
 const b=document.createElement('button'),bg=m=='dark'?'#223049':m=='positron'?'#dfe3e6':'#bfe0a8';
 b.innerHTML=`<svg viewBox="0 0 100 100" style="background:${bg};border-radius:8px"><path stroke="${PAL[pl][0]}" d="M8 80 C35 75 25 30 55 38 S75 70 92 18"/><path stroke="${PAL[pl][1]||PAL[pl][0]}" d="M12 25 Q50 20 55 60 T90 82"/></svg>${name}`;
 b.onclick=()=>guard(async()=>{for(const[id,v]of[['layout',l],['style',m],['pal',pl],['skin',sk],['trail',tr]]){$(id).value=v;$(id).nextElementSibling.querySelectorAll('button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.v==v))}show('edit');await refresh()});$('grid').append(b)}
const tabs=[...document.querySelectorAll('nav button')];tabs.forEach((b,i)=>b.onclick=()=>{tabs.forEach((t,j)=>t.setAttribute('aria-selected',i==j));document.querySelectorAll('.tab').forEach((t,j)=>t.classList.toggle('on',i==j))});
$('back').onclick=()=>{job++;show('tpl')};$('open').onclick=()=>{if(!busy)job++;$('sheet').hidden=false};$('close').onclick=()=>$('sheet').hidden=true;
$('seek').oninput=()=>{job++;if(!map||busy)return;const f=+$('seek').value;move(f);let d=false;const fin=()=>{if(!d){d=true;draw(f)}};map.once('render',fin);setTimeout(fin,120)};

;

/* Tambahan 5 layout tema (Satellite Classic, Dark Dashboard, Light Rail, Neon HUD, Vintage Ticket).
   Additive block: does not change existing features, templates, text, or behaviour. */
(function(){
const L5={
 'satelit-klasik':{nama:'Satellite Classic',layout:'klasik',style:'dark',pal:'neon',panel:'rgba(7,16,30,.85)',text:'#fff',muted:'#9fb3c8',sub:'#cfdbe8',pill:'rgba(255,255,255,.11)',track:'rgba(255,255,255,.13)',grad:'#02060f',cols:['#4df3ff','#ff4d8d','#ffd23f','#6dff6d','#b77bff','#ff8a3d','#5c8dff','#ff5252']},
 'dark-dashboard':{nama:'Dark Dashboard',layout:'dashboard',style:'dark',pal:'neon',panel:'rgba(10,12,16,.88)',text:'#fff',muted:'#9aa3ad',sub:'#c8d0d8',pill:'rgba(255,255,255,.11)',track:'rgba(255,255,255,.13)',grad:'#050507',cols:['#4df3ff','#ff4d8d','#ffd23f','#6dff6d','#b77bff','#ff8a3d','#5c8dff','#ff5252']},
 'terang-rail':{nama:'Light Rail',layout:'rail',style:'positron',pal:'ocean',panel:'rgba(255,255,255,.92)',text:'#14202b',muted:'#5b6b78',sub:'#3d4f5e',pill:'rgba(20,32,43,.08)',track:'rgba(20,32,43,.12)',grad:'#f4f7f9',cols:['#0077b6','#d9046c','#d99a00','#1a936f','#7b2cbf','#e85d04','#4361ee','#d00000']},
 'neon-hud':{nama:'Neon HUD',layout:'hud',style:'dark',pal:'neon',panel:'rgba(12,2,32,.88)',text:'#fff',muted:'#b8a6ff',sub:'#e2d9ff',pill:'rgba(183,123,255,.18)',track:'rgba(183,123,255,.2)',grad:'#070213',cols:['#00f5ff','#ff2ea6','#ffe600','#39ff6a','#b44dff','#ff7a00','#4d7cff','#ff3355']},
 'vintage-tiket':{nama:'Vintage Ticket',layout:'tiket',style:'positron|sepia(.85) contrast(1.1)',pal:'sunset',panel:'rgba(250,243,227,.94)',text:'#3d2c1e',muted:'#7a6752',sub:'#5a4632',pill:'rgba(61,44,30,.08)',track:'rgba(61,44,30,.12)',grad:'#efe3c8',bg:'#e8dcc3',cols:['#a63d2f','#c97b2d','#7d8c3c','#3f6d5a','#5b4a8a','#b5526a','#33658a','#8a3324']}};
const st=document.createElement('style');
st.textContent="[data-v=satelit-klasik]{--sw:linear-gradient(#0b1a2e 55%,#07101e 55%)}[data-v=dark-dashboard]{--sw:linear-gradient(#0a0c10 35%,#223049 35%)}[data-v=terang-rail]{--sw:linear-gradient(90deg,#fff 30%,#dfe3e6 30%)}[data-v=neon-hud]{--sw:linear-gradient(90deg,#070213,#4d00a0)}[data-v=vintage-tiket]{--sw:linear-gradient(#e8dcc3 70%,#faf3e3 70%)}";
document.head.append(st);
const sel=$('layout'),box=sel.nextElementSibling;
for(const[id,th]of Object.entries(L5)){
 sel.append(new Option(th.nama,id));
 const b=document.createElement('button');b.type='button';b.textContent=th.nama;b.dataset.v=id;b.setAttribute('aria-pressed','false');
 b.onclick=()=>{if(busy)return;sel.value=id;[...box.children].forEach(e=>e.setAttribute('aria-pressed',e==b));sel.onchange()};
 box.append(b);
 const card=document.createElement('button'),bg=id=='terang-rail'?'#dfe3e6':id=='vintage-tiket'?'#e8dcc3':id=='neon-hud'?'#070213':'#223049';
 card.innerHTML=`<svg viewBox="0 0 100 100" style="background:${bg};border-radius:8px"><path stroke="${th.cols[0]}" d="M8 80 C35 75 25 30 55 38 S75 70 92 18"/><path stroke="${th.cols[1]}" d="M12 25 Q50 20 55 60 T90 82"/></svg>${th.nama}`;
 card.onclick=()=>guard(async()=>{for(const[i2,v]of[['layout',id],['style',th.style],['pal',th.pal]]){$(i2).value=v;$(i2).nextElementSibling.querySelectorAll('button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.v==v))}show('edit');await refresh()});
 $('grid').append(card);
}
const origDraw=draw;
draw=function(f,alpha){
 const th=L5[$('layout').value];
 if(!th||!CAM[f]||!T.length)return origDraw(f,alpha);
 const[u,v,z]=CAM[f],S=256*2**z,X=a=>(a-u)*S+W/2+(th.layout=='rail'?190:0),Y=b=>(b-v)*S+H/2+(th.layout=='dashboard'?150:th.layout=='tiket'?-60:0);
 const light=!/^dark|invert/.test($('style').value),ink=alpha&&th.layout!='rail'&&th.layout!='tiket'?'#fff':th.text;
 x.clearRect(0,0,W,H);
 if(!alpha){x.filter=$('style').value.split('|')[1]||'none';x.drawImage(map.getCanvas(),0,0,W,H);x.filter='none'}
 const g=Math.min(1,f/(N-3*$('fps').value)),cur=g<1?idx(g):T.length-1,end=g>=1;
 let km=total,head;x.lineCap=x.lineJoin='round';x.globalCompositeOperation=light?'source-over':'lighter';
 for(let i=0;i<=cur;i++){const t=T[i],live=g<1&&i==cur,h=live?Math.max(0,(g-t.s)/(t.e-t.s)):1,m=(t.q.length-1)*h,n=Math.floor(m),pts=t.q.slice(0,n+1);
  if(n<t.q.length-1){const a=t.q[n],b=t.q[n+1];pts.push([a[0]+(b[0]-a[0])*(m-n),a[1]+(b[1]-a[1])*(m-n)])}
  if(live)km=t.b+t.k*h;
  const P=pts.map(([a,b])=>[X(a),Y(b)]).filter((p,i,arr)=>!i||i==arr.length-1||Math.hypot(p[0]-arr[i-1][0],p[1]-arr[i-1][1])>2.5);trail(P,th.cols[i%8],live,cur-i,f,light);if(live)head=P}
 x.globalCompositeOperation='source-over';if(head)marker(head,ink,f);
 const MON='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
 const nf=n=>Math.round(n).toLocaleString('en-US'),num=nf(km),acc=th.cols[cur%8];
 const title=$('title').value,year=T[0].d.slice(0,4)==T.at(-1).d.slice(0,4)?T[0].d.slice(0,4):T[0].d.slice(0,4)+'–'+T.at(-1).d.slice(0,4);
 const tripTxt=(end?T.length:cur+1)+' / '+T.length+' trip';
 const label=end?'TOTAL DISTANCE':T[cur].d,sub=end?days+' active days · '+T.length+' trips':'+'+T[cur].k.toFixed(1)+' km this trip';
 const mmap=new Map();T.forEach((t,i)=>{const k=t.d.slice(0,7);if(!mmap.has(k))mmap.set(k,{full:0,got:0});const o=mmap.get(k);o.full+=t.k;o.got+=end||i<cur?t.k:i==cur?km-t.b:0});
 const ms=[...mmap.entries()],max=Math.max(...ms.map(m=>m[1].full),1);
 const put2=(s,px,py,sz,col,al='left',wt=700,sp=0,fam='system-ui')=>{s=String(s);const mw=al=='center'?960:al=='right'?Math.max(100,px-40):Math.max(100,W-px-40);let z=sz;x.font=`${wt} ${z}px ${fam}`;let w=x.measureText(s).width+sp*s.length;if(w>mw){z=Math.max(16,Math.floor(z*mw/w));x.font=`${wt} ${z}px ${fam}`;w=x.measureText(s).width+sp*s.length}try{x.letterSpacing=sp+'px'}catch(e){}x.fillStyle=col;x.textAlign=al;x.textBaseline='alphabetic';x.fillText(s,px,py);try{x.letterSpacing='0px'}catch(e){}return w};
 const bx=(px,py,w,hh,r,col)=>{x.fillStyle=col;x.beginPath();x.roundRect(px,py,w,hh,r);x.fill()};
 const ln=(x1,y1,x2,y2,col,w=4)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()};
 const COND="'Arial Narrow','Roboto Condensed',system-ui",MONO="ui-monospace,Menlo,Consolas,monospace",SERIF="Georgia,'Times New Roman',serif",LIGHT="'Helvetica Neue',system-ui";
 const mlabel=k=>MON[+k.slice(5)-1].toUpperCase();
 if(th.layout=='klasik'){
  for(const[y0,y1]of[[0,430],[H,1050]]){const gr=x.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,th.grad+'f2');gr.addColorStop(1,th.grad+'00');x.fillStyle=gr;x.fillRect(0,Math.min(y0,y1),W,Math.abs(y1-y0))}
  put2(title.toUpperCase(),72,140,30,th.muted,'left',600,9);put2(year,66,265,132,ink,'left',800,-2);
  bx(752,112,256,70,35,th.pill);put2(tripTxt,880,158,30,ink,'center',600);
  bx(48,1330,984,480,48,th.panel);bx(96,1330,160,8,4,acc);
  put2(label,96,1410,30,th.muted,'left',600,6);
  const nw=put2(num,90,1560,160,ink,'left',800,-3);put2('km',110+nw,1560,56,acc);
  put2(sub,96,1622,34,th.sub,'left',500);
  const cw=888/ms.length;
  ms.forEach(([k,o],j)=>{const px=96+j*cw,w=Math.max(8,cw-24);bx(px,1670,w,14,7,th.track);if(o.got>0)bx(px,1670,Math.max(8,w*o.got/max),14,7,th.cols[j*2%8]);
   if(ms.length<=12){put2(mlabel(k),px,1730,28,th.muted,'left',600,3);put2(nf(o.got)+' km',px+w,1730,28,ink,'right',600)}});
 }else if(th.layout=='dashboard'){
  bx(40,44,1000,404,36,th.panel);bx(84,44,220,8,4,acc);
  put2(title.toUpperCase()+' · '+year,84,124,30,th.muted,'left',700,5,COND);
  bx(724,84,272,64,32,th.pill);put2(tripTxt,860,127,30,ink,'center',700,0,COND);
  put2(label,84,198,28,th.muted,'left',600,5,COND);
  const nw=put2(num,80,356,168,ink,'left',800,-2,COND);put2('km',100+nw,356,58,acc,'left',800,0,COND);
  put2(sub,996,356,30,th.sub,'right',500,0,COND);
  bx(40,476,1000,10,5,th.track);bx(40,476,Math.max(10,1000*g),10,5,acc);
  let sx=40;ms.forEach(([k,o])=>{const w=1000*o.full/total;if(ms.length<=12)put2(mlabel(k),sx+6,528,24,th.muted,'left',700,3,COND);sx+=w});
  bx(40,1636,1000,196,32,th.panel);
  const cw=912/ms.length;
  ms.forEach(([k,o],j)=>{const px=84+j*cw,w=Math.max(8,cw-24);bx(px,1704,w,14,7,th.track);if(o.got>0)bx(px,1704,Math.max(8,w*o.got/max),14,7,th.cols[j*2%8]);
   if(ms.length<=12){put2(mlabel(k),px,1678,26,th.muted,'left',700,3,COND);put2(nf(o.got)+' km',px+w,1678,26,ink,'right',700,0,COND);
   put2(nf(o.full)+' km total',px,1772,24,th.muted,'left',500,0,COND)}});
 }else if(th.layout=='rail'){
  x.fillStyle=th.panel;x.fillRect(0,0,372,H);x.fillStyle=acc;x.fillRect(372,0,6,H);
  x.save();x.translate(62,H/2);x.rotate(-Math.PI/2);put2(title.toUpperCase(),0,0,26,th.muted,'center',600,12,LIGHT);x.restore();
  put2(year,112,196,86,ink,'left',300,-2,LIGHT);
  ln(112,232,316,232,acc,4);
  put2(label,112,300,21,th.muted,'left',600,1,LIGHT);
  put2(num,108,428,92,ink,'left',300,-2,LIGHT);
  put2('km',112,492,40,acc,'left',600,0,LIGHT);
  bx(108,536,224,62,31,th.pill);put2(tripTxt,220,577,27,ink,'center',600,0,LIGHT);
  put2(end?days+' active days':'+'+T[cur].k.toFixed(1)+' km',112,668,30,th.sub,'left',500,0,LIGHT);
  put2(end?T.length+' trips':'this trip',112,714,30,th.sub,'left',500,0,LIGHT);
  const step=Math.min(150,980/Math.max(ms.length,1));
  ms.forEach(([k,o],j)=>{const py=806+j*step;put2(mlabel(k),112,py,26,th.muted,'left',600,3,LIGHT);
   put2(nf(o.got)+' km',316,py,26,ink,'right',600,0,LIGHT);
   bx(112,py+22,204,10,5,th.track);if(o.got>0)bx(112,py+22,Math.max(10,204*o.got/max),10,5,th.cols[j*2%8])});
 }else if(th.layout=='hud'){
  const B=36,L=96;for(const[cx,cy,dx,dy]of[[B,B,1,1],[W-B,B,-1,1],[B,H-B,1,-1],[W-B,H-B,-1,-1]]){ln(cx,cy,cx+dx*L,cy,acc,6);ln(cx,cy,cx,cy+dy*L,acc,6)}
  put2(title.toUpperCase(),W/2,116,30,th.muted,'center',700,12,MONO);
  put2(year,W/2,208,76,ink,'center',800,18,MONO);
  bx(56,248,252,62,10,th.pill);put2(tripTxt,182,289,27,ink,'center',700,0,MONO);
  put2(Math.round(g*100)+'%',1024,289,34,acc,'right',800,0,MONO);
  bx(1012,420,10,980,5,th.track);const ph=980*g;bx(1012,1400-ph,10,Math.max(10,ph),5,acc);
  const cw=Math.min(216,968/Math.max(ms.length,1));
  ms.forEach(([k,o],j)=>{const px=56+j*cw;bx(px,1496,cw-20,92,12,th.panel);put2(mlabel(k),px+20,1540,24,th.muted,'left',700,3,MONO);
   put2(nf(o.got)+' km',px+20,1576,27,ink,'left',700,0,MONO)});
  put2(label,1000,1648,26,th.muted,'right',700,4,MONO);
  put2(num+' km',1000,1796,132,ink,'right',800,-2,MONO);
  put2(sub,1000,1856,28,th.sub,'right',500,0,MONO);
 }else if(th.layout=='tiket'){
  x.fillStyle=th.bg;x.fillRect(0,0,W,292);x.fillRect(0,1428,W,H-1428);x.fillRect(0,292,56,1136);x.fillRect(W-56,292,56,1136);
  x.strokeStyle=th.muted;x.lineWidth=3;x.strokeRect(56,292,W-112,1136);x.lineWidth=1;x.strokeRect(68,304,W-136,1112);
  put2(title,470,158,76,ink,'center',700,0,SERIF);
  put2('— '+year+' —',W/2,238,42,th.muted,'center',500,6,SERIF);
  x.save();x.translate(888,84);x.rotate(-.09);bx(-118,-40,236,80,10,th.pill);x.strokeStyle=acc;x.lineWidth=3;x.setLineDash([8,6]);x.beginPath();x.roundRect(-118,-40,236,80,10);x.stroke();x.setLineDash([]);
  put2(tripTxt,0,11,27,ink,'center',700,0,SERIF);x.restore();
  bx(56,1464,968,356,24,th.panel);
  x.setLineDash([10,8]);ln(88,1464,992,1464,th.muted,2);x.setLineDash([]);
  put2(label,104,1560,27,th.muted,'left',600,4,SERIF);
  const nw=put2(num,100,1708,138,ink,'left',700,-2,SERIF);put2('km',122+nw,1708,50,acc,'left',700,0,SERIF);
  put2(sub,104,1772,31,th.sub,'left',500,0,SERIF);
  const step=Math.min(76,300/Math.max(ms.length,1));
  ms.forEach(([k,o],j)=>{const py=1560+j*step;put2(MON[+k.slice(5)-1],712,py,30,th.muted,'left',600,2,SERIF);
   put2(nf(o.got)+' km',976,py,30,ink,'right',700,0,SERIF)});
 }
 x.fillStyle=th.panel;x.fillRect(0,1876,W,44);
 put2('OpenFreeMap © OpenMapTiles · Data © OpenStreetMap contributors',W/2,1906,20,th.muted,'center',400);
};
})();

document.querySelectorAll('.gtabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.gtabs button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('.gpanel').forEach(p=>p.classList.toggle('on',p.id==='g-'+b.dataset.g))});

/* Mini visual previews for template cards and editor chips. */
(()=>{const P={neon:['#4df3ff','#ff4d8d','#ffd23f','#6df76d'],sunset:['#ff5e5b','#ff9f1c','#ffd23f','#7b2ff7'],ocean:['#00e5ff','#4895ef','#4361ee','#80ffdb'],mono:['#ffffff','#cbd5e1','#94a3b8','#f8fafc']};
const H=s=>[...s].reduce((x,c)=>(x*31+c.charCodeAt(0))>>>0,7);
const cols=n=>/sunset|vintage|tiket|poster/.test(n)?P.sunset:/ocean|rail|terang|liberty/.test(n)?P.ocean:/mono/.test(n)?P.mono:P.neon;
const light=n=>/positron|bright|terang|vintage|tiket|pop|light|liberty/.test(n);
function mini(name,kind){const n=(name+' '+kind).toLowerCase(),h=H(n),c=cols(n),L=light(n),bg=L?'#e8eef2':'#101a30',bg2=L?'#d7e3ea':'#1b2a4a',ink=L?'#14202b':'#ffffff',mut=L?'#5b6b78':'#9fb3c8',panel=L?'rgba(255,255,255,.92)':'rgba(7,16,30,.88)';
const pts=[[14,112],[34,86],[28,62],[52,72],[66,42],[88,54],[104,26]].map(([x,y],i)=>[x+((h>>(i*3))%9)-4,y+((h>>(i*2+1))%9)-4]);
const seg=(a,b)=>'M'+pts.slice(a,b+1).map(p=>p.join(' ')).join(' L');
const dash=/dash|ticket|tiket/.test(n)?'stroke-dasharray="5 4"':/dots/.test(n)?'stroke-dasharray="0.1 7" stroke-linecap="round"':'';
const w=/road|ribbon|big/.test(n)?7:/glow|comet/.test(n)?5:4;
let streets='';for(let i=0;i<6;i++){streets+='<path d="M0 '+(18+i*22)+' L120 '+(8+i*24)+'" stroke="'+ink+'" stroke-opacity=".13" stroke-width="'+(i%2?2:4)+'"/>';streets+='<path d="M'+(12+i*20)+' 0 L'+(4+i*22)+' 150" stroke="'+ink+'" stroke-opacity=".10" stroke-width="2"/>'}
let blocks='';for(let i=0;i<8;i++){blocks+='<rect x="'+((h>>(i*2))%96)+'" y="'+((h>>(i*3))%118)+'" width="'+(14+(h>>i)%20)+'" height="'+(10+(h>>(i+2))%16)+'" rx="2" fill="'+ink+'" fill-opacity=".07"/>'}
let deco='<circle cx="96" cy="34" r="17" fill="#2ecc71" fill-opacity=".28"/><path d="M0 128 C34 108 58 138 120 104" stroke="#38bdf8" stroke-opacity=".45" stroke-width="7" fill="none"/>';
if(/film/.test(n))deco+='<rect width="120" height="16" fill="#000"/><rect y="134" width="120" height="16" fill="#000"/>';
if(/porthole|orbit|gauge|synth/.test(n))deco+='<circle cx="60" cy="68" r="42" fill="none" stroke="'+c[0]+'" stroke-width="3" stroke-opacity=".8"/><circle cx="60" cy="68" r="30" fill="none" stroke="'+ink+'" stroke-opacity=".25"/>';
if(/ticket|tiket/.test(n))deco+='<rect x="7" y="7" width="106" height="136" rx="8" fill="none" stroke="'+mut+'" stroke-dasharray="4 4"/>';
if(/rail/.test(n))deco+='<rect width="34" height="150" fill="'+panel+'"/><rect x="34" width="4" height="150" fill="'+c[0]+'"/>';
if(/hud|dashboard|klasik/.test(n))deco+='<rect x="8" y="8" width="46" height="22" rx="5" fill="'+panel+'"/><rect x="76" y="8" width="36" height="22" rx="5" fill="'+panel+'"/>';
const big=/recap|big|poster|dashboard|klasik/.test(n);
const py=/minimal/.test(n)?8:big?104:112;
const panelSvg='<rect x="8" y="'+py+'" width="104" height="'+(big?38:30)+'" rx="8" fill="'+panel+'"/><text x="15" y="'+(py+(big?25:20))+'" font-size="'+(big?17:13)+'" font-weight="800" fill="'+ink+'" font-family="system-ui">802 km</text><rect x="74" y="'+(py+9)+'" width="30" height="5" rx="2" fill="'+c[1]+'"/><rect x="74" y="'+(py+18)+'" width="22" height="5" rx="2" fill="'+mut+'"/>';
const title=/minimal|rail/.test(n)?'':'<rect x="10" y="10" width="52" height="8" rx="4" fill="'+ink+'" fill-opacity=".9"/><rect x="10" y="22" width="34" height="5" rx="2" fill="'+mut+'"/>';
return '<svg class="mini" viewBox="0 0 120 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g'+h+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+bg2+'"/><stop offset="1" stop-color="'+bg+'"/></linearGradient></defs><rect width="120" height="150" fill="url(#g'+h+')"/>'+blocks+streets+deco+'<path d="'+seg(0,6)+'" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="'+(w+3)+'" stroke-linecap="round" stroke-linejoin="round"/><path d="'+seg(0,2)+'" fill="none" stroke="'+c[0]+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+dash+'/><path d="'+seg(2,4)+'" fill="none" stroke="'+c[1]+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+dash+'/><path d="'+seg(4,6)+'" fill="none" stroke="'+c[2]+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+dash+'/><circle cx="'+pts[0][0]+'" cy="'+pts[0][1]+'" r="5" fill="#fff" stroke="'+c[0]+'" stroke-width="3"/><circle cx="'+pts[6][0]+'" cy="'+pts[6][1]+'" r="6" fill="'+c[1]+'" stroke="#fff" stroke-width="2"/>'+title+panelSvg+'</svg>'}
const put=(b,name,kind)=>{const t=document.createElement('div');t.innerHTML=mini(name,kind);const m=t.firstElementChild,old=b.querySelector('svg');if(old)old.replaceWith(m);else b.prepend(m)};
document.querySelectorAll('#grid button').forEach(b=>put(b,b.textContent.trim(),'template'));
document.querySelectorAll('.chips').forEach(box=>{const kind=(box.previousElementSibling&&box.previousElementSibling.id)||'chip';box.querySelectorAll('button').forEach(b=>{if(!b.querySelector('.mini'))put(b,(b.dataset.v||'')+' '+b.textContent.trim(),kind)})});
})();

/* Render success popup with Download again. */
window._done=ext=>{let d=document.getElementById('done');if(!d){d=document.createElement('div');d.id='done';d.innerHTML='<div class="done-card"><h2>Render complete</h2><p>Your file downloaded automatically.</p><p>If the download did not start, tap Download again.</p><a id="again" download>Download again</a><button id="done-close" type="button">Close</button></div>';document.body.append(d);d.querySelector('#done-close').onclick=()=>d.hidden=true;d.onclick=e=>{if(e.target==d)d.hidden=true}}const a=d.querySelector('#again');a.href=window._last.url;a.download='trailreel.'+ext;a.textContent='Download again ('+ext.toUpperCase()+')';d.hidden=false};

/* Template picker categories: Map vs Recap. */
(()=>{const grid=document.getElementById('grid');if(!grid)return;const recap=/recap|boarding|wrapped|synthwave|orbit|newspaper|kinetic/i;const cards=[...grid.children];let nMap=0,nRecap=0;cards.forEach(b=>{const cat=recap.test(b.textContent)?'recap':'map';b.dataset.cat=cat;cat=='recap'?nRecap++:nMap++;const s=document.createElement('span');s.className='catbadge '+cat;s.textContent=cat=='recap'?'RECAP':'MAP';b.append(s)});cards.sort((x,y)=>(x.dataset.cat==y.dataset.cat?0:x.dataset.cat=='map'?-1:1)).forEach(b=>grid.append(b));const bar=document.createElement('div');bar.className='tplcats';bar.setAttribute('role','tablist');[['all','All ('+cards.length+')'],['map','Map ('+nMap+')'],['recap','Recap ('+nRecap+')']].forEach(([v,label],i)=>{const btn=document.createElement('button');btn.type='button';btn.textContent=label;btn.dataset.cat=v;if(!i)btn.classList.add('on');btn.onclick=()=>{bar.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==btn));cards.forEach(c=>c.style.display=v=='all'||c.dataset.cat==v?'':'none')};bar.append(btn)});grid.before(bar)})();
