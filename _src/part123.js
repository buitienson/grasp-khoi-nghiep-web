let seed=11;const R=(a=0,b=1)=>a+(b-a)*((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(R(0,a.length))];
const hex=h=>h.length==4?hex('#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3]):[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const raw=g=>{g=g.index?g.toNonIndexed():g;return{p:g.attributes.position.array,n:g.attributes.normal.array}};
const cylG=n=>raw(new THREE.CylinderGeometry(1,1,1,n).translate(0,.5,0));
const G={box:raw(new THREE.BoxGeometry(1,1,1).translate(0,.5,0)),c8:cylG(8),c16:cylG(16),cone:raw(new THREE.ConeGeometry(1,1,10).translate(0,.5,0)),ball:raw(new THREE.IcosahedronGeometry(1,2)),low:raw(new THREE.IcosahedronGeometry(1,1)),tiny:raw(new THREE.OctahedronGeometry(1,0)),ring:raw(new THREE.TorusGeometry(1,.09,6,18))};
// mái dốc: a = tỉ lệ chiều dài nóc (0..1)
const quad=(a,b,c,d)=>[...a,...b,...c,...a,...c,...d],flat=p=>{const n=new Float32Array(p.length),A=new THREE.Vector3,B=new THREE.Vector3,C=new THREE.Vector3;for(let i=0;i<p.length;i+=9){A.fromArray(p,i);B.fromArray(p,i+3);C.fromArray(p,i+6);B.sub(A);C.sub(A);B.cross(C).normalize();for(let j=0;j<3;j++)B.toArray(n,i+j*3)}return{p:new Float32Array(p),n}};
const roofG=a=>{const e=[[-.5,0,.5],[.5,0,.5],[.5,0,-.5],[-.5,0,-.5]],l=[-a/2,1,0],r=[a/2,1,0];return flat([...quad(e[0],e[1],r,l),...quad(e[2],e[3],l,r),...e[1],...e[2],...r,...e[3],...e[0],...l,...quad(e[3],e[2],e[1],e[0])])};
G.hip=roofG(.45);G.gable=roofG(1);
const taper=(tx,tz)=>{const p=Array.from(G.box.p);for(let i=0;i<p.length;i+=3)if(p[i+1]>.5){p[i]*=tx;p[i+2]*=tz}return flat(p)};
const v=new THREE.Vector3,nm=new THREE.Matrix3,m1=new THREE.Matrix4,q1=new THREE.Quaternion,eu=new THREE.Euler;
class Build{constructor(){this.d={position:[],normal:[],color:[],aK:[]};this.i={position:[],hull:[],aK:[]};this.m=new THREE.Matrix4}
at(x,y,z,ry,f){const o=this.m.clone();this.m.multiply(new THREE.Matrix4().makeRotationY(ry||0).setPosition(x,y,z));f();this.m=o}
// k: hoạ tiết, g: phát sáng ban đêm, s: đung đưa, l: tay chân
add(g,sx,sy,sz,x,y,z,c,o={}){if(g==G.low&&sx<.17)g=G.tiny;if(g==G.ball&&sx<.07)g=G.low;if(typeof c=='string')c=hex(c);m1.compose(v.set(x,y,z).clone(),q1.setFromEuler(eu.set(o.rx||0,o.ry||0,o.rz||0)),new THREE.Vector3(sx,sy,sz)).premultiply(this.m);nm.getNormalMatrix(m1);
const n=g.p.length,P=new Float32Array(n),Q=new Float32Array(n),K=[o.k||0,o.g||0,o.s||0,o.l||0],d=this.d;for(let i=0;i<n;i+=3){v.fromArray(g.p,i).applyMatrix4(m1).toArray(P,i);v.fromArray(g.n,i).applyMatrix3(nm).normalize();if(o.c)v.lerp(new THREE.Vector3(P[i]-o.c[0],P[i+1]-o.c[1],P[i+2]-o.c[2]).normalize(),.6).normalize();v.toArray(Q,i);d.position.push(P[i],P[i+1],P[i+2]);d.normal.push(Q[i],Q[i+1],Q[i+2]);d.color.push(...c);d.aK.push(...K)}
if(o.ink===0)return;const H=new Map;for(let i=0;i<n;i+=3){const k=Math.round(P[i]*500)+','+Math.round(P[i+1]*500)+','+Math.round(P[i+2]*500);let h=H.get(k);if(!h)H.set(k,h=[]);if(!h.some(a=>a[0]*Q[i]+a[1]*Q[i+1]+a[2]*Q[i+2]>.98))h.push([Q[i],Q[i+1],Q[i+2]])}
for(let i=0;i<n;i+=3){const h=H.get(Math.round(P[i]*500)+','+Math.round(P[i+1]*500)+','+Math.round(P[i+2]*500));let a=0,b=0,e=0;for(const t of h){a+=t[0];b+=t[1];e+=t[2]}const l=Math.hypot(a,b,e)||1,s=Math.min(l,1.75)/l*(o.ink||1);this.i.position.push(P[i],P[i+1],P[i+2]);this.i.hull.push(a*s,b*s,e*s);this.i.aK.push(...K)}}
box(w,h,d,x,y,z,c,o){this.add(G.box,w,h,d,x,y,z,c,o)}cyl(r,h,x,y,z,c,o){this.add(G.c8,r,h,r,x,y,z,c,o)}ball(r,x,y,z,c,o){this.add(G.ball,r,r,r,x,y,z,c,o)}
rod(a,b,r,c,o){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),D=B.clone().sub(A),L=D.length();const e=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),D.normalize()));this.add(G.c8,r,L,r,...a,c,{...o,rx:e.x,ry:e.y,rz:e.z})}
mesh(ph){const g=(d,s)=>{const b=new THREE.BufferGeometry;for(const k in d)b.setAttribute(k,new THREE.BufferAttribute(new Float32Array(d[k]),k=='aK'?4:3));b.computeBoundingSphere();return b};const M=(mat)=>{if(!ph)return mat;const c=mat.clone();c.uniforms={...U,...mat.own,phase:ph};return c};const o=new THREE.Group,a=new THREE.Mesh(g(this.d),M(paint)),b=new THREE.Mesh(g(this.i),M(ink));b.userData.ink=1;o.add(a,b);inks.push(b);return o}}

