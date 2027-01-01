(function(){var trbtnId=trbtn.init('Support me on Trakteer','#be1e2d','https://trakteer.id/stivelyr','https://edge-cdn.trakteer.id/images/embed/trbtn-icon.png?v=14-05-2025','40');trbtn.draw(trbtnId);})();
function trExportTab(which){var a=document.getElementById('tr-panel-android'),i=document.getElementById('tr-panel-ios'),ba=document.getElementById('tr-tab-android'),bi=document.getElementById('tr-tab-ios');var android=which==='android';a.style.display=android?'':'none';i.style.display=android?'none':'';ba.style.opacity=android?'1':'.55';bi.style.opacity=android?'.55':'1';ba.setAttribute('aria-selected',android);bi.setAttribute('aria-selected',!android);}
const $=id=>document.getElementById(id),W=1080,H=1920,c=$('c'),x=c.getContext('2d');
const PAL={neon:['#4df3ff','#ff4d8d','#ffd23f','#6dff6d','#b77bff','#ff8a3d'],sunset:['#ff5e5b','#ff9f1c','#ffd23f','#f72585','#b5179e'],ocean:['#00e5ff','#4895ef','#4361ee','#2ec4b6','#80ffdb'],mono:['#ff3b6b']};
let ALL=[],T=[],CAM=[],map,N=0,total=0,days=0,job=0,busy=false;
const say=t=>{$('s').textContent=$('s2').textContent=t;const m=String(t).match(/(\d+)%/);if(busy&&m){$('open').textContent='Rendering '+m[1]+'%'+(String(t).includes('left')?' · '+String(t).split('· ')[1]:'');$('renderbar').hidden=false;$('renderbar').value=+m[1]}},
lock=v=>{busy=v;document.querySelectorAll('select,input,button:not(#close):not(#open):not(#download-again):not(#success-close):not(#upload-start)').forEach(e=>e.disabled=v);if(!v){$('open').textContent='Export';$('renderbar').hidden=true;$('renderbar').value=0}};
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
const view=([u,v,z])=>{const lay=$('layout').value,pad=lay=='terang-rail'?{left:380,top:0,right:0,bottom:0}:lay=='dark-dashboard'?{left:0,top:300,right:0,bottom:0}:lay=='vintage-tiket'?{left:0,top:0,right:0,bottom:120}:{left:0,top:0,right:0,bottom:0};return{center:[u*360-180,Math.atan(Math.sinh(Math.PI*(1-2*v)))*180/Math.PI],zoom:z-1,padding:pad}};
const idle=()=>new Promise(r=>{const done=()=>{clearTimeout(w);map.off('idle',done);r()},w=setTimeout(done,8000);map.on('idle',done);map.triggerRepaint()});
const put=(s,px,py,sz,col,al='left',wt=700,max=936)=>{let z=sz;x.font=`${wt} ${z}px system-ui`;while(x.measureText(s).width>max&&z>14){z-=2;x.font=`${wt} ${z}px system-ui`}x.fillStyle=col;x.textAlign=al;x.fillText(s,px,py)};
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
 const fit2=(s,px,py,sz,c,al,font='system-ui',max=920)=>{let z=sz;x.font=`800 ${z}px ${font}`;while(x.measureText(s).width>max&&z>14){z-=4;x.font=`800 ${z}px ${font}`}x.fillStyle=c;x.textAlign=al;x.fillText(s,px,py)};
 x.clearRect(0,0,W,H);x.globalCompositeOperation='source-over';
 if(!alpha){if(sk=='pop'){rect(0,0,W,H,['#3b1cff','#e8265a','#0b7a5c','#14082b','#b84a00','#6a1fb0','#14082b'][i]);x.globalAlpha=.13;for(let k=0;k<9;k++)fit2((kick+'  ').repeat(4),(k%2?-1:1)*(f*3%700)-200,130+k*220,170,'#fff','left','system-ui',1e5);x.globalAlpha=1}
  else if(sk=='synth'){rect(0,0,W,H,'#150a2e');const g=x.createLinearGradient(0,800,0,1250);g.addColorStop(0,'#ffd23f');g.addColorStop(1,'#ff2e88');x.fillStyle=g;x.beginPath();x.arc(540,1250,380,Math.PI,0);x.fill();for(let k=0;k<7;k++)rect(100,1000+k*38,880,4+k*2,'#150a2e');rect(0,1250,W,670,'#0d0620');for(let k=-9;k<=9;k++)line(540+k*30,1250,540+k*240,H,3,'#ff2e88');for(let k=0;k<10;k++){const q=((k+f/30%1)/10)**2;line(0,1250+q*670,W,1250+q*670,3,'#ff2e88')}}
  else if(sk=='orbit'){rect(0,0,W,H,'#050816');for(let k=0;k<140;k++)rect((k*397)%W,(k*733)%H,3,3,`rgba(255,255,255,${.2+.5*Math.abs(Math.sin(f/20+k))})`);for(let k=1;k<5;k++){const R=130*k,a=f/90/k*3+k;x.strokeStyle='#ffffff22';x.lineWidth=2;x.beginPath();x.arc(540,1180,R,0,7);x.stroke();rect(540+R*Math.cos(a)-12,1180+R*Math.sin(a)-12,24,24,cols[k%cols.length],12)}}
  else if(sk=='ticket'){rect(0,0,W,H,'#1d4ed8');rect(60,180,960,1560,'#fbfaf5',40);for(const yy of[1400]){rect(30,yy-30,60,60,'#1d4ed8',30);rect(990,yy-30,60,60,'#1d4ed8',30);x.setLineDash([16,14]);line(110,yy,970,yy,4,'#999');x.setLineDash([])}let bx=130;for(let k=0;bx<950;k++){const w=4+(k*7%13);rect(bx,1500,w,150,'#17130f');bx+=w+8}}
  else{rect(0,0,W,H,'#f1ede2');line(60,170,1020,170,10,'#17130f');line(60,190,1020,190,3,'#17130f');fit2('THE TRAVEL TIMES',540,140,84,'#17130f','center','Georgia,serif');line(60,1760,1020,1760,3,'#17130f')}}
 for(let k=0;k<SL;k++)rect(70+k*136,60,124,8,k<=i?(sk=='news'?'#c0261c':'#fff'):'#8886',4);
 const mid=['synth','orbit','ticket'].includes(sk),px=mid?540:100,al=mid?'center':'left',font=sk=='news'?'Georgia,serif':sk=='ticket'?'ui-monospace,monospace':'system-ui',rise=(1-e)*80;
 fit2(kick,px,330+rise,52,ink,al,font,840);fit2(big,px,540+rise,typeof big=='string'&&big.length>6?150:220,ac,al,font,860);fit2(sub,px,640+rise,40,ink,al,font,840);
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
 if(lay=='porthole'){x.fillStyle=`rgb(${bg})`;x.beginPath();x.rect(0,0,W,H);x.moveTo(1040,930);x.arc(540,930,500,0,6.2832,true);x.fill('evenodd');x.strokeStyle=col;x.lineWidth=10;x.beginPath();x.arc(540,930,520,-1.57,-1.57+6.283*o.g);x.stroke();put(title,540,240,64,ink,'center',700,920);put(num,540,1650,150,ink,'center',800,900);put(when,540,1730,36,col,'center',700,920)}
 if(lay=='postcard'){x.fillStyle='#f7f1e3';x.beginPath();x.rect(0,0,W,H);x.rect(60,300,960,1260);x.fill('evenodd');put('Greetings from the road',540,180,64,'#17130f','center',700,920);put(title,540,250,40,'#a33','center',700,920);put(num,70,1710,130,'#17130f','left',700,700);put(when,74,1790,34,'#555','left',700,700);x.setLineDash([10,8]);x.strokeStyle='#a33';x.lineWidth=6;x.strokeRect(830,1600,180,220);x.setLineDash([]);put('✈',920,1745,100,'#a33','center')}
 if(lay=='dash'){rect(40,1300,1000,560,`rgba(${bg},.9)`,60);x.lineCap='butt';for(let k=0;k<40;k++){const a=Math.PI+k/39*Math.PI;x.strokeStyle=k/39<=o.g?col:'#8885';x.lineWidth=46;x.beginPath();x.arc(540,1700,300,a,a+.055);x.stroke()}put(num,540,1690,100,ink,'center',700,880);put(when,540,1765,32,col,'center',700,880);put(info,540,1825,30,ink,'center',500,880);put(title,60,140,56,ink,'left',700,920)}
 if(lay=='film'){for(const y of[0,1620]){rect(0,y,W,300,'#0c0c0c');for(let k=0;k<12;k++){rect((k*100-o.f*4%100),y+(y?240:20),56,40,'#eee',8)}}put(title,60,190,60,'#fff','left',700,920);put(when,60,250,34,col,'left',700,920);put(num,60,1770,130,'#fff','left',700,920)}
 if(lay=='big'){x.save();x.translate(150,1800);x.rotate(-Math.PI/2);put(num,0,0,210,ink,'left',900,1500);x.restore();x.save();x.translate(1030,120);x.rotate(Math.PI/2);put(title+'  '+when,0,0,40,col,'left',700,1500);x.restore()}}

