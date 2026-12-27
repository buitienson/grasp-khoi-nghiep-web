// Trình phát. Bài: bNN.js gọi BAI({canh,tn,nguon}); dNN.js (tự sinh) gọi DE({...}).
const $=i=>document.getElementById(i),qs=new URLSearchParams(location.search),so=DS_MO.includes(+qs.get('b'))?+qs.get('b'):DS_MO[0],NN=String(so).padStart(2,'0');
let B={so},TIENG=null;window.MAUB=MAU[so];{const m=MAU[so],e=document.documentElement.style;['--blue','--ink','--sun','--soft','--pop'].forEach((k,i)=>e.setProperty(k,m[i]))}
const S=(d,h)=>({d,h}),T=(d,h)=>({d,h,t:1}),X=()=>null,DE=o=>Object.assign(B,o),BAI=o=>Object.assign(B,o);
const nap=s=>new Promise((r,j)=>{const e=document.createElement('script');e.src=s;e.onload=r;e.onerror=()=>j(Error('Không tải được '+s));document.head.append(e)});
const TOC=180/60,tieng=s=>s.split(/\s+/).filter(Boolean).length,ph=s=>`${s/60|0}:${String(Math.floor(s%60)).padStart(2,'0')}`;
let L=JSON.parse(localStorage.getItem('grasp-hoc')||'{}');const luu=()=>{localStorage.setItem('grasp-hoc',JSON.stringify(L))};
// SCORM 1.2 khi chạy trong hệ thống quản lý học tập
const SC=(()=>{let w=window,a=null,n=0;try{while(w&&!(a=w.API)&&w.parent!=w&&n++<8)w=w.parent;a=a||window.opener?.API}catch{}if(a)a.LMSInitialize('');return{dat:(k,v)=>a&&(a.LMSSetValue(k,v),a.LMSCommit('')),xong:()=>a&&a.LMSFinish('')}})();
addEventListener('pagehide',SC.xong);
let D=[],c=0,t=0,chay=false,moc=0,au=new Audio,cu=null,buoc=-1,cuCanh=-1,lop=null;
const TB=()=>D.reduce((a,x)=>a+x.dai,0),truoc=k=>D.slice(0,k).reduce((a,x)=>a+x.dai,0);
function dung(){
 if(B.tt)B.sau=B.tt;
 B.canh.forEach((k,i)=>{k.buoc=k.buoc.filter(Boolean);const tg=TIENG?.[i];let s=0;k.moc=k.buoc.map((b,j)=>{const x=tg?tg.moc[j]:s;s+=Math.max(2,tieng(b.d)/TOC);return x});D.push({k,i,dai:tg?tg.dai:s,f:tg?.f})});
 document.title=`Buổi ${so}. ${B.ten} | GRASP`;
 let h='';D.forEach((x,i)=>{h+=`<button type="button" data-c="${i}"><i>${so}.${i+1}</i><span>${x.k.ten}</span><time>${ph(x.dai)}</time></button>`;const s=B.sau[i+1];if(s)h+=`<button type="button" class="phu" data-l="${s[0]}"><i></i><span>${s[1]}</span></button>`});
 $('muc').innerHTML=h+`<button type="button" class="phu" data-l="kt"><i></i><span>Bài kiểm tra cuối buổi</span></button>`+(B.sauKt?`<button type="button" class="phu" data-l="${B.sauKt[0]}"><i></i><span>${B.sauKt[1]}</span></button>`:'');
 $('hd').innerHTML=Object.values(B.sau).concat([['kt','Bài kiểm tra cuối buổi']],B.sauKt?[B.sauKt]:[]).map(x=>`<button type="button" data-l="${x[0]}">${x[1]}</button>`).join('');$('hd').onclick=e=>{const b=e.target.closest('button');if(b)mo(b.dataset.l)};
 $('pLoi').innerHTML=D.map((x,i)=>`<h3>${so}.${i+1} ${x.k.ten}</h3>`+x.k.buoc.map((b,j)=>`<p data-c="${i}" data-b="${j}">${b.d}</p>`).join('')).join('');
 $('pTn').innerHTML='<dl>'+(B.tn||[]).map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')+'</dl>';
 $('pNg').innerHTML=(B.nguon||[]).map(x=>`<p>${x[1]?`<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`:x[0]}</p>`).join('');
 const g='gc'+so;$('gc').value=L[g]||'';$('gc').oninput=e=>{L[g]=e.target.value;luu()};
}
const timB=()=>{const m=D[c].k.moc;let j=0;while(j+1<m.length&&m[j+1]<=t+.05)j++;return j};
function sang(b){for(const e of $('hinh').querySelectorAll('[data-i]')){const i=+e.dataset.i;e.classList.toggle('cho',b!=null&&i>b);e.classList.toggle('dang',b!=null&&i==b)}}
function hien(){const j=timB(),K=D[c].k;if(j!=buoc||c!=cuCanh){buoc=j;cuCanh=c;let a=j;while(a>0&&!(K.buoc[a].h&&typeof K.buoc[a].h=='object'))a--;const h=K.buoc[a].h;if(h!=cu){cu=h;$('hinh').innerHTML=ve(h)}
  let b=h.b;for(let q=a+1;q<=j;q++)if(typeof K.buoc[q].h=='number')b=K.buoc[q].h;sang(b);
  $('pLoi').querySelector('.dang')?.classList.remove('dang');const p=$('pLoi').querySelector(`[data-c="${c}"][data-b="${j}"]`);p.classList.add('dang');const P=$('pLoi');if(!P.hidden)P.scrollTo({top:p.offsetTop-P.offsetTop-90,behavior:'smooth'});
  for(const x of $('muc').children)x.toggleAttribute('aria-current',!lop&&x.dataset.c==c)}
 const K2=K.buoc[j].d,m=K.moc,t0=m[j],t1=m[j+1]??D[c].dai,cau=chia(K2),tl=Math.min(.999,Math.max(0,(t-t0)/(t1-t0)))*K2.length;let s=0,o=cau[0];for(const x of cau){o=x;s+=x.length+1;if(s>tl)break}
 if($('phude').textContent!=o)$('phude').textContent=o;
 const tg=truoc(c)+t;$('tua').value=tg/TB()*1000;$('gio').textContent=`${ph(tg)} / ${ph(TB())}`}