// ---------- 2. Shader: tô hai tông, viền mực, bóng đổ tính sẵn, đèn đêm ----------
const LAMPS=[[4.1,-4.1],[-4.1,4.1],[4.1,16],[-4.1,-17],[18,-4.1],[-17,-4.1],[18,4.1],[12.5,12.5]];
const SUN=new THREE.Vector3(.62,.7,.42).normalize(),inks=[];
const U={t:{value:0},night:{value:0},F:{value:new THREE.Vector4(1,1,1,1)},sun:{value:SUN},sm:{value:null},SM:{value:new THREE.Matrix4},lamp:{value:LAMPS.map(a=>new THREE.Vector2(...a))},ro:{value:1},phase:{value:0}};
const VC=`attribute vec4 aK;uniform float t,phase;
vec3 move(vec3 p){if(abs(aK.w)>.5){float y=abs(aK.w)>1.5?1.2:.74,a=sin(phase)*sign(aK.w)*.6,q=p.y-y;float c=cos(a),s=sin(a);p.yz=vec2(y+q*c-p.z*s,q*s+p.z*c);}return p;}
vec3 sway(vec3 w){float f=sin(t*1.4+w.x*.35+w.z*.3)+.4*sin(t*3.1+w.x*1.3+w.y);w.xz+=vec2(.05,.03)*f*aK.z;return w;}`;
const paint=new THREE.ShaderMaterial({uniforms:U,vertexShader:VC+`attribute vec3 color;varying vec3 w,n,c;varying vec4 k;varying float dep;void main(){w=sway((modelMatrix*vec4(move(position),1.)).xyz);n=mat3(modelMatrix)*normal;c=color;k=aK;vec4 e=viewMatrix*vec4(w,1.);dep=-e.z;gl_Position=projectionMatrix*e;}`,
fragmentShader:`uniform float night,t;uniform vec4 F;uniform vec3 sun;uniform sampler2D sm;uniform mat4 SM;uniform vec2 lamp[8];varying vec3 w,n,c;varying vec4 k;varying float dep;
float h2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float shade(vec3 N){vec4 q=SM*vec4(w+N*.09,1.);vec3 u=q.xyz*.5+.5;if(min(u.x,u.y)<.002||max(u.x,u.y)>.998)return 1.;float s=0.;float j=no(w.xz*9.)*.5;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*(.00042+.0002*j);s+=step(u.z-.0016,texture2D(sm,u.xy+o).r);}return s*.25;}
void main(){vec3 N=normalize(n),b=c;float K=k.x,far=1.-smoothstep(24.,60.,dep),br=0.;vec2 side=abs(N.x)>abs(N.z)?w.zy:w.xy;
if(F.w>.5){
if(K>.5&&K<1.5){float r=floor(w.y*4.6);vec2 q=vec2(side.x*3.2+mod(r,2.)*.5,w.y*4.6);float a=h2(floor(q)+3.);b*=mix(1.,.82+.32*a,far);b*=1.-.3*far*(1.-smoothstep(.06,.2,fract(q.y)))-.14*far*(1.-smoothstep(.04,.12,fract(q.x)));}
else if(K>1.5&&K<2.5){vec2 q=w.xz*vec2(1.25,1.9);q.x+=mod(floor(q.y),2.)*.5;float a=h2(floor(q));vec2 f=fract(q);b*=mix(1.,.9+.17*a,far);b*=1.-.2*far*(1.-smoothstep(.02,.07,min(f.x,f.y)));}
else if(K>2.5&&K<3.5){float a=no(side*.8)*.6+no(side*3.1)*.4;b*=.93+.13*a;b=mix(b,b*vec3(.78,.77,.76),(1.-smoothstep(.2,1.7,w.y+a))*.6);float e=smoothstep(.7,.73,no(side*.62+4.));vec2 q=side*vec2(3.,6.);q.x+=mod(floor(q.y),2.)*.5;vec2 f=fract(q);b=mix(b,mix(vec3(.88,.66,.5),vec3(.74,.4,.27)*(.85+.3*h2(floor(q))),step(.1,min(f.x,f.y))),e*far*.75);}
else if(K>3.5&&K<4.5){b*=.92+.1*no(w.xz*.6)+.07*no(w.xz*7.)*far;}
else if(K>4.5&&K<5.5){float a=no(w.xz*.55)*.6+no(w.xz*2.3)*.4;b=mix(b*vec3(.72,.82,.8),b*vec3(1.2,1.1,.95),smoothstep(.3,.7,a));}
else if(K>5.5&&K<6.5){br=(no(w.xy*3.6+w.z*2.)-.5)*.95+(no(w.zy*8.)-.5)*.35;}
else if(K>7.5){float g=fract((side.x+side.y)*.55+.2);b=mix(b,vec3(.72,.88,.92),(smoothstep(.55,.57,g)-smoothstep(.72,.74,g))*.6*(1.-night));}}
float d=dot(N,sun)+.025*sin(w.y*27.+w.x*19.+w.z*23.)+br;float s=mix(1.,shade(N),F.z);float lit=smoothstep(.16,.24,d)*s;
if(F.y<.5)lit=max(0.,dot(N,sun))*s;
vec3 dk=b*vec3(.53,.55,.72)+vec3(.02,.025,.07);dk+=b*vec3(.1,.09,.06)*smoothstep(.2,.35,N.y+br*.5);vec3 su=b*vec3(1.08,1.,.84)+vec3(.075,.05,.01);vec3 o=mix(dk,su,lit);
vec3 nt=o*vec3(.34,.42,.78)+vec3(.012,.02,.065);float L=0.;for(int i=0;i<8;i++){vec3 a=vec3(lamp[i].x,3.5,lamp[i].y)-w;float r=dot(a,a);L+=(1.-smoothstep(4.,62.,r))*(.45+.55*max(0.,dot(N,a/sqrt(r))));}
L=floor(min(L,1.)*4.+no(w.xz*3.+w.y)*.8)/4.;nt+=b*vec3(1.,.62,.27)*min(L,1.)*.72;o=mix(o,nt,night);
if(k.y>0.)o=mix(o,mix(vec3(1.,.72,.3),vec3(1.,.92,.62),smoothstep(.2,.8,k.y)),night*min(1.,k.y*1.6));
o=mix(o,mix(vec3(.78,.89,.9),vec3(.17,.17,.4),night),smoothstep(34.,105.,dep)*.72);gl_FragColor=vec4(o,1.);}`});
paint.own={};
const ink=new THREE.ShaderMaterial({uniforms:U,side:THREE.BackSide,vertexShader:VC+`attribute vec3 hull;varying float dep;void main(){vec3 w=sway((modelMatrix*vec4(move(position),1.)).xyz);float z=-(viewMatrix*vec4(w,1.)).z;w+=mat3(modelMatrix)*hull*clamp(z*.00125,.008,.05);vec4 e=viewMatrix*vec4(w,1.);dep=z;gl_Position=projectionMatrix*e;}`,fragmentShader:`uniform float night;varying float dep;void main(){vec3 o=mix(vec3(.17,.11,.15),vec3(.035,.035,.12),night);gl_FragColor=vec4(mix(o,mix(vec3(.6,.72,.76),vec3(.13,.13,.32),night),smoothstep(22.,80.,dep)*.85),1.);}`});ink.own={};

