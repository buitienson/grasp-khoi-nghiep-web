// Ảnh sống: lá lay trong gió, nắng di chuyển trên sàn và bàn, bụi nắng. Một bộ dựng WebGL dùng chung cho mọi ảnh.
// Máy bật "giảm chuyển động" hoặc không có WebGL2 thì giữ ảnh tĩnh.
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const Live=(()=>{
if(CALM)return{scan(){}};
const gc=document.createElement('canvas'),gl=gc.getContext('webgl2',{alpha:false});
if(!gl)return{scan(){}};
const vs=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const fs=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D I,M;uniform float t;uniform vec2 c,q;uniform vec2 x;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.6+n(p*2.1+3.)*.28+n(p*4.3+7.)*.12;}
void main(){
float z=.965-.025*sin(t*.16);vec2 u=(v-.5)*c*z+.5+q*.010;u+=(x-.5)*(1.-c);
float m=texture(M,u).r,w=.55+.45*sin(t*.7-u.x*4.);
vec2 d=(vec2(n(u*13.+vec2(t*.75,0.)),n(u*13.+vec2(8.,-t*.6)))-.5)*.011*w;d.x+=sin(t*1.25+u.y*8.)*.0016;
vec3 a=texture(I,u+d*m).rgb;float l=dot(a,vec3(.3,.59,.11));
vec2 g=u*vec2(5.5,7.)+vec2(sin(t*.5+u.y*3.),cos(t*.42+u.x*4.))*.38+vec2(t*.09,0.);
float s=smoothstep(.40,.64,fb(g)),f=smoothstep(.10,.45,l)*(1.-smoothstep(.82,1.,l)*.6);
a*=1.+(s-.42)*.42*f*vec3(1.12,1.,.78);
float b=pow(.5+.5*sin((u.x*1.1+u.y*.75)*8.-t*.32+n(u*2.+t*.1)*1.6),5.);
a+=vec3(1.,.86,.55)*b*.13*smoothstep(.15,1.,u.y);
for(int k=0;k<2;k++){float e=float(k);vec2 r=u*vec2(15.,10.)*(1.+e*.7)+vec2(t*.10,-t*.16-e*4.);r.x+=sin(t*.3+r.y)*.3;vec2 j=floor(r);float y=h(j+e*9.);vec2 x=fract(r)-.5-(vec2(y,h(j+3.))-.5)*.6;a+=vec3(1.,.93,.72)*smoothstep(.034,.0,length(x))*step(.84,y)*(.25+.25*sin(t*1.3+y*40.))*smoothstep(.2,.7,u.y);}
o=vec4(a,1);}`;
const sh=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x};
const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,vs));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P);
if(!gl.getProgramParameter(P,gl.LINK_STATUS))return{scan(){}};
gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.linkProgram(P);gl.useProgram(P);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const U=k=>gl.getUniformLocation(P,k),uT=U('t'),uC=U('c'),uQ=U('q'),uX=U('x');gl.uniform1i(U('I'),0);gl.uniform1i(U('M'),1);
const T={},tex=src=>T[src]??=new Promise((ok,no)=>{const i=new Image;i.onerror=no;i.onload=()=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);ok({x,r:i.width/i.height})};i.src=src});
const S=new Set,io=new IntersectionObserver(E=>E.forEach(e=>e.target._see=e.isIntersecting),{rootMargin:'60px'});
let qx=0,qy=0,px=0,py=0;addEventListener('pointermove',e=>{qx=e.clientX/innerWidth-.5;qy=.5-e.clientY/innerHeight},{passive:true});
const add=async img=>{const m=/img\/(0\d-[\w-]+)\.jpg$/.exec(img.getAttribute('src'));if(!m||img._live)return;img._live=1;
try{const[a,b]=await Promise.all([tex(`img/${m[1]}.jpg`),tex(`img/la/${m[1]}.jpg`)]);if(!img.isConnected)return;
const w=document.createElement('span'),c=document.createElement('canvas');w.className='live';c.setAttribute('aria-hidden','true');img.replaceWith(w);w.append(img,c);c._a=a;c._b=b;c._f=+(img.dataset.fx||.5);c._g=1-(img.dataset.fy||.5);c._x=c.getContext('2d');S.add(c);io.observe(c)}catch{}};
let last=0;const tick=now=>{requestAnimationFrame(tick);if(document.hidden||now-last<30)return;last=now;px+=(qx-px)*.06;py+=(qy-py)*.06;
for(const c of S){if(!c.isConnected){io.unobserve(c);S.delete(c);continue}if(!c._see||c.closest('[data-off]'))continue;
const k=Math.min(devicePixelRatio||1,1.5),W=Math.min(1600,Math.round(c.clientWidth*k)),H=Math.round(W*c.clientHeight/c.clientWidth);if(!W||!H)continue;
if(c.width!=W||c.height!=H){c.width=W;c.height=H}if(gc.width!=W||gc.height!=H){gc.width=W;gc.height=H}
gl.viewport(0,0,W,H);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,c._a.x);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,c._b.x);
const r=W/H/c._a.r;gl.uniform2f(uC,r>1?1:r,r>1?1/r:1);gl.uniform2f(uQ,px,py);gl.uniform2f(uX,c._f,c._g);gl.uniform1f(uT,now/1000);gl.drawArrays(gl.TRIANGLES,0,3);c._x.drawImage(gc,0,0);c.style.opacity=1}};
requestAnimationFrame(tick);
return{scan(){document.querySelectorAll('main:not([hidden]) img').forEach(add)}}})();
// Khối hiện dần khi cuộn tới
const Rise=(()=>{if(CALM)return()=>{};const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
return()=>document.querySelectorAll('.sec,.jr li,.art,.proc li,.chain li,.tl li').forEach(x=>{if(x._r)return;x._r=1;x.style.setProperty('--d',[...x.parentNode.children].indexOf(x)%8*70+'ms');x.classList.add('rise');o.observe(x)})})();
// Dãy tự chuyển: mục đang chọn sáng lên, ảnh đổi theo; rê chuột hoặc bấm để chọn
const reel=(items,pics,ms)=>{let i=0,hold=0;const go=k=>{i=k;items.forEach((x,n)=>x.classList.toggle('on',n==k));pics.forEach((x,n)=>{x.classList.toggle('on',n==k);if(n==k)x.removeAttribute('data-off');else setTimeout(()=>{if(!x.classList.contains('on'))x.setAttribute('data-off','')},1100)})};
items.forEach((x,k)=>{x.onpointerenter=()=>{hold=1;go(k)};x.onpointerleave=()=>{hold=0};x.onclick=()=>go(k)});go(0);
if(!CALM)setInterval(()=>{if(!hold&&!document.hidden&&items[0].offsetParent)go((i+1)%items.length)},ms)};