const nho={};function chia(s){return nho[s]??=(()=>{const r=[];for(let x of s.split(/(?<=[.!?:;])\s+/)){x=x.trim();while(x.length>105){let i=x.lastIndexOf(',',100);if(i<40)i=x.lastIndexOf(' ',90);r.push(x.slice(0,i+1).trim());x=x.slice(i+1).trim()}if(r.length&&(r.at(-1)+x).length<70)r[r.length-1]+=' '+x;else if(x)r.push(x)}return r})()}
function nhip(){if(!chay)return;if(D[c].f)t=au.currentTime;else{const n=performance.now();t+=(n-moc)/1000*+$('toc').value;moc=n}
 if(t>=D[c].dai-.03||(D[c].f&&au.ended)){xongCanh();return}hien();requestAnimationFrame(nhip)}
function xongCanh(){(L['x'+so]??=[]).includes(c)||L['x'+so].push(c);luu();dau();const s=B.sau[c+1];if(s&&!L[`l${so}${s[0]}`]){dungLai();mo(s[0]);return}if(c+1<D.length){nhay(c+1,0,true)}else{dungLai();mo('kt')}}
function dau(){for(const x of $('muc').children){const k=x.dataset.c!=null?(L['x'+so]||[]).includes(+x.dataset.c):L[`l${so}${x.dataset.l}`];x.classList.toggle('xong',!!k);x.firstChild.innerHTML=k?ic('dau'):x.dataset.c!=null?`${so}.${+x.dataset.c+1}`:''}for(const x of $('hd').children)x.classList.toggle('xong',!!L[`l${so}${x.dataset.l}`])}
function phat(){if(lop)return;chay=true;$('phat1').hidden=true;$('bPhat').textContent='Dừng';moc=performance.now();const d=D[c];if(d.f){if(!au.src.endsWith(d.f)){au.src=d.f}au.currentTime=t;au.playbackRate=+$('toc').value;au.play().catch(dungLai)}requestAnimationFrame(nhip)}
function dungLai(){chay=false;au.pause();$('bPhat').textContent='Phát'}
function nhay(k,x,p){const r=p??chay;dungLai();dong();c=k;t=x;hien();if(r)phat()}
const toi=n=>{const m=D[c].k.moc,j=timB()+n;if(j<0)return c?nhay(c-1,D[c-1].k.moc.at(-1)):nhay(0,0);j>=m.length?(c+1<D.length&&nhay(c+1,0)):nhay(c,m[j]+.06)};
// lớp câu hỏi
function dong(){if(!lop)return;don();lop=null;for(const x of $('hd').children)x.removeAttribute('aria-current');$('hoi').innerHTML='';$('hoi').hidden=true;$('san').classList.remove('mo');co()}
let donLop=null;const don=()=>{donLop?.();donLop=null};
function mo(k){dungLai();don();lop=k;$('phat1').hidden=true;$('hoi').hidden=false;$('san').classList.add('mo');co();for(const x of [...$('muc').children,...$('hd').children])x.toggleAttribute('aria-current',x.dataset.l==k);if(B.td?.[k]){$('hoi').innerHTML='';const n=k;Promise.resolve(HD[B.td[k].k]($('hoi'),B.td[k],()=>tiep(n),n)).then(f=>{if(typeof f=='function')lop==n?donLop=f:f()});$('hoi').scrollTop=0;if(innerWidth<=1000)$('giua').scrollIntoView();return}({qn:()=>hoiDap(B.qn,'Câu hỏi nhanh','qn'),kt:()=>hoiDap(B.kt,'Bài kiểm tra','kt'),ph:phieu,th:tinh})[k]();$('hoi').scrollTop=0}
const tiep=k=>{L[`l${so}${k}`]=1;luu();dau();if(k==B.sauKt?.[0]){don();$('hoi').innerHTML=`<h2>Đã lưu phiếu</h2><p class="n">Bạn đã xong buổi ${so}.</p>${so<12?`<a class="nut" style="display:inline-block;text-decoration:none" href="${lk(so+1)}">Sang buổi ${so+1}</a>`:''}`;return}const i=+Object.keys(B.sau).find(x=>B.sau[x][0]==k);dong();if(i<D.length)nhay(i,0,true);else nhay(D.length-1,0,false)};
function hoiDap(Q,ten,k){let i=0,sai=new Set;const cau=()=>{const q=Q[i];$('hoi').innerHTML=`<h2>${ten}</h2><p class="n">Câu ${i+1}/${Q.length}</p><p class="c">${q[0]}</p><div class="op">${q[1].map((x,j)=>`<button type="button" data-j="${j}">${x}</button>`).join('')}</div><div class="gt" hidden aria-live="polite"></div>`;
 $('hoi').querySelector('.op').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const g=$('hoi').querySelector('.gt');g.hidden=false;if(+b.dataset.j==q[2]){b.className='dung';$('hoi').querySelectorAll('.op button').forEach(x=>x.disabled=true);g.innerHTML=`<p><b>Đúng.</b> ${q[3]}</p><button type="button" class="nut">${i+1<Q.length?'Câu tiếp theo':k=='kt'?'Xem kết quả':'Học tiếp'}</button>`;g.querySelector('button').onclick=()=>{i++;i<Q.length?cau():k=='kt'?kq():tiep(k)};g.querySelector('button').focus();g.scrollIntoView({block:'nearest'})}else{sai.add(i);b.className='sai';b.disabled=true;g.innerHTML='<p><b>Chưa đúng.</b> Chọn lại.</p>'}}};
 const kq=()=>{const d=Q.length-sai.size,ok=d>=Math.ceil(Q.length*.8);if(ok){L[`l${so}kt`]=1;luu();dau()}SC.dat('cmi.core.score.raw',Math.round(d/Q.length*100));SC.dat('cmi.core.lesson_status',ok?'passed':'incomplete');
  $('hoi').innerHTML=`<h2>Kết quả: ${d}/${Q.length} câu đúng ngay lần đầu</h2><p class="n">${ok?`Bạn đã hoàn thành buổi ${so}.`:'Cần đúng ngay lần đầu ít nhất '+Math.ceil(Q.length*.8)+' câu để hoàn thành buổi này.'}</p>${ok&&B.sauKt?'<button type="button" class="nut">Làm phiếu khảo sát</button>':ok?(so<12?`<a class="nut" style="display:inline-block;text-decoration:none" href="${lk(so+1)}">Sang buổi ${so+1}</a>`:'<a class="nut" style="display:inline-block;text-decoration:none" href="../index.html#co-ban">Về danh sách buổi học</a>'):'<button type="button" class="nut">Làm lại</button>'}`;const b=$('hoi').querySelector('button');if(b)b.onclick=()=>ok?mo(B.sauKt[0]):hoiDap(Q,ten,k)};cau()}