// ---------- 3. Các món đồ của phố ----------
const S=new Build,solids=[];
const flowers=(x,y,z,w,n)=>{for(let i=0;i<n;i++){const a=x+R(-w/2,w/2);S.add(G.low,.12,.1,.12,a,y+R(0,.08),z+R(-.05,.07),pick(['#3f8a4a','#5ba04c']),{ink:0,s:.2});S.add(G.low,.075,.075,.075,a+R(-.06,.06),y+R(.08,.18),z+R(0,.12),pick(['#f0476b','#ff8f9f','#ffcf4a','#fff3ea']),{ink:0,s:.2})}};
const windowAt=(x,y,z,sh,o={})=>{const w=o.w||.95,h=o.h||1.45,g=R()<.62?R(.35,1):0;S.box(w+.2,h+.2,.1,x,y-.1,z,'#fff1d6',{ink:.6});S.box(w,h,.06,x,y,z+.05,'#4d7f8c',{k:8,g,ink:0});S.box(.06,h,.05,x,y,z+.1,'#fff1d6',{ink:0});S.box(w,.06,.05,x,y+h*.6,z+.1,'#fff1d6',{ink:0});
if(g>.8)S.box(w*.3,h,.02,x-w*.35,y,z+.09,'#f7c7a2',{ink:0,g:.2});
for(const s of[-1,1]){S.box(w*.5,h+.08,.07,x+s*(w*.78+.08),y-.04,z+.05,sh,{ink:.7});for(let i=0;i<5;i++)S.box(w*.4,.035,.03,x+s*(w*.78+.08),y+.14+i*h/5,z+.1,sh.map(a=>a*.68),{ink:0})}
if(R()<.6){S.box(w+.25,.22,.3,x,y-.35,z+.17,'#a35333',{ink:.7});flowers(x,y-.08,z+.2,w,7)}else S.box(w+.3,.09,.24,x,y-.17,z+.1,'#e9d3ae',{ink:.6})};
const pot=(x,z,s=1)=>{S.add(taper(1.35,1.35),.42*s,.5*s,.42*s,x,.14,z,'#c65f38');for(let i=0;i<5;i++)S.add(G.low,.3*s,.33*s,.3*s,x+R(-.17,.17)*s,(.85+R(-.1,.35))*s+.1,z+R(-.17,.17)*s,pick(['#3b8148','#58984b','#7db04c']),{k:6,s:.4,c:[x+S.m.elements[12]*0,0,z],ink:.6});flowers(x,.9*s,z+.2*s,.5,5)};
const awning=(x,y,z,w,c)=>{const n=Math.round(w/.42);for(let i=0;i<n;i++){const a=i%2?'#fff3dc':c,X=x-w/2+(i+.5)*w/n;S.box(w/n,.07,1.5,X,y-.36,z+.68,a,{rx:.42,ink:.35});S.add(G.c8,w/n/2,.06,.2,X,y-.72,z+1.36,a,{rx:Math.PI/2,ink:0})}};
const house=o=>{const{x,z,ry=0,w,d,fl,col,sh='#2f6b57',roof='#d2603a',type='hip',shop,name}=o,H=.4+fl*2.75;const c=Math.abs(Math.sin(ry))>.5;solids.push([x-(c?d:w)/2-.8,z-(c?w:d)/2-.8,x+(c?d:w)/2+.8,z+(c?w:d)/2+.8,H+2.2]);const SH=hex(sh);
S.at(x,0,z,ry,()=>{const f=d/2;S.box(w,H,d,0,0,0,col,{k:3});S.box(w+.16,.75,d+.16,0,0,0,'#c9ad8d',{k:2,ink:.6});for(const s of[-1,1])for(let i=0;i<Math.floor(H/.62);i++)S.box(i%2?.62:.42,.5,.14,s*(w/2-(i%2?.27:.17)),.8+i*.62,f,'#efd9b5',{ink:.35});
S.box(w+.3,.2,d+.3,0,3.02,0,'#f7e6c6',{ink:.7});S.box(w+.7,.26,d+.7,0,H,0,'#f3dfba');const rh=1.5+d*.12;S.add(type=='gable'?G.gable:G.hip,w+1.1,rh,d+1.1,0,H+.24,0,roof,{k:1});
S.box(.75,1.7,.75,w*.27,H+.7,-d*.12,'#c98b68',{k:3});S.box(.95,.18,.95,w*.27,H+2.4,-d*.12,'#e8cba6');S.cyl(.14,.35,w*.27,H+2.55,-d*.12,'#b5552f');
const n=Math.floor((w-.8)/2.3),gap=w/n;for(let j=1;j<fl;j++)for(let i=0;i<n;i++)windowAt((i-(n-1)/2)*gap,.95+j*2.75,f+.02,SH);
for(const s of[-1,1])S.at(s*w/2,0,0,s*Math.PI/2,()=>{for(let j=shop&&s<0?1:0;j<fl;j++)for(const u of d>7?[-2.2,0,2.2]:[-1.6,1.6])windowAt(u,1.05+j*2.75,.02,SH)});
S.at(0,0,-f,Math.PI,()=>{for(let j=0;j<fl;j++)for(let i=0;i<n;i++)windowAt((i-(n-1)/2)*gap,1.05+j*2.75,.02,SH)});
if(shop){const dw=1.25;S.box(dw+.3,2.6,.16,0,.14,f+.04,'#fff1d6',{ink:.7});S.box(dw,2.4,.1,0,.14,f+.12,sh);S.box(dw-.35,1.45,.05,0,.9,f+.16,'#5d8c92',{k:8,g:.9,ink:0});S.ball(.05,.42,1.2,f+.22,'#ffd35c',{ink:0});
for(const s of[-1,1]){const W=(w-dw)/2-.9,X=s*(dw/2+W/2+.45);S.box(W+.25,2.05,.14,X,.72,f+.04,sh,{ink:.7});S.box(W,1.8,.08,X,.84,f+.11,'#6f9a98',{k:8,g:.95,ink:0});for(let i=1;i<3;i++)S.box(.07,1.8,.06,X-W/2+i*W/3,.84,f+.15,sh,{ink:0});for(let i=0;i<7;i++)S.add(G.low,.13,.11,.1,X+(i-3)*W/8,1.03,f+.16,pick(['#e79b45','#c46a34','#f5d08a']),{ink:0,g:.12});for(let i=0;i<6;i++)S.box(.13,.28,.07,X+(i-2.5)*W/7,1.72,f+.15,pick(['#bf4a38','#336d63','#e5b04a','#f4e4bd']),{ink:0,g:.12});S.box(W,.05,.09,X,1.68,f+.15,sh,{ink:0})}
awning(0,3.05,f,w-.5,shop);S.box(3.4,.62,.12,0,3.2,f+.38,'#fff3d6');signs.push([name,x,3.51,z,ry,f+.46])}
else{const X=-gap*(n-1)/2;S.box(1.45,2.65,.16,X,.1,f+.04,'#fff1d6',{ink:.7});S.box(1.12,2.4,.1,X,.14,f+.12,sh);for(let a=0;a<2;a++)for(let b=0;b<2;b++)S.box(.38,.8,.04,X-.25+a*.5,.4+b*1.02,f+.17,SH.map(t=>t*1.3),{ink:0});S.box(1.7,.16,.6,X,0,f+.3,'#d9c4a0');S.box(1.6,.12,.8,X,2.85,f+.4,roof);S.ball(.13,X+.95,2.35,f+.2,'#ffe9b0',{g:1,ink:.5});for(let i=1;i<n;i++)windowAt((i-(n-1)/2)*gap,1.05,f+.02,SH);pot(X+1.15,f+.45,.85)}
if(o.balcony){S.box(2.6,.14,1,0,3.2,f+.5,'#e8d2ac');for(let i=0;i<12;i++)S.box(.045,.8,.045,-1.22+i*.222,3.34,f+.95,'#2c3444',{ink:0});S.box(2.6,.07,.08,0,4.12,f+.95,'#2c3444',{ink:.5});flowers(0,4.05,f+.97,2.3,16)}
if(o.ivy)for(let i=0;i<48;i++){const t=R();S.add(G.low,R(.16,.36),R(.16,.32),.13,w/2-R(.1,.3+1.5*(1-t)),.3+t*H*.88,f+.06,pick(['#3c7d46','#5a9849','#2f6b41']),{k:6,s:.15,ink:.4})}})};
const signs=[],crowns=[];
const tree=(x,z,s,pal=['#3d8447','#5a9c48','#86b548'])=>{crowns.push([x,3.9*s,z,3*s+.4]);S.rod([x,0,z],[x+.15*s,2.4*s,z],.24*s,'#7d5538');for(const a of[0,2.1,4.3])S.rod([x+.12*s,2*s,z],[x+Math.cos(a)*1.1*s,3.5*s,z+Math.sin(a)*1.1*s],.11*s,'#7d5538');const C=[x,3.6*s,z];for(let i=0;i<17;i++){const a=i*2.4,e=i/16,r=1.45*s*Math.sqrt(Math.max(.1,1-Math.abs(e*2-.75)*.62)),y=(2.7+e*2.5)*s,q=(.7+R(0,.35))*s*(1.1-e*.3);S.add(G.ball,q,q*.82,q,x+Math.cos(a)*r*(1-e*.55),y,z+Math.sin(a)*r*(1-e*.55),pal[Math.min(2,Math.floor(e*2.2+R(0,.9)))],{k:6,s:.7+e*.7,c:C})}};
const lamp=([x,z])=>{S.cyl(.17,.4,x,.14,z,'#28504a');S.cyl(.065,3.1,x,.4,z,'#28504a');S.add(taper(1.6,1.6),.24,.5,.24,x,3.5,z,'#fff0bd',{g:1,ink:.8});S.add(G.cone,.33,.3,.33,x,4,z,'#28504a');S.ball(.06,x,4.34,z,'#28504a')};
const human=(B,o={})=>{const sk=o.skin||pick(['#efb78f','#d99b70','#a86c48']),st=o.sit,ha=o.hair,sh=o.top,pa=o.pants;
if(st){B.box(.36,.17,.5,0,.5,.18,pa);for(const s of[-1,1]){B.box(.13,.46,.14,s*.1,.06,.4,sk);B.box(.14,.1,.25,s*.1,0,.46,'#f7f0e0')}}
else for(const s of[-1,1]){B.cyl(.07,.6,s*.1,.1,0,sk,{l:s,ink:.8});B.box(.17,.33,.2,s*.1,.44,0,pa,{l:s});B.box(.14,.12,.28,s*.1,0,.04,'#f7f0e0',{l:s})}
const y=st?-.12:0;B.add(taper(.8,.85),.42,.56,.27,0,.7+y,0,sh);for(const s of[-1,1]){B.cyl(.055,.46,s*.25,.76+y,st?.06:0,sk,{l:-2*s,ink:.8});B.cyl(.08,.22,s*.24,1.03+y,0,sh,{l:-2*s})}
B.cyl(.06,.1,0,1.24+y,0,sk,{ink:0});B.ball(.19,0,1.46+y,0,sk);B.add(G.ball,.21,.17,.21,0,1.54+y,-.035,ha);for(const s of[-1,1])B.ball(.024,s*.07,1.46+y,.185,'#221a22',{ink:0});if(o.tail)B.ball(.1,0,1.45+y,-.25,ha);if(o.hat){B.add(G.c16,.31,.04,.31,0,1.58+y,0,'#f1d48a');B.add(G.c16,.19,.15,.19,0,1.6+y,0,'#f1d48a')}if(o.bag)B.box(.32,.4,.17,0,.8,-.22,o.bag)};
const table=(x,z,c)=>{S.at(x,.14,z,0,()=>{S.cyl(.05,2.5,0,0,0,'#f7ecd0');S.add(G.c16,.52,.06,.52,0,.72,0,'#fff3dc');S.cyl(.25,.05,0,0,0,'#28504a');for(let i=0;i<8;i++){const a=i*Math.PI/4,b=a+Math.PI/4,r=1.3,p=[0,2.75,0],q=[Math.cos(a)*r,2.25,Math.sin(a)*r],e=[Math.cos(b)*r,2.25,Math.sin(b)*r];S.add(flat([...p,...e,...q,...p,...q,...e]),1,1,1,0,0,0,i%2?'#fff3dc':c,{ink:0})}
S.cyl(.055,.1,.22,.78,.1,'#fff',{ink:.5});S.cyl(.055,.1,-.2,.78,-.1,'#e2523a',{ink:.5});
for(const s of[-1,1]){S.box(.44,.06,.44,s*.86,.42,0,'#b8743f');S.box(.05,.55,.44,s*1.07,.44,0,'#b8743f');for(const a of[-1,1])for(const b of[-1,1])S.box(.05,.42,.05,s*.86+a*.18,0,b*.18,'#7c4b2c',{ink:0})}})};
const sit=(x,y,z,ry,o)=>S.at(x,y,z,ry,()=>human(S,{sit:1,...o}));
const bike=(x,z,ry,c)=>S.at(x,.14,z,ry,()=>{for(const s of[-.55,.55])S.add(G.ring,.34,.34,.34,s,.35,0,'#2a2530',{ink:.4});const L=(a,b)=>S.rod([...a,0],[...b,0],.03,c,{ink:.5});L([-.55,.35],[-.05,.38]);L([-.05,.38],[-.2,.82]);L([-.55,.35],[-.18,.75]);L([-.18,.75],[.4,.78]);L([-.05,.38],[.42,.72]);L([.55,.35],[.36,.98]);S.box(.26,.07,.13,-.2,.82,0,'#5d3827');S.box(.05,.05,.5,.36,.98,0,'#2a2530');S.box(.28,.24,.32,.62,.76,0,'#c99a5b')});