/* Place labels (city / region names) drawn over the map so the video always
   shows where the routes are, plus optional zoom motion blur. */
let placeCache={style:'',f:-999,u:0,v:0,z:0,items:[]},prevMapShot=null,prevMapCtx=null,prevMapF=-999;
const placeScore=c=>({continent:0,country:1,state:2,province:2,city:3,town:4,borough:5,suburb:6,village:7,quarter:8,neighbourhood:9,hamlet:10,island:6}[c]??11);
function refreshPlaceLabels(f){
 if(!map||map.offline||!map.queryRenderedFeatures||!map.getStyle||!CAM[f])return;
 const[u,v,z]=CAM[f],S=256*2**z,style=$('style').value;
 const moved=Math.hypot((u-placeCache.u)*S,(v-placeCache.v)*S);
 const stale=placeCache.style!=style||Math.abs(z-placeCache.z)>.35||moved>520||(f>placeCache.f&&f-placeCache.f>=45)||f<placeCache.f-1;
 if(!stale)return;
 let feats=[];
 try{
  const layers=(map.getStyle().layers||[]).filter(l=>l.type=='symbol'&&/place/.test(l.id)).map(l=>l.id);
  feats=map.queryRenderedFeatures(layers.length?{layers}:undefined)||[];
 }catch(e){feats=[]}
 const seen=new Map();
 for(const ft of feats){
  const pr=ft.properties||{},name=pr['name:en']||pr.name_en||pr.name,co=ft.geometry&&ft.geometry.coordinates;
  if(!name||!co||co.length<2)continue;
  const cls=pr.class||'',rank=+pr.rank||99,key=String(name).toLowerCase()+'|'+co[0].toFixed(2)+'|'+co[1].toFixed(2);
  const item={name:String(name),cls,rank,score:placeScore(cls),u:(co[0]+180)/360,v:.5-Math.log(Math.tan(Math.PI/4+co[1]*Math.PI/360))/(2*Math.PI)};
  const old=seen.get(key);
  if(!old||item.score<old.score||(item.score==old.score&&item.rank<old.rank))seen.set(key,item);
 }
 placeCache={style,f,u,v,z,items:[...seen.values()].sort((a,b)=>a.score-b.score||a.rank-b.rank)};
}
function drawPlaceLabels(f,dx=0,dy=0){
 if(!CAM[f])return;
 refreshPlaceLabels(f);
 const[u,v,z]=CAM[f],S=256*2**z,light=!/^dark|invert/.test($('style').value);
 const ink=light?'rgba(20,32,43,.92)':'rgba(255,255,255,.94)',halo=light?'rgba(255,255,255,.88)':'rgba(4,10,22,.82)';
 const max=z<6?10:z<9?14:18,placed=[];
 x.save();x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
 for(const it of placeCache.items){
  if(placed.length>=max)break;
  const px=(it.u-u)*S+W/2+dx,py=(it.v-v)*S+H/2+dy;
  if(px<70||px>W-70||py<60||py>H-70)continue;
  const sz=it.score<=1?46:it.score==2?40:it.score==3?38:it.score==4?34:it.score<=6?31:28;
  const label=it.score<=2?it.name.toUpperCase():it.name;
  x.font=(it.score<=3?'800 ':'700 ')+sz+'px system-ui';
  const w=x.measureText(label).width;
  if(w>520)continue;
  const box={x:px-w/2-14,y:py-sz/2-10,w:w+28,h:sz+20};
  if(placed.some(b=>box.x<b.x+b.w&&box.x+box.w>b.x&&box.y<b.y+b.h&&box.y+box.h>b.y))continue;
  placed.push(box);
  x.strokeStyle=halo;x.lineWidth=8;x.strokeText(label,px,py);
  x.fillStyle=ink;x.fillText(label,px,py);
 }
 x.restore();
}
function drawMapLayer(f){
 const filt=$('style').value.split('|')[1]||'none';
 const on=!!($('motionblur')&&$('motionblur').checked),cam=CAM[f],prev=CAM[f-1];
 const dz=cam&&prev?cam[2]-prev[2]:0,zooming=on&&prevMapShot&&prev&&f==prevMapF+1&&Math.abs(dz)>.002;
 if(zooming){
  const S=256*2**cam[2],dx=(prev[0]-cam[0])*S,dy=(prev[1]-cam[1])*S;
  for(const[a,al]of[[.35,.16],[.7,.22]]){
   const sc=2**(dz*a);
   x.save();x.globalAlpha=al;x.filter=(filt=='none'?'':filt+' ')+'blur(3px)';
   x.translate(W/2+dx*(1-a),H/2+dy*(1-a));x.scale(sc,sc);
   x.drawImage(prevMapShot,-W/2,-H/2,W,H);x.restore();
  }
 }
 x.globalAlpha=1;
 x.filter=zooming?(filt=='none'?'':filt+' ')+'blur('+Math.min(2.5,Math.abs(dz)*90).toFixed(2)+'px)':filt;
 x.drawImage(map.getCanvas(),0,0,W,H);x.filter='none';
 if(on){
  if(!prevMapShot){prevMapShot=document.createElement('canvas');prevMapShot.width=540;prevMapShot.height=960;prevMapCtx=prevMapShot.getContext('2d')}
  prevMapCtx.drawImage(map.getCanvas(),0,0,540,960);prevMapF=f;
 }else prevMapF=-999;
}
function draw(f,alpha){if($('layout').value=='recap')return recap(f,alpha);const[u,v,z]=CAM[f],S=256*2**z,X=a=>(a-u)*S+W/2,Y=b=>(b-v)*S+H/2,light=!/^dark|invert/.test($('style').value),ink=light&&!alpha?'#0b1220':'#fff',bg=light&&!alpha?'255,255,255':'7,16,30',cols=PAL[$('pal').value],lay=$('layout').value;
 x.clearRect(0,0,W,H);if(!alpha){drawMapLayer(f);drawPlaceLabels(f)}
 const g=Math.min(1,f/(N-3*$('fps').value)),cur=g<1?idx(g):T.length-1;let km=total,head;x.lineCap=x.lineJoin='round';x.globalCompositeOperation=light?'source-over':'lighter';
 for(let i=0;i<=cur;i++){const t=T[i],live=g<1&&i==cur,h=live?Math.max(0,(g-t.s)/(t.e-t.s)):1,m=(t.q.length-1)*h,n=Math.floor(m),pts=t.q.slice(0,n+1);
  if(n<t.q.length-1){const a=t.q[n],b=t.q[n+1];pts.push([a[0]+(b[0]-a[0])*(m-n),a[1]+(b[1]-a[1])*(m-n)])}
  if(live){km=t.b+t.k*h;head=pts.at(-1)}
  let P=pts.map(([a,b])=>[X(a),Y(b)]);
  if(!live&&P.every(([a,b])=>a<-80||a>W+80||b<-80||b>H+80))continue;
  if(P.length>3){const Q=[P[0]];for(let j=1;j<P.length-1;j++){const l=Q.at(-1);if((P[j][0]-l[0])**2+(P[j][1]-l[1])**2>=9)Q.push(P[j])}Q.push(P.at(-1));P=Q}
  trail(P,cols[i%cols.length],live,cur-i,f,light);if(live)head=P}
 x.globalCompositeOperation='source-over';if(head)marker(head,ink,f);
 const num=Math.round(km).toLocaleString('en-US')+' km',a=T[g<1?cur:0].d,z2=T.at(-1).d,when=g<1||a==z2?a:a+' — '+z2,info=(g<1?cur+1:T.length)+(T.length==1?' trip · ':' trips · ')+days+(days==1?' day':' days'),title=$('title').value,col=cols[cur%cols.length];
 const panel=(py,h,r=48,px=48)=>{x.fillStyle=`rgba(${bg},.85)`;x.beginPath();x.roundRect(px,py,W-2*px,h,r);x.fill()};
 if(lay=='card'){panel(90,150);put(title,96,185,56,ink,'left',800,840);panel(1410,380);put(when,96,1490,36,col,'left',700,840);put(num,96,1640,140,ink,'left',800,840);put(info,96,1720,36,ink,'left',500,840)}
 else if(lay=='minimal'){x.shadowColor=light&&!alpha?'#fff':'#000';x.shadowBlur=18;put(num,W/2,220,130,ink,'center',800,940);put(when,W/2,290,38,ink,'center',500,940);x.shadowBlur=0}
 else if(lay=='poster'){panel(1320,600,0,0);x.fillStyle=col;x.fillRect(72,1370,140,10);put(title.toUpperCase(),72,1480,72,ink,'left',900,920);put(num,72,1650,170,col,'left',900,920);put(when,72,1730,38,ink,'left',700,920);put(info,72,1790,34,ink,'left',500,920)}
 else frame(lay,{num,when,info,title,col,ink,bg,g,f});
 x.fillStyle=`rgba(${bg},.8)`;x.fillRect(0,1876,W,44);put('OpenFreeMap © OpenMapTiles · Data © OpenStreetMap contributors',W/2,1906,20,ink,'center',400)}
