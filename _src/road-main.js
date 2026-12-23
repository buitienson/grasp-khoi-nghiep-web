// ---------- Con phố khởi nghiệp: 7 trạm dọc một con đường ----------
const SP=13,X=i=>i*SP,MID=X(3),N=(window.ROAD&&ROAD.stops.length)||7;
S.box(320,.1,140,MID,-.13,-30,'#a9bf6e',{k:5,ink:0});
S.box(320,.1,4.6,MID,-.09,-.8,'#a79a98',{k:4,ink:0});
S.box(320,.14,2.6,MID,0,-4.4,'#e6cfa8',{k:2,ink:.7});S.box(320,.16,.22,MID,0,-3.1,'#f4e6c8',{ink:.3});
S.box(320,.14,3.2,MID,0,3.1,'#e6cfa8',{k:2,ink:.7});S.box(320,.16,.22,MID,0,1.5,'#f4e6c8',{ink:.3});
for(let x=-30;x<120;x+=3)S.box(1.5,.02,.13,x,.005,-.8,'#fbeecb',{ink:0});
const ST=[
 {col:'#f9e8c0',shop:'#e8a52e',name:'Ý Tưởng',fl:2,sh:'#3c7a64'},
 {col:'#f0a77c',shop:'#e2523a',name:'Quán Vỉa Hè',fl:2,ivy:1},
 {col:'#f7dfa8',shop:'#2f8f86',name:'Xưởng Thử',fl:2,type:'gable',sh:'#4b7d9c',roof:'#bd5136'},
 {col:'#f3cdb0',shop:'#e8a52e',name:'Cửa Hàng',fl:3,balcony:1,sh:'#8a4b3c'},
 {col:'#d6e6f5',shop:'#2f7cf6',name:'Quỹ Đầu Tư',fl:4,sh:'#39576f',roof:'#3e5c8a'},
 {col:'#e3f1e0',shop:'#188038',name:'Phòng Lab',fl:3,sh:'#2f6b57',roof:'#5a8f6a'},
 {col:'#fbe3ec',shop:'#d9698a',name:'Kỳ Lân',fl:5,roof:'#7b5ea7',sh:'#7b5ea7',balcony:1}];
ST.forEach((o,i)=>house({x:X(i),z:-9.2,w:9,d:7,...o}));
const top=fl=>.4+fl*2.75;
// đạo cụ từng trạm
S.cyl(.45,.7,X(0)-2.4,top(2)+1.9,-9.4,'#9aa3a8');S.ball(1,X(0)-2.4,top(2)+3.2,-9.4,'#ffe27a',{g:1});
table(X(1)-2.6,-4.5,'#e2523a');sit(X(1)-3.46,.14,-4.5,Math.PI/2,{top:'#3d9a93',pants:'#2e3f63',hair:'#2a1c22',tail:1});sit(X(1)-1.74,.14,-4.5,-Math.PI/2,{top:'#f3ead2',pants:'#8b5a3c',hair:'#7d4a2c'});
for(const[a,b,c]of[[0,0,0],[.85,0,0],[.42,.8,0],[0,0,.85]])S.box(.8,.8,.8,X(2)+2.5+a,.14+b,-4.8+c,'#c99a5b',{k:2});
for(let i=0;i<4;i++)for(let j=0;j<5-i;j++)S.add(G.c16,.32,.13,.32,X(3)+2.2+i*.75,.14+j*.13,-4.4,'#f2b632',{ink:.6});bike(X(3)-3.4,-4.2,.1,'#2f8f86');
pot(X(4)-3.2,-4.4,1);pot(X(4)+3.2,-4.4,1);
for(const a of[2.4,3.7]){S.cyl(.55,2,X(5)+a,.14,-4.8,'#d5dee2');S.ball(.55,X(5)+a,2.14,-4.8,'#d5dee2')}
// cầu vồng ở đích
['#f0476b','#ff8f3c','#ffcf4a','#5ba04c','#3f9fdb','#7b5ea7'].forEach((c,j)=>{const r=3.6-j*.22;for(let i=0;i<14;i++){const a=Math.PI*i/14,b=Math.PI*(i+1)/14;S.rod([X(6)+Math.cos(a)*r,.1+Math.sin(a)*r,3.9],[X(6)+Math.cos(b)*r,.1+Math.sin(b)*r,3.9],.12,c,{ink:.5})}});
// cây, đèn, đồi
for(let i=-1;i<N;i++){tree(X(i)+6.5,-7.4,.62);lamp([X(i)+6.5,-3.5]);tree(X(i)+2,-17.5,1.1);if(i%2)tree(X(i)+9,-21,1.3,['#d9698a','#f191a8','#ffc4cd'])}
for(let i=0;i<46;i++){const s=R(2,3.6),x=R(-35,120),z=R(-26,-40);for(let j=0;j<3;j++)S.add(G.low,s,s*.9,s,x+R(-1.6,1.6),s*.6+R(0,1.2),z+R(-1.6,1.6),pick(['#4a8a4c','#6ba04e','#89b355']),{k:6})}
// cờ "bạn đang ở đây"
const cur=window.ROAD?ROAD.current:-1;if(cur>=0){const x=X(cur)+3.4;S.cyl(.05,3,x,.14,2.2,'#2c3444');S.box(1.1,.65,.05,x+.58,2.6,2.2,'#ffc83d',{s:.4});S.ball(.1,x,3.2,2.2,'#ffc83d')}