function phieu(){const K='p'+so,v=L[K]||{};$('hoi').innerHTML=`<h2>${B.sau[Object.keys(B.sau).find(x=>B.sau[x][0]=='ph')][1]}</h2><p class="n">Phiếu được lưu trên trình duyệt này. In ra hoặc lưu PDF để mang tới buổi sau.</p><div class="phieu">${B.ph.map((x,i)=>`<label>${x[0]}<small>${x[1]}</small><textarea rows="${x[2]}" data-i="${i}">${(v[i]||'').replace(/</g,'&lt;')}</textarea></label>`).join('')}</div><button type="button" class="nut">Lưu và học tiếp</button><button type="button" class="nut phu2">In phiếu</button>`;
 $('hoi').oninput=e=>{if(e.target.dataset.i){(L[K]??={})[e.target.dataset.i]=e.target.value;luu()}};const[a,b]=$('hoi').querySelectorAll('.nut');a.onclick=()=>tiep('ph');b.onclick=()=>print()}
function tinh(){const q=B.th;$('hoi').innerHTML=`<h2>${B.sau[Object.keys(B.sau).find(x=>B.sau[x][0]=='th')][1]}</h2><p>${q.boi}</p><p class="c">${q.cau}</p><div class="op">${q.nhanh.map((x,i)=>`<button type="button" data-j="${i}">${x[0]}</button>`).join('')}</div><div class="gt" hidden aria-live="polite"></div>`;
 $('hoi').querySelector('.op').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=q.nhanh[b.dataset.j],g=$('hoi').querySelector('.gt');$('hoi').querySelectorAll('.op button').forEach(y=>y.style.borderColor=y==b?'var(--blue)':'');g.hidden=false;g.innerHTML=`<p><b>Diễn biến.</b> ${x[1]}</p><p style="margin-top:8px"><b>Nhận xét.</b> ${x[2]}</p><button type="button" class="nut">Học tiếp</button>`;g.querySelector('button').onclick=()=>tiep('th');g.scrollIntoView({block:'nearest'})}}