const move=f=>new Promise(r=>{if(!map||map.offline){if(map)map.jumpTo(view(CAM[f]));return r()}
 let done=false;const fin=()=>{if(done)return;done=true;clearTimeout(w);try{map.off('render',fin)}catch(e){}r()};
 const w=setTimeout(fin,1500);map.on('render',fin);map.jumpTo(view(CAM[f]));map.redraw()});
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
  ALL=list;$('mode').value=0;keys();prepare();$('seek').max=N-1;$('seek').value=N-1;await step(80,'Loading the map');await initMap();
  await step(100,map.offline?'Map unavailable, recap still works.':'Ready.');clearInterval(slides);document.body.dataset.screen='edit';await refresh();
  const fmtD=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
  $('upload-file').textContent=f.name;$('up-trips').textContent=ALL.length.toLocaleString('en-US');
  $('up-km').textContent=Math.round(ALL.reduce((a,t)=>a+t.k,0)).toLocaleString('en-US')+' km';
  $('up-days').textContent=new Set(ALL.map(t=>t.d)).size.toLocaleString('en-US');
  $('up-range').textContent=fmtD(ALL[0].d)+' – '+fmtD(ALL[ALL.length-1].d);
  $('upload-success').hidden=false;$('upload-start').focus()}
 catch(e){$('lt').textContent='Import failed';$('ls').textContent=e.message;$('again').hidden=false}
 lock(false);$('file').value=''};
$('upload-start').onclick=()=>{$('upload-success').hidden=true;document.querySelector('nav button').click()};
$('upload-success').addEventListener('click',e=>{if(e.target===$('upload-success'))$('upload-success').hidden=true});
$('next').onclick=()=>{clearInterval(slides);document.body.dataset.screen='edit'};$('again').onclick=()=>document.body.dataset.screen='home';
for(const id of['mode','key','title','skin','trail','layout','style','pal','dur','fps'])$(id).onchange=()=>guard(async()=>{if(id=='mode')keys();await refresh()});
$('play').onclick=async()=>{if(!CAM.length||!map||busy)return;const id=++job,fps=+$('fps').value;let t0=performance.now();
 while(id==job){const f=Math.min(N-1,Math.floor((performance.now()-t0)*fps/1000));await move(f);if(id!=job)return;draw(f);$('seek').value=f;if(f>=N-1)break;await new Promise(r=>requestAnimationFrame(r))}};
let lastDownload=null;const triggerDownload=()=>{if(!lastDownload)return;const a=document.createElement('a');a.href=URL.createObjectURL(lastDownload.blob);a.download=lastDownload.filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)};const save=(blob,ext,kind='file')=>{lastDownload={blob,filename:'trailreel-'+$('res').value+'x'+($('res').value*16/9)+'.'+ext,kind};$('success-title').textContent='Your '+kind+' is ready';$('success-note').textContent='Your download should start automatically. If your '+kind+' did not download automatically, tap Download again below.';$('redownload-note').textContent='Your download should start automatically. If your '+kind+' did not download automatically, use the button below to download it again.';$('redownload').hidden=false;$('success').hidden=false;triggerDownload();$('download-again').focus()};$('download-again').onclick=triggerDownload;$('download-again-sheet').onclick=triggerDownload;$('success-close').onclick=()=>{$('success').hidden=true};$('success').addEventListener('click',e=>{if(e.target===$('success'))$('success').hidden=true});document.addEventListener('keydown',e=>{if(e.key==='Escape')$('success').hidden=true});
const exportSize=()=>{const w=+$('res').value;return[w,w*16/9]};
async function withExportCanvas(fn){const[w,h]=exportSize(),sc=w/W;c.width=w;c.height=h;x.setTransform(sc,0,0,sc,0,0);
 try{return await fn(w,h)}finally{c.width=W;c.height=H;x.setTransform(1,0,0,1,0,0);if(CAM.length&&map)draw(Math.min(N-1,+$('seek').value||0))}}