// ---------- Dựng cảnh ----------
const cv=$('rdc'),fr=cv.parentElement,rn=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
const scene=new THREE.Scene,cam=new THREE.PerspectiveCamera(34,1,.3,220);const town=S.mesh();scene.add(town);town.children.forEach(m=>{m.frustumCulled=false;m.matrixAutoUpdate=false});
SIGNS_AND_BLOB
// bóng đổ tính một lần
{const rt=new THREE.WebGLRenderTarget(2048,2048);rt.depthTexture=new THREE.DepthTexture(2048,2048,THREE.UnsignedIntType);const sc=new THREE.OrthographicCamera(-62,62,30,-30,1,160);sc.position.copy(SUN).multiplyScalar(70).add(new THREE.Vector3(MID,0,-6));sc.lookAt(MID,0,-6);sc.updateMatrixWorld();const o=new THREE.Scene,m=new THREE.Mesh(town.children[0].geometry,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));m.frustumCulled=false;o.add(m);rn.setRenderTarget(rt);rn.render(o,sc);rn.setRenderTarget(null);U.sm.value=rt.depthTexture;U.SM.value.multiplyMatrices(sc.projectionMatrix,sc.matrixWorldInverse)}
const car=makeCar('#ef6f2e');
// nhân vật chính và món đồ trên tay
const HB=new Build;human(HB,{top:'#ffc83d',pants:'#2f7cf6',hair:'#2a1c22',skin:'#efb78f',bag:'#e2523a'});const hph={value:0},hero=HB.mesh(hph);blob(hero,.95,.95,.02);hero.scale.setScalar(1.35);scene.add(hero);
const item=f=>{const B=new Build;f(B);const m=B.mesh();m.visible=false;hero.add(m);return m};
const items=[
 B=>{B.ball(.14,0,1.0,.34,'#ffe27a',{g:1});B.cyl(.06,.12,0,.84,.34,'#9aa3a8')},
 B=>{B.box(.3,.38,.06,0,.66,.3,'#e2523a');B.box(.25,.33,.02,0,.68,.34,'#fff3dc',{ink:0})},
 B=>{B.box(.32,.32,.32,0,.6,.34,'#c99a5b')},
 B=>{B.ball(.2,0,.74,.34,'#e8a52e');B.cyl(.07,.1,0,.9,.34,'#c47a1c')},
 B=>{B.box(.44,.32,.13,0,.5,.32,'#5d3827');B.box(.16,.06,.05,0,.83,.32,'#2a1c22')},
 B=>{B.add(G.cone,.15,.32,.15,0,.58,.34,'#9fe0c9');B.cyl(.05,.14,0,.9,.34,'#e8f3f0')}].map(item);