function co(){const g=$('giua'),hep=innerWidth<=1000,doc=innerWidth<700&&innerHeight>innerWidth,W=doc?800:1600,H=doc?1000:900,fs=document.fullscreenElement,w=g.clientWidth-(hep||fs?0:32),h=(fs?innerHeight:hep?innerHeight*(doc?.8:.86):g.clientHeight)-(hep?0:fs?58:78)-(hep||fs?0:$('hd').offsetHeight),k=Math.min(w/W,Math.max(200,h)/H);$('san').classList.toggle('doc',doc);$('san').style.width=W*k+'px';$('san').style.height=(lop&&!hep?h:H*k)+'px';$('tam').style.transform=`scale(${k})`;$('dk').style.maxWidth=hep?'':Math.max(W*k,560)+'px'}
(async()=>{await nap(`d${NN}.js`);await nap(`b${NN}.js`);try{if(DS_TIENG.includes(so))await nap(`tieng/b${NN}.js`)}catch{}
dung();dau();co();$('chon').innerHTML=TEN.map((x,i)=>`<option value="${i+1}"${i+1==so?' selected':''}>${i+1}. ${x}</option>`).join('');$('chon').onchange=e=>location.href=lk(+e.target.value);
$('phat1').innerHTML=ic('phat');$('bLui').innerHTML=ic('lui');$('bToi').innerHTML=ic('toi');$('bTm').innerHTML=ic('toan');
hien();new ResizeObserver(co).observe($('giua'));addEventListener('resize',co);document.addEventListener('fullscreenchange',co);
$('phat1').onclick=phat;$('bPhat').onclick=()=>chay?dungLai():phat();$('bLui').onclick=()=>toi(-1);$('bToi').onclick=()=>toi(1);
$('tua').oninput=e=>{let x=e.target.value/1000*TB(),k=0;while(k<D.length-1&&x>=D[k].dai)x-=D[k++].dai;nhay(k,Math.min(x,D[k].dai-.1))};
$('toc').onchange=()=>au.playbackRate=+$('toc').value;$('bPd').onclick=e=>{const o=$('san').classList.toggle('koPd');e.currentTarget.setAttribute('aria-pressed',!o)};
$('bTm').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('giua').requestFullscreen?.();
$('muc').onclick=e=>{const b=e.target.closest('button');if(b)b.dataset.l?mo(b.dataset.l):nhay(+b.dataset.c,0)};$('pLoi').onclick=e=>{const p=e.target.closest('p');if(p)nhay(+p.dataset.c,D[p.dataset.c].k.moc[p.dataset.b]+.06)};
$('the').onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of $('the').children)x.setAttribute('aria-selected',x==b);for(const[k,i]of Object.entries({loi:'pLoi',tn:'pTn',gc:'pGc',ng:'pNg'}))$(i).hidden=k!=b.dataset.p};
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName)||lop)return;if(e.key==' '){e.preventDefault();chay?dungLai():phat()}if(e.key=='ArrowRight')toi(1);if(e.key=='ArrowLeft')toi(-1)});window.SANSANG=1})();