async function video(){return withExportCanvas(async(EW,EH)=>{const fps=+$('fps').value;if(!window.VideoEncoder)throw Error('video export needs a recent version of Chrome');
 if(!window.Mp4Muxer)await script('https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.js');
 const codec=EW>=2160?'avc1.640034':EW>=1440?'avc1.640033':'avc1.64002a',bitrate=EW>=2160?35e6:EW>=1440?20e6:EW>=1080?12e6:6e6;const cfg={codec,width:EW,height:EH,bitrate,framerate:fps};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw Error('this device cannot encode '+EW+'×'+EH+' video — try a lower resolution');
 const mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:EW,height:EH},fastStart:'in-memory'});let err;
 const fmt=sec=>{sec=Math.max(0,Math.round(sec));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')};
 if(!map.offline&&$('layout').value!='recap'){say('Preparing map tiles 0%');
  for(let f=0;f<N;f+=Math.max(1,Math.floor(fps/2))){await move(f);if(!map.areTilesLoaded())await idle();
   say('Preparing map tiles '+Math.round(f/N*100)+'%');await new Promise(r=>setTimeout(r))}}
 const enc=new VideoEncoder({output:(a,m)=>mux.addVideoChunk(a,m),error:e=>err=e});enc.configure(cfg);
 const t0=performance.now(),isRecap=$('layout').value=='recap';for(let f=0;f<N;f++){if(err)throw err;if(!isRecap){await move(f);if(!map.offline&&!map.areTilesLoaded()){await idle();await move(f);if(!map.areTilesLoaded())await idle()}}draw(f);
  const v=new VideoFrame(c,{timestamp:Math.round(f*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(v,{keyFrame:f%(fps*2)==0});v.close();
  while(enc.encodeQueueSize>12)await new Promise(r=>setTimeout(r,5));
  if(f%5==0){const el=(performance.now()-t0)/1000,eta=f>10?el/f*(N-f):0;
   say('Rendering video '+Math.round(f/N*100)+'% · frame '+f+'/'+N+(eta?' · ~'+fmt(eta)+' left':' · estimating…'));
   await new Promise(r=>setTimeout(r))}}
 say('Rendering video 100% · finishing file…');await enc.flush();if(err)throw err;mux.finalize();save(new Blob([mux.target.buffer],{type:'video/mp4'}),'mp4','video');say('Video saved — download started automatically')})}
for(const b of document.querySelectorAll('[data-x]'))b.onclick=()=>guard(async()=>{if(!CAM.length||!map)throw Error('import a file first');const k=b.dataset.x;if(k=='mp4')return video();
 say('Exporting image…');await move(N-1);await idle();await move(N-1);const blob=await withExportCanvas(async()=>{draw(N-1,k=='alpha');return new Promise(r=>c.toBlob(r,k=='jpg'?'image/jpeg':'image/png',.93))});save(blob,k=='jpg'?'jpg':'png','photo');say('Image saved — download started automatically')});

for(const id of['layout','skin','style','pal','trail']){const s=$(id),box=document.createElement('div');box.className='chips';s.hidden=true;s.after(box);
 for(const o of s.options){const b=document.createElement('button');b.type='button';b.textContent=o.text;b.dataset.v=o.value;b.setAttribute('aria-pressed',o.selected);b.onclick=()=>{if(busy)return;s.value=o.value;[...box.children].forEach(e=>e.setAttribute('aria-pressed',e==b));s.onchange()};box.append(b)}}
$('home').ondragover=e=>e.preventDefault();$('home').ondrop=e=>{e.preventDefault();if(busy)return;$('file').files=e.dataTransfer.files;$('file').onchange()};
const show=v=>document.body.dataset.screen=v;
for(const[name,l,m,pl,sk='pop',tr='glow']of[['Neon Night','card','dark','neon'],['Sunset Poster','poster','dark','sunset'],['Light Atlas','minimal','positron','ocean'],['Postcard','card','liberty','mono'],['Recap Story','recap','dark','neon'],['Boarding Pass','recap','positron','ocean','ticket','dash'],['Synthwave','recap','dark','neon','synth'],['Blueprint','porthole','positron|invert(1) sepia(1) saturate(4) hue-rotate(175deg)','ocean','pop','sketch'],['Road Movie','film','dark','sunset','pop','comet']]){
 const b=document.createElement('button'),bg=m=='dark'?'#223049':m=='positron'?'#dfe3e6':'#bfe0a8';
 b.innerHTML=`<svg viewBox="0 0 100 100" style="background:${bg};border-radius:8px"><path stroke="${PAL[pl][0]}" d="M8 80 C35 75 25 30 55 38 S75 70 92 18"/><path stroke="${PAL[pl][1]||PAL[pl][0]}" d="M12 25 Q50 20 55 60 T90 82"/></svg>${name}`;
 b.onclick=()=>guard(async()=>{for(const[id,v]of[['layout',l],['style',m],['pal',pl],['skin',sk],['trail',tr]]){$(id).value=v;$(id).nextElementSibling.querySelectorAll('button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.v==v))}show('edit');await refresh()});$('grid').append(b)}
const tabs=[...document.querySelectorAll('nav button')];tabs.forEach((b,i)=>b.onclick=()=>{tabs.forEach((t,j)=>t.setAttribute('aria-selected',i==j));document.querySelectorAll('.tab').forEach((t,j)=>t.classList.toggle('on',i==j))});
$('back').onclick=()=>{job++;show('home')};$('open').onclick=()=>{if(!busy)job++;$('sheet').hidden=false};$('close').onclick=()=>$('sheet').hidden=true;
$('seek').oninput=async()=>{const id=++job;if(!map||busy)return;const f=+$('seek').value;await move(f);if(id==job)draw(f)};
/* Five extra theme layouts (Satellite Classic, Dark Dashboard, Light Rail, Neon HUD, Vintage Ticket). */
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
 if(!alpha){drawMapLayer(f);drawPlaceLabels(f,th.layout=='rail'?190:0,th.layout=='dashboard'?150:th.layout=='tiket'?-60:0)}
 const g=Math.min(1,f/(N-3*$('fps').value)),cur=g<1?idx(g):T.length-1,end=g>=1;
 let km=total,head;x.lineCap=x.lineJoin='round';x.globalCompositeOperation=light?'source-over':'lighter';
 for(let i=0;i<=cur;i++){const t=T[i],live=g<1&&i==cur,h=live?Math.max(0,(g-t.s)/(t.e-t.s)):1,m=(t.q.length-1)*h,n=Math.floor(m),pts=t.q.slice(0,n+1);
  if(n<t.q.length-1){const a=t.q[n],b=t.q[n+1];pts.push([a[0]+(b[0]-a[0])*(m-n),a[1]+(b[1]-a[1])*(m-n)])}
  if(live)km=t.b+t.k*h;
  let P=pts.map(([a,b])=>[X(a),Y(b)]);
  if(!live&&P.every(([a,b])=>a<-80||a>W+80||b<-80||b>H+80))continue;
  if(P.length>3){const Q=[P[0]];for(let j=1;j<P.length-1;j++){const l=Q.at(-1);if((P[j][0]-l[0])**2+(P[j][1]-l[1])**2>=9)Q.push(P[j])}Q.push(P.at(-1));P=Q}
  trail(P,th.cols[i%8],live,cur-i,f,light);if(live)head=P}
 x.globalCompositeOperation='source-over';if(head)marker(head,ink,f);
 const MON='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
 const nf=n=>Math.round(n).toLocaleString('en-US'),num=nf(km),acc=th.cols[cur%8];
 const title=$('title').value,year=T[0].d.slice(0,4)==T.at(-1).d.slice(0,4)?T[0].d.slice(0,4):T[0].d.slice(0,4)+'–'+T.at(-1).d.slice(0,4);
 const tripTxt=(end?T.length:cur+1)+' / '+T.length+' trip';
 const label=end?'TOTAL DISTANCE':T[cur].d,sub=end?days+' active days · '+T.length+' trips':'+'+T[cur].k.toFixed(1)+' km this trip';
 const mmap=new Map();T.forEach((t,i)=>{const k=t.d.slice(0,7);if(!mmap.has(k))mmap.set(k,{full:0,got:0});const o=mmap.get(k);o.full+=t.k;o.got+=end||i<cur?t.k:i==cur?km-t.b:0});
 const ms=[...mmap.entries()],max=Math.max(...ms.map(m=>m[1].full),1);
 const put2=(s,px,py,sz,col,al='left',wt=700,sp=0,fam='system-ui',max=960)=>{let z=sz;x.font=`${wt} ${z}px ${fam}`;try{x.letterSpacing=sp+'px'}catch(e){}while(x.measureText(s).width+Math.max(0,String(s).length-1)*sp>max&&z>13){z-=2;x.font=`${wt} ${z}px ${fam}`}x.fillStyle=col;x.textAlign=al;x.fillText(s,px,py);const w=x.measureText(s).width+Math.max(0,String(s).length-1)*sp;try{x.letterSpacing='0px'}catch(e){}return w};
 const bx=(px,py,w,hh,r,col)=>{x.fillStyle=col;x.beginPath();x.roundRect(px,py,w,hh,r);x.fill()};
 const ln=(x1,y1,x2,y2,col,w=4)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()};
 const COND="'Arial Narrow','Roboto Condensed',system-ui",MONO="ui-monospace,Menlo,Consolas,monospace",SERIF="Georgia,'Times New Roman',serif",LIGHT="'Helvetica Neue',system-ui";
 const mlabel=k=>MON[+k.slice(5)-1].toUpperCase();
 if(th.layout=='klasik'){
  for(const[y0,y1]of[[0,430],[H,1050]]){const gr=x.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,th.grad+'f2');gr.addColorStop(1,th.grad+'00');x.fillStyle=gr;x.fillRect(0,Math.min(y0,y1),W,Math.abs(y1-y0))}
  put2(title.toUpperCase(),72,140,30,th.muted,'left',600,9,'system-ui',640);put2(year,66,265,132,ink,'left',800,-2,'system-ui',640);
  bx(752,112,256,70,35,th.pill);put2(tripTxt,880,158,30,ink,'center',600);
  bx(48,1330,984,480,48,th.panel);bx(96,1330,160,8,4,acc);
  put2(label,96,1410,30,th.muted,'left',600,6);
  const nw=put2(num,90,1560,160,ink,'left',800,-3,'system-ui',720);put2('km',110+nw,1560,56,acc);
  put2(sub,96,1622,34,th.sub,'left',500,0,'system-ui',880);
  const cw=888/ms.length;
  ms.forEach(([k,o],j)=>{const px=96+j*cw,w=Math.max(8,cw-24);bx(px,1670,w,14,7,th.track);if(o.got>0)bx(px,1670,Math.max(8,w*o.got/max),14,7,th.cols[j*2%8]);
   if(ms.length<=12){put2(mlabel(k),px,1730,28,th.muted,'left',600,3,'system-ui',Math.max(40,cw*.42));put2(nf(o.got)+' km',px+w,1730,28,ink,'right',600,0,'system-ui',Math.max(50,cw*.55))}});
 }else if(th.layout=='dashboard'){
  bx(40,44,1000,404,36,th.panel);bx(84,44,220,8,4,acc);
  put2(title.toUpperCase()+' · '+year,84,124,30,th.muted,'left',700,5,COND,600);
  bx(724,84,272,64,32,th.pill);put2(tripTxt,860,127,30,ink,'center',700,0,COND);
  put2(label,84,198,28,th.muted,'left',600,5,COND);
  const nw=put2(num,80,344,168,ink,'left',800,-2,COND,700);put2('km',100+nw,344,58,acc,'left',800,0,COND);
  put2(sub,84,404,32,th.sub,'left',500,0,COND,900);
  bx(40,476,1000,10,5,th.track);bx(40,476,Math.max(10,1000*g),10,5,acc);
  let sx=40;ms.forEach(([k,o])=>{const w=1000*o.full/total;if(ms.length<=12&&w>56)put2(mlabel(k),sx+6,528,24,th.muted,'left',700,3,COND,w-12);sx+=w});
  bx(40,1636,1000,196,32,th.panel);
  const cw=912/ms.length;
  ms.forEach(([k,o],j)=>{const px=84+j*cw,w=Math.max(8,cw-24);bx(px,1704,w,14,7,th.track);if(o.got>0)bx(px,1704,Math.max(8,w*o.got/max),14,7,th.cols[j*2%8]);
   if(ms.length<=12){put2(mlabel(k),px,1678,26,th.muted,'left',700,3,COND,Math.max(40,cw*.42));put2(nf(o.got)+' km',px+w,1678,26,ink,'right',700,0,COND,Math.max(50,cw*.55));
   put2(nf(o.full)+' km total',px,1772,24,th.muted,'left',500,0,COND,Math.max(60,cw-24))}});
 }else if(th.layout=='rail'){
  x.fillStyle=th.panel;x.fillRect(0,0,372,H);x.fillStyle=acc;x.fillRect(372,0,6,H);
  x.save();x.translate(62,H/2);x.rotate(-Math.PI/2);put2(title.toUpperCase(),0,0,26,th.muted,'center',600,12,LIGHT);x.restore();
  put2(year,112,196,86,ink,'left',300,-2,LIGHT,220);
  ln(112,232,316,232,acc,4);
  put2(label,112,300,21,th.muted,'left',600,1,LIGHT,220);
  put2(num,108,428,92,ink,'left',300,-2,LIGHT,224);
  put2('km',112,492,40,acc,'left',600,0,LIGHT);
  bx(108,536,224,62,31,th.pill);put2(tripTxt,220,577,27,ink,'center',600,0,LIGHT);
  put2(end?days+' active days':'+'+T[cur].k.toFixed(1)+' km',112,668,30,th.sub,'left',500,0,LIGHT,220);
  put2(end?T.length+' trips':'this trip',112,714,30,th.sub,'left',500,0,LIGHT,220);
  const step=Math.min(150,980/Math.max(ms.length,1));
  ms.forEach(([k,o],j)=>{const py=806+j*step;put2(mlabel(k),112,py,26,th.muted,'left',600,3,LIGHT,84);
   put2(nf(o.got)+' km',316,py,26,ink,'right',600,0,LIGHT,112);
   bx(112,py+22,204,10,5,th.track);if(o.got>0)bx(112,py+22,Math.max(10,204*o.got/max),10,5,th.cols[j*2%8])});
 }else if(th.layout=='hud'){
  const B=36,L=96;for(const[cx,cy,dx,dy]of[[B,B,1,1],[W-B,B,-1,1],[B,H-B,1,-1],[W-B,H-B,-1,-1]]){ln(cx,cy,cx+dx*L,cy,acc,6);ln(cx,cy,cx,cy+dy*L,acc,6)}
  put2(title.toUpperCase(),W/2,116,30,th.muted,'center',700,12,MONO,820);
  put2(year,W/2,208,76,ink,'center',800,18,MONO);
  bx(56,248,252,62,10,th.pill);put2(tripTxt,182,289,27,ink,'center',700,0,MONO);
  put2(Math.round(g*100)+'%',1024,289,34,acc,'right',800,0,MONO);
  bx(1012,420,10,980,5,th.track);const ph=980*g;bx(1012,1400-ph,10,Math.max(10,ph),5,acc);
  const cw=Math.min(216,968/Math.max(ms.length,1));
  ms.forEach(([k,o],j)=>{const px=56+j*cw;bx(px,1496,cw-20,92,12,th.panel);put2(mlabel(k),px+20,1540,24,th.muted,'left',700,3,MONO);
   put2(nf(o.got)+' km',px+20,1576,27,ink,'left',700,0,MONO,Math.max(50,cw-56))});
  put2(label,1000,1648,26,th.muted,'right',700,4,MONO);
  put2(num+' km',1000,1796,132,ink,'right',800,-2,MONO,920);
  put2(sub,1000,1846,28,th.sub,'right',500,0,MONO,920);
 }else if(th.layout=='tiket'){
  x.fillStyle=th.bg;x.fillRect(0,0,W,292);x.fillRect(0,1428,W,H-1428);x.fillRect(0,292,56,1136);x.fillRect(W-56,292,56,1136);
  x.strokeStyle=th.muted;x.lineWidth=3;x.strokeRect(56,292,W-112,1136);x.lineWidth=1;x.strokeRect(68,304,W-136,1112);
  put2(title,470,158,76,ink,'center',700,0,SERIF,680);
  put2('— '+year+' —',W/2,238,42,th.muted,'center',500,6,SERIF);
  x.save();x.translate(888,84);x.rotate(-.09);bx(-118,-40,236,80,10,th.pill);x.strokeStyle=acc;x.lineWidth=3;x.setLineDash([8,6]);x.beginPath();x.roundRect(-118,-40,236,80,10);x.stroke();x.setLineDash([]);
  put2(tripTxt,0,11,27,ink,'center',700,0,SERIF);x.restore();
  bx(56,1464,968,356,24,th.panel);
  x.setLineDash([10,8]);ln(88,1464,992,1464,th.muted,2);x.setLineDash([]);
  put2(label,104,1560,27,th.muted,'left',600,4,SERIF,560);
  const nw=put2(num,100,1708,138,ink,'left',700,-2,SERIF,460);put2('km',122+nw,1708,50,acc,'left',700,0,SERIF);
  put2(sub,104,1772,31,th.sub,'left',500,0,SERIF,560);
  const step=Math.min(76,230/Math.max(ms.length,1));
  ms.forEach(([k,o],j)=>{const py=1560+j*step;put2(MON[+k.slice(5)-1],712,py,30,th.muted,'left',600,2,SERIF,110);
   put2(nf(o.got)+' km',976,py,30,ink,'right',700,0,SERIF,140)});
 }
 x.fillStyle=th.panel;x.fillRect(0,1876,W,44);
 put2('OpenFreeMap © OpenMapTiles · Data © OpenStreetMap contributors',W/2,1906,20,th.muted,'center',400);
};
})();
/* Picker previews: mini visual thumbnail (sample map + route + panel) for every
   template / layout / recap design / map style / colour / trail choice.
   Pure addition — click handlers, import and export are untouched. */
(function(){
const css=document.createElement('style');
css.textContent='#grid button{height:auto;padding:10px 8px;gap:8px;justify-content:flex-start}'
 +'#grid canvas.pv{width:auto;height:212px;aspect-ratio:9/16;border-radius:12px;box-shadow:0 6px 18px #0008}'
 +'.chips button{height:auto;flex:1 0 88px;padding:7px 6px;gap:6px;justify-content:flex-start}'
 +'.chips button:before{display:none}'
 +'.chips canvas.pv{width:auto;height:82px;aspect-ratio:3/4;border-radius:9px;box-shadow:0 4px 12px #0007}'
 +'.pvlab{display:block;line-height:1.15;text-align:center}';
document.head.append(css);
const PALP={neon:['#4df3ff','#ff4d8d','#ffd23f','#6dff6d','#b77bff'],sunset:['#ff5e5b','#ff9f1c','#ffd23f','#f72585'],ocean:['#00e5ff','#4895ef','#4361ee','#2ec4b6'],mono:['#ff3b6b','#ff3b6b','#ff3b6b']};
const MAPS={
 dark:{bg:'#16233d',block:'#1d2c4a',street:'#33466e',major:'#46598a',park:'#173d2e',water:'#123a5e',ink:'#fff',panel:'rgba(7,16,30,.88)',muted:'#9fb3c8'},
 light:{bg:'#e8ebee',block:'#dde3e8',street:'#ffffff',major:'#c3ccd4',park:'#cfe6c8',water:'#b9d9f2',ink:'#14202b',panel:'rgba(255,255,255,.92)',muted:'#5b6b78'},
 liberty:{bg:'#eef3e2',block:'#e2ecd2',street:'#ffffff',major:'#f2c879',park:'#b9dd9a',water:'#a8d0f0',ink:'#1c2b1a',panel:'rgba(255,255,255,.9)',muted:'#5f705c'},
 bright:{bg:'#fdf3d8',block:'#fbe9bd',street:'#ffffff',major:'#f6b352',park:'#cdeeb0',water:'#9ecdf5',ink:'#33270f',panel:'rgba(255,252,240,.92)',muted:'#7a6a45'},
 vintage:{bg:'#e8dcc3',block:'#ddcdaa',street:'#f7efdb',major:'#c9a86a',park:'#c2c08d',water:'#a9bfae',ink:'#3d2c1e',panel:'rgba(250,243,227,.94)',muted:'#7a6752'},
 blueprint:{bg:'#0d3f8c',block:'#124a9e',street:'#7fb2ea',major:'#cfe6ff',park:'#155a7a',water:'#0a2f66',ink:'#fff',panel:'rgba(6,32,74,.9)',muted:'#a9cdf5'},
 noir:{bg:'#17181a',block:'#212226',street:'#3a3b40',major:'#5a5b61',park:'#26282a',water:'#101114',ink:'#fff',panel:'rgba(10,10,12,.9)',muted:'#a7a8ad'},
 hud:{bg:'#0b0322',block:'#170845',street:'#3d1470',major:'#6a1fb0',park:'#0e2b3a',water:'#120a4a',ink:'#fff',panel:'rgba(12,2,32,.88)',muted:'#b8a6ff'}};
function mapKey(v){v=String(v||'dark');if(v.includes('invert'))return'blueprint';if(v.includes('sepia'))return'vintage';if(v.includes('grayscale'))return'noir';if(v.startsWith('positron'))return'light';if(v.startsWith('liberty'))return'liberty';if(v.startsWith('bright'))return'bright';return'dark'}
const PTS=[[.16,.74],[.28,.60],[.24,.46],[.40,.52],[.50,.38],[.64,.45],[.76,.30],[.87,.36]];
const PTS2=[[.14,.30],[.30,.26],[.44,.34],[.58,.58],[.72,.66],[.86,.60]];
function preview(o){
 const c=document.createElement('canvas');c.className='pv';c.width=o.big?216:180;c.height=o.big?384:240;
 const g=c.getContext('2d'),W=c.width,H=c.height,u=W/180;
 const m=MAPS[o.map||'dark']||MAPS.dark,cols=o.cols||PALP.neon;
 const R=(x,y,w,h,col,r=0)=>{g.fillStyle=col;g.beginPath();g.roundRect(x*u,y*u,w*u,h*u,r*u);g.fill()};
 const L=(x1,y1,x2,y2,col,w=2)=>{g.strokeStyle=col;g.lineWidth=w*u;g.beginPath();g.moveTo(x1*u,y1*u);g.lineTo(x2*u,y2*u);g.stroke()};
 const T=(s,x,y,sz,col,al='left',wt=800,fam='system-ui')=>{g.font=wt+' '+(sz*u)+'px '+fam;g.fillStyle=col;g.textAlign=al;g.fillText(s,x*u,y*u)};
 const path=(pts,dx=0,dy=0)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo((p[0]*180+dx)*u,(p[1]*(H/u)+dy)*u):g.moveTo((p[0]*180+dx)*u,(p[1]*(H/u)+dy)*u))};
 /* fake map: blocks, park, water, street grid */
 g.fillStyle=m.bg;g.fillRect(0,0,W,H);
 let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 for(let i=0;i<26;i++)R(rnd()*170,rnd()*(H/u-14),10+rnd()*26,8+rnd()*20,m.block,2);
 g.fillStyle=m.park;g.beginPath();g.ellipse(34*u,(H/u*.22)*u,42*u,26*u,.5,0,7);g.fill();
 g.fillStyle=m.water;g.beginPath();g.ellipse(168*u,(H/u*.82)*u,52*u,34*u,-.4,0,7);g.fill();
 for(let i=-4;i<10;i++){L(i*28,0,i*28+50,H/u,m.street,3);L(0,i*30,180,i*30-36,m.street,3)}
 for(let i=0;i<4;i++){L(i*58-10,0,i*58+44,H/u,m.major,5);L(0,i*74+20,180,i*74-16,m.major,5)}
 /* routes */
 const route=(pts,style)=>{
  if(style=='dots'){pts.forEach((p,i)=>{g.fillStyle=cols[i%cols.length];g.beginPath();g.arc(p[0]*180*u,p[1]*H,4.4*u,0,7);g.fill()});return}
  if(style=='road'){g.lineCap='round';path(pts);g.strokeStyle='#f5f7fa';g.lineWidth=8*u;g.stroke();path(pts);g.strokeStyle='#8d9ab8';g.lineWidth=1.6*u;g.setLineDash([7*u,6*u]);g.stroke();g.setLineDash([]);return}
  if(style=='ribbon'){path(pts,3,4);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=9*u;g.lineCap='round';g.stroke()}
  for(let i=1;i<pts.length;i++){
   g.beginPath();g.moveTo(pts[i-1][0]*180*u,pts[i-1][1]*H);g.lineTo(pts[i][0]*180*u,pts[i][1]*H);
   g.strokeStyle=cols[(i-1)%cols.length];g.lineCap='round';
   g.lineWidth=(style=='ribbon'?8:style=='comet'?3+i*.8:4.6)*u;
   g.shadowColor=style=='glow'||style=='comet'?cols[(i-1)%cols.length]:'transparent';g.shadowBlur=style=='glow'?9*u:0;
   if(style=='dash')g.setLineDash([8*u,6*u]);g.stroke();g.setLineDash([]);g.shadowBlur=0;
   if(style=='sketch'){g.beginPath();g.moveTo(pts[i-1][0]*180*u+2*u,pts[i-1][1]*H-2*u);g.lineTo(pts[i][0]*180*u-2*u,pts[i][1]*H+2*u);g.globalAlpha=.55;g.lineWidth=2*u;g.stroke();g.globalAlpha=1}
  }
  const e=pts[pts.length-1];g.fillStyle='#fff';g.beginPath();g.arc(e[0]*180*u,e[1]*H,5*u,0,7);g.fill();
  g.strokeStyle=cols[0];g.lineWidth=2.6*u;g.stroke();
 };
 route(PTS2,o.trail);route(PTS,o.trail);
 const hh=H/u,lay=o.layout||'card',ink=m.ink,acc=cols[0];
 const km=(x,y,sz,al='left',col=ink)=>T('128 km',x,y,sz,col,al,900);
 const title=(x,y,sz=13,al='left',col=ink)=>T('My Journeys',x,y,sz,col,al,800);
 if(o.skin){ /* recap designs */
  if(o.skin=='ticket'){R(10,hh*.16,160,hh*.62,'#f7f3ea',10);R(10,hh*.16,160,26,'#4361ee',10);T('BOARDING PASS',90,hh*.16+18,11,'#fff','center');L(22,hh*.52,158,hh*.52,'#b9b2a2',2);km(22,hh*.70,24,'left','#17213a');T('2026 · 42 trips',22,hh*.70+18,10,'#6b7280')}
  else if(o.skin=='synth'){g.fillStyle='#150a2e';g.fillRect(0,0,W,H);const gr=g.createLinearGradient(0,hh*.3*u,0,hh*.62*u);gr.addColorStop(0,'#ffd23f');gr.addColorStop(1,'#ff2e88');g.fillStyle=gr;g.beginPath();g.arc(90*u,hh*.62*u,58*u,Math.PI,0);g.fill();for(let i=0;i<5;i++)R(20,hh*.44+i*9,140,3,'#150a2e');for(let i=-4;i<=4;i++)L(90+i*8,hh*.62,90+i*34,hh,'#ff2e88',2);title(90,34,15,'center');km(90,hh-18,24,'center','#4df3ff')}
  else if(o.skin=='orbit'){g.fillStyle='#050816';g.fillRect(0,0,W,H);for(let i=0;i<40;i++)R(rnd()*176,rnd()*hh,2,2,'rgba(255,255,255,.7)');for(let i=1;i<4;i++){g.strokeStyle='#ffffff33';g.lineWidth=1.6*u;g.beginPath();g.arc(90*u,hh*.55*u,i*30*u,0,7);g.stroke();g.fillStyle=cols[i%cols.length];g.beginPath();g.arc((90+i*30*Math.cos(i*2))*u,(hh*.55+i*30*Math.sin(i*2))*u,5*u,0,7);g.fill()}title(90,34,15,'center');km(90,hh-18,24,'center')}
  else if(o.skin=='news'){g.fillStyle='#f4efe4';g.fillRect(0,0,W,H);T('THE JOURNEY POST',90,34,14,'#17130f','center',900,'Georgia,serif');L(14,44,166,44,'#17130f',2);for(let i=0;i<7;i++){R(16,hh*.30+i*13,66,5,'#c9c2b2',2);R(98,hh*.30+i*13,66,5,'#c9c2b2',2)}km(90,hh-24,26,'center','#17130f')}
  else{g.fillStyle='#141bff';g.fillRect(0,0,W,H*.42);g.fillStyle='#ff4d6d';g.fillRect(0,H*.42,W,H*.30);g.fillStyle='#d4ff3f';g.fillRect(0,H*.72,W,H*.28);T('2026',16,hh*.28,36,'#fff','left',900);T('WRAPPED',16,hh*.28+34,19,'#fff','left',900);km(16,hh*.64,30,'left','#fff');T('42 trips',16,hh*.86,16,'#17213a')}
  return c;
 }
 if(lay=='minimal'){title(14,30,14);km(14,hh-16,22)}
 else if(lay=='poster'){R(0,hh-84,180,84,m.panel);R(14,hh-72,26,4,acc);T('MY JOURNEYS',14,hh-50,13,ink);km(14,hh-16,30,'left',acc)}
 else if(lay=='porthole'){g.fillStyle=m.panel;g.beginPath();g.rect(0,0,W,H);g.arc(90*u,hh*.46*u,76*u,0,7,true);g.fill('evenodd');g.strokeStyle=acc;g.lineWidth=4*u;g.beginPath();g.arc(90*u,hh*.46*u,79*u,-1.2,2.6);g.stroke();title(90,30,14,'center');km(90,hh-22,26,'center')}
 else if(lay=='postcard'){g.fillStyle='#f7f1e3';g.beginPath();g.rect(0,0,W,H);g.rect(12*u,54*u,156*u,(hh-118)*u);g.fill('evenodd');T('Greetings from the road',90,30,12,'#17130f','center',800,'Georgia,serif');T('My Journeys',90,47,10,'#a33','center');km(14,hh-18,24,'left','#17130f');g.strokeStyle='#a33';g.setLineDash([4*u,3*u]);g.lineWidth=2*u;g.strokeRect(138*u,(hh-52)*u,30*u,38*u);g.setLineDash([]);T('✈',153,hh-24,16,'#a33','center')}
 else if(lay=='dash'){title(14,30,13);R(10,hh-92,160,80,m.panel,14);for(let i=0;i<24;i++){const a=Math.PI+i/23*Math.PI;g.strokeStyle=i<16?acc:'#8888';g.lineWidth=6*u;g.beginPath();g.arc(90*u,(hh-18)*u,46*u,a,a+.09);g.stroke()}km(90,hh-30,20,'center')}
 else if(lay=='film'){R(0,0,180,44,'#050505');R(0,hh-44,180,44,'#050505');for(let i=0;i<8;i++){R(8+i*22,8,12,9,'#e8e8e8',2);R(8+i*22,hh-18,12,9,'#e8e8e8',2)}title(14,36,13,'left','#fff');km(14,hh-14,20,'left','#fff')}
 else if(lay=='big'){T('128',8,hh-26,44,ink,'left',900);T('km',94,hh-26,18,acc);title(14,30,13)}
 else if(lay=='recap'){R(12,hh*.14,156,hh*.34,'#141bff',12);T('2026',24,hh*.14+42,30,'#fff','left',900);R(12,hh*.54,156,hh*.26,'#ff4d6d',12);km(24,hh*.54+44,26,'left','#fff')}
 else if(lay=='dashboard'){R(8,10,164,72,m.panel,12);T('TOTAL DISTANCE',18,27,8,m.muted);km(18,55,24);R(18,66,144,5,'#ffffff2a',3);R(18,66,96,5,acc,3);for(let i=0;i<3;i++){R(8+i*56,hh-42,50,32,m.panel,8);T(['JAN','FEB','MAR'][i],16+i*56,hh-28,8,m.muted);T((30+i*14)+' km',16+i*56,hh-15,10,ink)}}
 else if(lay=='rail'){R(0,0,62,hh,'rgba(255,255,255,.94)');R(62,0,3,hh,acc);T('2026',10,34,15,'#14202b','left',900);T('128',10,72,22,'#14202b','left',900);T('km',10,90,11,'#5b6b78');for(let i=0;i<4;i++){T(['JAN','FEB','MAR','APR'][i],10,124+i*26,8,'#5b6b78');R(10,130+i*26,34-i*5,4,cols[i%cols.length],2)}}
 else if(lay=='hud'){g.strokeStyle=acc;g.lineWidth=3*u;for(const[cx,cy,sx,sy]of[[10,10,1,1],[170,10,-1,1],[10,hh-10,1,-1],[170,hh-10,-1,-1]]){g.beginPath();g.moveTo((cx+sx*22)*u,cy*u);g.lineTo(cx*u,cy*u);g.lineTo(cx*u,(cy+sy*22)*u);g.stroke()}title(90,32,12,'center');R(158,54,6,hh*.5,'#ffffff2a',3);R(158,54+hh*.18,6,hh*.32,acc,3);km(166,hh-20,24,'right')}
 else if(lay=='tiket'){g.fillStyle='#e8dcc3';g.beginPath();g.rect(0,0,W,H);g.rect(10*u,52*u,160*u,(hh-138)*u);g.fill('evenodd');g.strokeStyle='#7a6752';g.lineWidth=2*u;g.strokeRect(10*u,52*u,160*u,(hh-138)*u);T('My Journeys',78,30,14,'#3d2c1e','center',800,'Georgia,serif');R(128,12,44,20,'rgba(61,44,30,.1)',5);T('42 trips',150,26,9,'#3d2c1e','center');R(10,hh-78,160,64,'rgba(250,243,227,.96)',8);g.setLineDash([5*u,4*u]);L(18,hh-78,162,hh-78,'#7a6752',2);g.setLineDash([]);km(20,hh-34,26,'left','#3d2c1e')}
 else{ /* card + satellite-classic */
  R(10,12,112,30,m.panel,9);title(18,32,12);
  R(128,12,42,22,m.panel,11);T('42 trips',149,27,9,ink,'center');
  R(10,hh-78,160,66,m.panel,12);T('2026',20,hh-56,9,acc);km(20,hh-24,25);T('42 trips',112,hh-24,9,m.muted)}
 return c;
}
const LAYOUTMAP={'satelit-klasik':{layout:'card',map:'dark'},'dark-dashboard':{layout:'dashboard',map:'dark'},'terang-rail':{layout:'rail',map:'light',cols:['#0077b6','#d9046c','#d99a00','#1a936f']},'neon-hud':{layout:'hud',map:'hud',cols:['#00f5ff','#ff2ea6','#ffe600','#39ff6a']},'vintage-tiket':{layout:'tiket',map:'vintage',cols:['#a63d2f','#c97b2d','#7d8c3c','#3f6d5a']}};
function enhance(btn,label,opts){
 btn.textContent='';btn.append(preview(opts));
 const s=document.createElement('span');s.className='pvlab';s.textContent=label;btn.append(s);
 btn.setAttribute('aria-label',label);
}
const TPL={'Neon Night':{layout:'card',map:'dark',cols:PALP.neon},'Sunset Poster':{layout:'poster',map:'dark',cols:PALP.sunset},'Light Atlas':{layout:'minimal',map:'light',cols:PALP.ocean},'Postcard':{layout:'postcard',map:'liberty',cols:PALP.mono},'Recap Story':{skin:'pop'},'Boarding Pass':{skin:'ticket'},'Synthwave':{skin:'synth'},'Blueprint':{layout:'porthole',map:'blueprint',cols:PALP.ocean,trail:'sketch'},'Road Movie':{layout:'film',map:'dark',cols:PALP.sunset,trail:'comet'},
 'Satellite Classic':LAYOUTMAP['satelit-klasik'],'Dark Dashboard':LAYOUTMAP['dark-dashboard'],'Light Rail':LAYOUTMAP['terang-rail'],'Neon HUD':LAYOUTMAP['neon-hud'],'Vintage Ticket':LAYOUTMAP['vintage-tiket']};
document.querySelectorAll('#grid button').forEach(b=>{
 const label=b.textContent.trim();enhance(b,label,Object.assign({big:true},TPL[label]||{layout:'card'}));
});
document.querySelectorAll('.chips').forEach(box=>{
 const sel=box.previousElementSibling,id=sel&&sel.id;
 box.querySelectorAll('button').forEach(b=>{
  const v=b.dataset.v,label=b.textContent.trim();let o={layout:'card'};
  if(id=='layout')o=LAYOUTMAP[v]||{layout:v,map:v=='postcard'?'liberty':'dark'};
  else if(id=='skin')o={skin:v};
  else if(id=='style')o={layout:'card',map:mapKey(v)};
  else if(id=='pal')o={layout:'card',map:'dark',cols:PALP[v]||PALP.neon};
  else if(id=='trail')o={layout:'card',map:'dark',trail:v};
  enhance(b,label,o);
 });
});
})();
/* Template categories: Map (routes on a map) vs Recap (stats/highlights). */
(function(){
 const RECAP=new Set(['Recap Story','Boarding Pass','Synthwave']);
 const cards=[...document.querySelectorAll('#grid button')];
 const counts={all:cards.length,map:0,recap:0};
 for(const b of cards){
  const label=(b.getAttribute('aria-label')||b.textContent).trim();
  const cat=RECAP.has(label)?'recap':'map';
  b.dataset.category=cat;counts[cat]++;
  const badge=document.createElement('span');
  badge.textContent=cat=='recap'?'Recap':'Map';
  badge.style.cssText='font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:3px 9px;border-radius:999px;background:'+(cat=='recap'?'rgba(255,77,109,.18);color:#ff8fa5':'rgba(77,243,255,.14);color:#7deffc');
  b.append(badge);
 }
 const notes={
  all:'Map templates show your routes on a map. Recap templates focus on your stats and highlights.',
  map:'Map templates — your routes drawn on a map.',
  recap:'Recap templates — your stats and highlights, no map needed.'};
 const tabs=[...document.querySelectorAll('#tpl-cats button')];
 function pick(cat){
  for(const t of tabs){const on=t.dataset.cat==cat;t.setAttribute('aria-selected',on);t.style.opacity=on?'1':'.55';t.style.background=on?'#fff':'var(--card)';t.style.color=on?'#0a1020':'#fff'}
  for(const b of cards)b.style.display=(cat=='all'||b.dataset.category==cat)?'':'none';
  document.getElementById('tpl-cat-note').textContent=notes[cat];
  document.getElementById('grid').scrollTop=0;
 }
 for(const t of tabs){
  t.textContent=t.textContent.trim()+' ('+counts[t.dataset.cat]+')';
  t.onclick=()=>pick(t.dataset.cat);
 }
 pick('all');
})();
/* Zoom motion blur toggle: redraw the current frame so the change is visible. */
(function(){
 const t=document.getElementById('motionblur');
 if(!t)return;
 try{const saved=localStorage.getItem('trailreel-motion-blur');if(saved!=null)t.checked=saved=='1'}catch(e){}
 t.addEventListener('change',async()=>{
  try{localStorage.setItem('trailreel-motion-blur',t.checked?'1':'0')}catch(e){}
  if(typeof CAM=='undefined'||!CAM.length||typeof map=='undefined'||!map||busy)return;
  const f=+$('seek').value;await move(f);draw(f);
 });
})();
/* Templates live in the editor now: mark the chosen template. */
document.querySelectorAll('#grid button').forEach(b=>{
 b.setAttribute('aria-pressed','false');
 b.addEventListener('click',()=>document.querySelectorAll('#grid button').forEach(e=>e.setAttribute('aria-pressed',e===b)));
});