// kỳ lân ở đích
const UB=new Build,W='#fff8f2',MANE=['#f58aa8','#ffc83d','#7cc6e4','#8bbf6a','#c9a0dc'];
UB.add(G.ball,.36,.42,.62,0,1.05,0,W);for(const s of[-1,1])for(const f of[-1,1]){UB.cyl(.08,.78,s*.2,.22,f*.36,W,{l:s*f});UB.box(.17,.1,.17,s*.2,.16,f*.36,'#c9a0dc',{l:s*f})}
UB.rod([0,1.25,.42],[0,1.85,.68],.17,W);UB.add(G.ball,.2,.22,.34,0,1.92,.84,W);for(const s of[-1,1]){UB.ball(.035,s*.15,1.99,.92,'#221a22',{ink:0});UB.add(G.cone,.05,.15,.05,s*.1,2.08,.7,W)}
UB.add(G.cone,.07,.44,.07,0,2.06,.88,'#ffc83d',{rx:.5});for(let i=0;i<6;i++)UB.ball(.12,0,2.02-i*.15,.62-i*.07,MANE[i%5]);for(let i=0;i<5;i++)UB.ball(.13-i*.012,0,1.15-i*.12,-.62-i*.08,MANE[i%5]);
const uph={value:0},uni=UB.mesh(uph);blob(uni,1.4,1.6,.02);uni.visible=false;scene.add(uni);

// ---------- Cuộn trang điều khiển nhân vật ----------
const sec=$('rd'),live=!calm;let pick_=window.ROAD&&ROAD.current>=0?ROAD.current:0,vis=true;
const prog=()=>{const r=sec.getBoundingClientRect(),run=r.height-fr.offsetHeight;return run>10?Math.max(0,Math.min(1,(64-r.top)/run)):0};
const target=()=>{if(!live)return X(pick_);const t=prog()*(N-1),i=Math.min(N-2,Math.floor(t)),f=t-i,g=Math.max(0,Math.min(1,(f-.2)/.6));return X(i)+SP*g*g*(3-2*g)};
window.roadGo=i=>{if(!live){pick_=i;return}const r=sec.getBoundingClientRect(),run=r.height-fr.offsetHeight;scrollTo({top:scrollY+r.top-64+run*i/(N-1),behavior:'smooth'})};
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(fr);
let pr=Math.min(devicePixelRatio||1,1.75),hx=target(),cx=hx,st=-1,face=0,pop=0,time=0,last=0,ms=16,warm=0;
const size=()=>{const w=fr.clientWidth,h=fr.clientHeight;rn.setPixelRatio(pr);rn.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?58:32;cam.updateProjectionMatrix()};new ResizeObserver(size).observe(fr);size();
const tick=now=>{requestAnimationFrame(tick);const raw=now-last,dt=Math.min(.05,raw/1000||0);last=now;if(!vis||document.hidden)return;if(!calm)time+=dt;U.t.value=time;
const tx=target(),k=calm?1:1-Math.exp(-dt*5),ox=hx;hx+=(tx-hx)*k;const dx=hx-ox,mv=Math.abs(dx)>.004;
if(mv)hph.value+=Math.abs(dx)*2.4;else hph.value+=(Math.round(hph.value/Math.PI)*Math.PI-hph.value)*.2;uph.value=hph.value*.8;
face+=((mv?(dx>0?Math.PI/2:-Math.PI/2):0)-face)*(calm?1:1-Math.exp(-dt*8));
const s=Math.max(0,Math.min(N-1,Math.round(hx/SP)));if(s!=st){st=s;items.forEach((m,i)=>m.visible=i==s);window.ROAD&&ROAD.onStation(s)}
const end=hx>X(N-1)-.7;pop+=((end?1:0)-pop)*(calm?1:1-Math.exp(-dt*7));
hero.visible=pop<.5;uni.visible=pop>=.5;const b=mv?Math.abs(Math.sin(hph.value))*.05:0;
hero.position.set(hx,.14+b,3.1);hero.rotation.y=face;hero.scale.setScalar(1.35*Math.max(.01,1-pop*2));
uni.position.set(hx,.14+b+(pop>.5&&pop<.98?Math.sin(pop*Math.PI)*.6:0),3.1);uni.rotation.y=face;uni.scale.setScalar(1.8*Math.max(.01,(pop-.5)*2));
car.position.set(((time*6+40)%150+150)%150-30,Math.abs(Math.sin(time*9))*.012,-1.9);
cx+=(hx-cx)*(calm?1:1-Math.exp(-dt*4));const narrow=cam.aspect<1;cam.position.set(cx+(narrow?.5:1.6),narrow?4.6:4.4,narrow?17:16.5);cam.lookAt(cx+(narrow?.3:1.4),narrow?4.2:2.5,-4);
rn.render(scene,cam);if(raw<400)ms+=(raw-ms)*.05;if(++warm>90&&ms>24&&pr>.75){pr=Math.max(.75,pr*.85);size();warm=0}};
requestAnimationFrame(tick);
